import { expect, test } from "bun:test";
import { type Group, InstancedMesh, MathUtils, Matrix4, Vector3 } from "three";
import { objects, type ObjectName, objectView } from "./objects";
import { planner, plannerView } from "./planner";
import { invitation, invitationView } from "./stationery";
import { Model, type View } from "./studio";

function eachVertex(
  model: Group,
  visit: (point: Vector3, origin: Vector3) => void,
) {
  const transform = new Matrix4();
  const point = new Vector3();
  const origin = new Vector3();
  for (const mesh of model.children) {
    if (!(mesh instanceof InstancedMesh)) continue;
    const vertices = mesh.geometry.getAttribute("position");
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, transform);
      origin.setFromMatrixPosition(transform);
      for (let j = 0; j < vertices.count; j++) {
        point.fromBufferAttribute(vertices, j).applyMatrix4(transform);
        visit(point, origin);
      }
    }
  }
}

function checkFraming(name: string, build: (m: Model) => void, view: View) {
  test(`${name} stays in frame through a full turn at every tilt`, () => {
    const source = new Model();
    build(source);
    const { model, pose } = source.assemble();
    const low = Math.max(0, view.pitch - view.maxTilt);
    const high = view.pitch + view.maxTilt;
    let extent = 0;
    for (let frame = 0; frame <= (pose ? 40 : 0); frame++) {
      pose?.(frame / 40);
      eachVertex(model, ({ x, y, z }) => {
        // Over a full turn the horizontal radius is also the greatest depth.
        // The largest vertical projection can occur between the tilt limits.
        const radius = Math.sqrt(x * x + z * z);
        const height = Math.abs(y - view.centre);
        const pitch = MathUtils.clamp(Math.atan2(radius, height), low, high);
        const vertical = height * Math.cos(pitch) + radius * Math.sin(pitch);
        extent = Math.max(extent, radius / view.width, vertical / view.height);
      });
    }
    expect(extent).toBeGreaterThan(0);
    expect(extent).toBeLessThan(0.48); // Leave 2% on each edge.
  });
}

checkFraming("planner", planner, plannerView);
checkFraming("invitation", invitation, invitationView);
for (const name of Object.keys(objects) as ObjectName[])
  checkFraming(name, objects[name], objectView(name));

test("the spinning coin clears the stack throughout the drop", () => {
  const source = new Model();
  const { stack, coin } = objects.paid(source);
  const { model, pose } = source.assemble();
  const axis = coin.position.clone().sub(stack.position).setY(0).normalize();
  for (let frame = 0; frame <= 100; frame++) {
    pose?.(frame / 100);
    let stackEdge = -Infinity;
    let coinEdge = Infinity;
    eachVertex(model, (point, origin) => {
      const distance = point.dot(axis);
      if (origin.distanceTo(stack.position) < origin.distanceTo(coin.position))
        stackEdge = Math.max(stackEdge, distance);
      else coinEdge = Math.min(coinEdge, distance);
    });
    const gap = coinEdge - stackEdge;
    expect(Number.isFinite(gap)).toBe(true);
    expect(gap).toBeGreaterThan(0.04);
  }
});

for (const [name, build] of Object.entries(objects)) {
  test(`${name} moves and returns to its original pose after replay`, () => {
    const source = new Model();
    build(source);
    const { model, pose } = source.assemble();
    if (!pose) throw new Error(`No animation for ${name}`);

    const transforms = () =>
      model.children.flatMap((mesh) =>
        mesh instanceof InstancedMesh
          ? Array.from(mesh.instanceMatrix.array)
          : [],
      );
    const rest = transforms();
    pose(0.5);
    const moving = transforms();
    expect(moving.every(Number.isFinite)).toBe(true);
    expect(moving).not.toEqual(rest);

    pose(0);
    pose(1);
    expect(transforms()).toEqual(rest);
    expect(pose(1)).toBe(false);
  });
}
