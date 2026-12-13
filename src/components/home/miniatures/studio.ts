import {
  BoxGeometry,
  type BufferGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  type Object3D,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  type Shape,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const bottle = 0x0b4030;
export const ink = 0x052117;
export const white = 0xffffff;
export const paper = 0xf5f6f2;
export const sprout = 0x9fe870;
export const lilac = 0xb9a7ff;
export const wash = 0xe9f1eb;

export type Point = [number, number, number];

export function group(parent: Object3D, x = 0, y = 0, z = 0) {
  const node = new Group();
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

// Build in local coordinates, then batch repeated parts by shape.
export class Model {
  root = new Group();
  private motions: ((progress: number) => void)[] = [];
  private parts = new Map<
    BufferGeometry,
    { node: Object3D; colour: number }[]
  >();
  private rings = new Map<string, TorusGeometry>();
  private cube = new BoxGeometry();
  private soft = new RoundedBoxGeometry(1, 1, 1, 1, 0.09);
  private sphere = new SphereGeometry(1, 12, 8);
  private bud = new SphereGeometry(1, 7, 4);
  private rod = new CylinderGeometry(1, 1, 1, 16);
  private disc = new CylinderGeometry(1, 1, 1, 32);
  private point = new ConeGeometry(1, 1, 4);

  private part(
    parent: Object3D,
    geometry: BufferGeometry,
    colour: number,
    at: Point,
    scale: Point,
  ) {
    const node = group(parent, ...at);
    node.scale.set(...scale);
    const instances = this.parts.get(geometry) ?? [];
    instances.push({ node, colour });
    this.parts.set(geometry, instances);
    return node;
  }

  box(parent: Object3D, colour: number, at: Point, size: Point, radius = 0) {
    const shape = radius
      ? new RoundedBoxGeometry(...size, 2, radius)
      : this.cube;
    return this.part(parent, shape, colour, at, radius ? [1, 1, 1] : size);
  }

  block(parent: Object3D, colour: number, at: Point, size: Point) {
    return this.part(parent, this.soft, colour, at, size);
  }

  oval(parent: Object3D, colour: number, at: Point, x: number, y = x, z = x) {
    const shape = Math.max(x, y, z) < 0.09 ? this.bud : this.sphere;
    return this.part(parent, shape, colour, at, [x, y, z]);
  }

  cylinder(
    parent: Object3D,
    colour: number,
    at: Point,
    r: number,
    height: number,
  ) {
    return this.part(parent, r >= 0.3 ? this.disc : this.rod, colour, at, [
      r,
      height,
      r,
    ]);
  }

  beam(
    parent: Object3D,
    colour: number,
    from: Point,
    to: Point,
    radius: number,
  ) {
    const start = new Vector3(...from);
    const end = new Vector3(...to);
    const centre = start.clone().lerp(end, 0.5);
    const rod = this.cylinder(
      parent,
      colour,
      [centre.x, centre.y, centre.z],
      radius,
      start.distanceTo(end),
    );
    rod.quaternion.setFromUnitVectors(
      new Vector3(0, 1, 0),
      end.sub(start).normalize(),
    );
  }

  pyramid(
    parent: Object3D,
    colour: number,
    at: Point,
    width: number,
    height: number,
  ) {
    const r = width / Math.SQRT2;
    const node = this.part(parent, this.point, colour, at, [r, height, r]);
    node.rotation.y = Math.PI / 4;
    return node;
  }

  ring(
    parent: Object3D,
    colour: number,
    at: Point,
    radius: number,
    wire: number,
  ) {
    const key = radius + "/" + wire;
    const shape =
      this.rings.get(key) ??
      new TorusGeometry(radius, wire, 8, radius < 0.45 ? 24 : 40);
    this.rings.set(key, shape);
    return this.part(parent, shape, colour, at, [1, 1, 1]);
  }

  cut(parent: Object3D, colour: number, at: Point, path: Shape, depth: number) {
    return this.part(
      parent,
      new ExtrudeGeometry(path, {
        depth,
        bevelSegments: 2,
        bevelSize: 0.012,
        bevelThickness: 0.012,
        curveSegments: 12,
      }),
      colour,
      at,
      [1, 1, 1],
    );
  }

  animate(update: (progress: number) => void) {
    this.motions.push(update);
  }

  assemble() {
    const model = new Group();
    const material = new MeshStandardMaterial({ roughness: 0.72 });
    const batches = Array.from(this.parts, ([geometry, parts]) => {
      const mesh = new InstancedMesh(geometry, material, parts.length);
      parts.forEach(({ colour }, i) => mesh.setColorAt(i, new Color(colour)));
      mesh.frustumCulled = false;
      mesh.receiveShadow = mesh.castShadow = true;
      model.add(mesh);
      return { mesh, parts };
    });
    // Pose the original joints without rebuilding geometry or materials.
    let last = -1;
    const pose = (progress: number) => {
      if (last === progress) return false;
      last = progress;
      for (const move of this.motions) move(progress);
      this.root.updateMatrixWorld();
      for (const { mesh, parts } of batches) {
        parts.forEach(({ node }, i) => mesh.setMatrixAt(i, node.matrixWorld));
        mesh.instanceMatrix.needsUpdate = true;
      }
      return true;
    };
    pose(1);
    return { model, pose: this.motions.length ? pose : undefined };
  }
}

export type View = {
  width: number;
  height: number;
  centre: number;
  yaw: number;
  pitch: number;
  maxTilt: number;
  floor?: number;
};

export function createRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  return renderer;
}

export function studio(
  canvas: HTMLCanvasElement,
  { model, pose }: ReturnType<Model["assemble"]>,
  view: View,
  shared?: WebGLRenderer,
) {
  const renderer = shared ?? createRenderer(canvas);
  const scene = new Scene();
  const { width, height, centre } = view;
  const camera = new OrthographicCamera(
    -width / 2,
    width / 2,
    height / 2,
    -height / 2,
    0.1,
    55,
  );
  const key = new DirectionalLight(white, 2.15);
  key.position.set(-3.6, 12, 4);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(shared ? 256 : pose ? 768 : 1536);
  const edge = width * 0.62;
  Object.assign(key.shadow.camera, {
    left: -edge,
    right: edge,
    top: edge,
    bottom: -edge,
    near: 1,
    far: 26,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = width * 0.00085;
  key.shadow.bias = -0.00018;
  key.shadow.radius = 3;
  const fill = new DirectionalLight(wash, 1.15);
  fill.position.set(5, 4, -4);
  scene.add(model, new HemisphereLight(white, wash, 1.42), key, fill);
  if (view.floor !== undefined) {
    const ground = new Mesh(
      new PlaneGeometry(30, 30),
      new ShadowMaterial({ color: ink, opacity: 0.13 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = view.floor;
    ground.receiveShadow = true;
    scene.add(ground);
  }

  return {
    draw(pixels: number, yaw = view.yaw, pitch = view.pitch, progress = 1) {
      renderer.shadowMap.needsUpdate = !!pose?.(progress) || !key.shadow.map;
      const h = Math.round((pixels * height) / width);
      if (canvas.width !== pixels || canvas.height !== h)
        renderer.setSize(pixels, h, false);
      const elevation = MathUtils.clamp(
        pitch,
        view.pitch - view.maxTilt,
        view.pitch + view.maxTilt,
      );
      camera.position.setFromSphericalCoords(18, Math.PI / 2 - elevation, yaw);
      camera.position.y += centre;
      camera.lookAt(0, centre, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((object) => {
        if (object instanceof InstancedMesh) object.dispose();
        if (object instanceof Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      key.shadow.dispose();
      if (!shared) renderer.dispose();
    },
  };
}
