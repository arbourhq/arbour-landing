import { MathUtils, Shape, type Group } from "three";
import { flower } from "./garden";
import {
  bottle,
  group,
  ink,
  lilac,
  Model,
  paper,
  sprout,
  studio,
  wash,
  white,
} from "./studio";

const { smoothstep } = MathUtils;

function fold(
  m: Model,
  parent: Group,
  colour: number,
  z: number,
  points: [number, number][],
) {
  const shape = new Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  m.cut(parent, colour, [0, 0, z], shape, 0.048);
}

function tick(m: Model, parent: Group, x: number, y: number, z: number) {
  const badge = group(parent, x, y, z);
  m.cylinder(badge, sprout, [0, 0, 0], 0.46, 0.15).rotation.x = Math.PI / 2;
  m.ring(badge, sprout, [0, 0, 0.065], 0.43, 0.044);
  const mark = new Shape()
    .moveTo(-0.28, -0.04)
    .lineTo(-0.2, 0.04)
    .lineTo(-0.085, -0.075)
    .lineTo(0.2, 0.21)
    .lineTo(0.28, 0.13)
    .lineTo(-0.085, -0.235);
  mark.closePath();
  m.cut(badge, bottle, [0, 0, 0.08], mark, 0.068);
  return badge;
}

function letter(m: Model, parent: Group) {
  const page = group(parent, 0, 0.29, -0.025);
  m.animate((t) => {
    const rise = smoothstep(t, 0, 0.74);
    page.position.y = 0.04 + 0.25 * rise + Math.sin(rise * Math.PI) * 0.42;
    page.rotation.z = rise * 0.25 - 0.15;
  });
  m.box(page, paper, [0, 0.18, 0], [1.8, 1.3, 0.1], 0.05);
  for (let i = 0; i < 3; i++)
    m.block(
      page,
      i === 0 ? bottle : 0xddded8,
      [-0.16 + i * 0.056, 0.5 - i * 0.21, 0.059],
      [0.96 + i * 0.14, 0.078, 0.03],
    );
}

function envelope(m: Model, flowers: boolean) {
  const body = group(m.root, 0, -0.28);
  body.rotation.z = -0.12;
  const flap = flowers ? wash : bottle;
  m.box(body, flap, [0, 0, -0.18], [2.44, 1.46, 0.16], 0.06);
  m.box(body, flap, [0, -0.68, 0.065], [2.41, 0.08, 0.46], 0.032);
  for (const side of [-1, 1])
    m.box(body, flap, [side * 1.17, 0, 0.04], [0.08, 1.42, 0.4], 0.035);
  fold(m, body, flowers ? lilac : ink, -0.24, [
    [-1.21, 0.71],
    [0, 1.58],
    [1.21, 0.71],
  ]);
  letter(m, body);
  if (flowers) {
    const spray = group(body, 0, -0.1, 0.16);
    spray.scale.setScalar(0.75);
    bouquet(m, spray, 13, true);
  }
  for (const s of [-1, 1])
    fold(m, body, flap, flowers ? 0.25 : 0.21, [
      [s * 1.2, 0.72],
      [s * 1.2, -0.7],
      [-s * 0.26, -0.25],
    ]);
  fold(m, body, flowers ? white : bottle, flowers ? 0.33 : 0.29, [
    [-1.2, -0.71],
    [0, 0.09],
    [1.2, -0.71],
  ]);
  if (flowers) {
    m.cylinder(body, lilac, [0, -0.16, 0.42], 0.269, 0.089).rotation.x =
      Math.PI / 2;
    flower(m, body, [0, -0.16, 0.48], 0.18, white);
  } else {
    const stamp = tick(m, body, 0.84, -0.34, 0.43);
    m.animate((t) => {
      const seal = smoothstep(t, 0.42, 1);
      stamp.position.z = 0.43 + 0.2 * Math.sin(seal * Math.PI);
      stamp.rotation.y = (1 - seal) * -1.45;
      stamp.scale.setScalar(seal);
    });
  }
}

function bouquet(m: Model, parent: Group, count: number, inEnvelope = false) {
  for (let i = 0; i < count; i++) {
    const offset = count > 1 ? (2 * i) / (count - 1) - 1 : 0;
    const a = offset * (inEnvelope ? 0.76 : 0.94);
    const stem = group(parent, -0.12 * offset);
    const rank = i % 3;
    const h = inEnvelope ? 2.64 - rank * 0.47 : 1.3 - rank * 0.21;
    // Bend the tips towards the viewer once the stems clear the envelope.
    const depth = inEnvelope ? 0.16 + rank * 0.24 : 0;
    const stalk = inEnvelope ? h * 0.7 : h;
    m.cylinder(stem, bottle, [0, stalk / 2, 0], 0.023, stalk);
    if (inEnvelope) m.beam(stem, bottle, [0, stalk, 0], [0, h, depth], 0.023);
    else stem.rotation.x = [-0.25, 0.05, 0.49][rank];
    // Only grow inward-facing leaves near the folded sides.
    const inward = Math.sign(offset);
    const sides =
      !inEnvelope || (!rank && Math.abs(offset) < 1)
        ? [-1, 1]
        : [rank === 1 && Math.abs(offset) < 0.8 ? -inward : inward];
    for (const s of sides) {
      const leaf = group(
        stem,
        0,
        h * ((inEnvelope ? 0.54 : 0.46) - s * 0.08),
        0,
      );
      leaf.rotation.z = -s * 0.68;
      if (inEnvelope) leaf.rotation.x = 0.18 + rank * 0.26;
      const size = inEnvelope ? 0.4 - rank * 0.044 : 0.2;
      m.oval(
        leaf,
        i % 2 ? 0x387948 : bottle,
        [0, size, 0],
        size * 0.52,
        size,
        0.068,
      );
    }
    const head = flower(
      m,
      stem,
      [0, h, depth],
      (inEnvelope ? 0.36 : 0.32) - rank * 0.035,
      [white, lilac, sprout][rank],
    );
    head.rotation.set(-0.12, (inEnvelope ? 0.1 : 0.32) * Math.cos(i), i);
    m.animate((t) => {
      const open = smoothstep(t, (i % 4) * 0.08, 0.76 + (i % 4) * 0.08);
      stem.rotation.z = a * (0.42 + 0.58 * open) + 0.16 * (1 - open);
      stem.scale.y = 0.56 + open * 0.44;
      head.scale.setScalar(0.23 + 0.77 * open);
      head.rotation.z = i + (1 - open) * 0.85;
    });
  }
}

export const invitationView = {
  width: 4.36,
  height: 3.65,
  centre: 0.24,
  yaw: -0.38,
  pitch: 0.24,
  maxTilt: 0.045,
};

export function invitation(m: Model) {
  envelope(m, true);
}

export function createInvitation(canvas: HTMLCanvasElement) {
  const m = new Model();
  invitation(m);
  return studio(canvas, m.assemble(), invitationView);
}

function vase(count: number) {
  return (m: Model) => {
    const flowers = group(m.root, 0, -0.04, 0);
    bouquet(m, flowers, count);
    m.oval(m.root, bottle, [0, -0.79, 0], 0.61, 0.72, 0.61);
    m.cylinder(m.root, bottle, [0, -0.29, 0], 0.32, 0.55);
    m.ring(m.root, bottle, [0, -0.05, 0], 0.303, 0.078).rotation.x =
      Math.PI / 2;
    m.ring(m.root, sprout, [0, -0.24, 0], 0.331, 0.049).rotation.x =
      Math.PI / 2;
  };
}

export const stationery = {
  enquiry: (m: Model) => envelope(m, false),
  quote,
  booked,
  day,
  paid,
  coffee,
  solo: vase(1),
  studio: vase(4),
  house: vase(9),
};

function quote(m: Model) {
  m.root.rotation.z = -0.18;
  m.box(m.root, bottle, [0, 0, 0], [1.94, 2.51, 0.19], 0.084);
  m.box(m.root, white, [0, -0.03, 0.139], [1.74, 2.2, 0.09], 0.035);
  m.box(m.root, lilac, [0, 1.07, 0.23], [0.93, 0.33, 0.22], 0.07);
  for (let i = 0; i < 5; i++)
    m.block(
      m.root,
      i ? 0xddded8 : bottle,
      [-0.08 - (i % 2) * 0.12, 0.6 - i * 0.26, 0.19],
      [1.16 - (i % 2) * 0.26, 0.09, 0.045],
    );
  const pen = group(m.root, 0.59, -0.17, 0.38);
  m.animate((t) => {
    const stroke = smoothstep(t, 0.05, 0.87);
    pen.position.x = -0.28 + stroke * 0.87;
    pen.position.y =
      -0.04 - stroke * 0.13 + 0.052 * Math.sin(stroke * Math.PI * 4);
    pen.rotation.z = -0.33 - 0.23 * stroke;
  });
  m.cylinder(pen, bottle, [0, 0, 0], 0.122, 1.7);
  m.cylinder(pen, sprout, [0, 0.67, 0], 0.13, 0.1);
  m.pyramid(pen, bottle, [0, -0.99, 0], 0.2, 0.32).rotation.z = Math.PI;
}

function booked(m: Model) {
  m.root.rotation.z = 0.12;
  m.box(m.root, bottle, [0, 0, -0.12], [2.35, 2.14, 0.38], 0.12);
  m.box(m.root, white, [0, -0.18, 0.16], [2.25, 1.58, 0.2], 0.092);
  m.box(m.root, bottle, [0, 0.79, 0.15], [2.34, 0.53, 0.26], 0.08);
  for (const x of [-0.7, 0.7])
    m.ring(m.root, lilac, [x, 1, 0.084], 0.29, 0.084).rotation.y = Math.PI / 2;
  for (let i = 0; i < 9; i++)
    m.block(
      m.root,
      0xd0dace,
      [-0.73 + (i % 4) * 0.47, 0.19 - Math.floor(i / 4) * 0.42, 0.265],
      [0.26, 0.21, 0.041],
    );
  const stamp = tick(m, m.root, 0.66, -0.59, 0.44);
  m.animate((t) => {
    const mark = smoothstep(t, 0.45, 0.96);
    stamp.scale.setScalar(mark);
    stamp.position.z = 0.44 + (1 - mark) * 0.38;
    stamp.rotation.z = (1 - mark) * -1.45;
  });
  const page = group(m.root, 0, 0.54, 0.32);
  m.box(page, paper, [0, -0.74, 0], [2.24, 1.49, 0.034], 0.015);
  for (let i = 0; i < 3; i++)
    m.block(page, lilac, [0, -0.45 - i * 0.26, 0.025], [1.24, 0.088, 0.033]);
  m.animate((t) => {
    const flip = smoothstep(t, 0, 0.65);
    page.rotation.x = -flip * 2.68;
    page.scale.y = 1 - smoothstep(t, 0.02, 0.56);
    page.scale.x = page.scale.z = 1 - smoothstep(t, 0.58, 0.65);
  });
}

function day(m: Model) {
  m.cylinder(m.root, bottle, [0, -0.965, 0], 1.24, 0.17);
  const top = group(m.root);
  for (let i = 0; i < 3; i++) {
    const r = 1 - i * 0.237;
    const y = -0.57 + i * 0.615;
    const tier = i === 2 ? top : group(m.root);
    m.animate((t) => {
      const lift = 1 - smoothstep(t, i * 0.18, 0.52 + i * 0.18);
      tier.rotation.y = (i === 1 ? -1 : 1) * 1.75 * lift;
      tier.position.y = i * 0.1 * lift;
    });
    m.cylinder(tier, paper, [0, y, 0], r, 0.62);
    m.cylinder(tier, i % 2 ? lilac : bottle, [0, y - 0.23, 0], r + 0.018, 0.12);
    for (let n = 0; n < 30; n++) {
      const a = (n * Math.PI) / 15;
      m.oval(tier, white, [r * Math.cos(a), y + 0.25, r * Math.sin(a)], 0.067);
    }
    const angle = 0.36 - i * 0.36;
    flower(
      m,
      tier,
      [Math.sin(angle) * r, y + 0.04, Math.cos(angle) * r],
      0.21,
      i % 2 ? white : lilac,
    ).rotation.y = angle;
  }
  for (const s of [-1, 1]) {
    const ring = m.ring(top, bottle, [0, 1.19, 0.06 * s], 0.202, 0.041);
    m.animate((t) => {
      const land = smoothstep(t, 0.53, 1);
      ring.position.x = s * (0.35 - land * 0.22);
      ring.rotation.y = (1 - land) * 1.26;
    });
  }
}

function paid(m: Model) {
  // Keep a full coin radius clear on either side of the gap as the coin spins.
  const stack = group(m.root, -0.64, 0, -0.56);
  const coin = tick(m, m.root, 0.64, 0, 0.56);
  for (let i = 0; i < 5; i++) {
    const layer = group(stack);
    m.cylinder(layer, bottle, [0, 0, 0], 0.77, 0.247);
    m.cylinder(layer, sprout, [0, 0.038, 0], 0.79, 0.072);
    m.animate((t) => {
      const drop = smoothstep(t, i * 0.1, 0.4 + i * 0.1);
      layer.position.y = -0.65 + i * (0.25 + (1 - drop) * 0.1);
    });
  }
  coin.rotation.z = 0.19;
  coin.rotation.x = -0.24;
  coin.scale.setScalar(1.68);
  m.animate((t) => {
    const roll = smoothstep(t, 0.23, 1);
    coin.rotation.y = (1 - roll) * Math.PI * 2;
    coin.position.y = 0.02 + (1 - roll) * 0.49;
  });
  return { stack, coin };
}

function coffee(m: Model) {
  m.cylinder(m.root, white, [0, -0.82, 0], 1.44, 0.13);
  m.ring(m.root, paper, [0, -0.76, 0], 1.36, 0.103).rotation.x = Math.PI / 2;
  const cup = group(m.root);
  m.cylinder(cup, white, [0, -0.014, 0], 0.91, 1.39);
  m.cylinder(cup, ink, [0, 0.692, 0], 0.82, 0.04);
  m.ring(cup, white, [0, 0.69, 0], 0.864, 0.063).rotation.x = Math.PI / 2;
  m.ring(cup, white, [0.94, 0.04, 0], 0.424, 0.121);
  flower(m, cup, [0.16, -0.02, 0.945], 0.312, bottle).rotation.y = 0.18;
  m.animate((t) => {
    cup.position.y = -0.045 + 0.42 * Math.sin(t * Math.PI);
    cup.rotation.y = -1.14 * (1 - t);
  });
  // Two curling wisps leave the coffee as the cup lifts off its saucer.
  for (const side of [-1, 1]) {
    const steam = group(cup, side * 0.23, 0.71, 0);
    const point = (i: number): [number, number, number] => [
      0.069 * Math.sin(i * 0.76 + side),
      i / 12,
      i * -0.016,
    ];
    for (let i = 0; i < 10; i++)
      m.beam(steam, wash, point(i), point(i + 1), 0.03 - i * 0.0016);
    m.animate((t) => {
      steam.position.y = 0.71 + t * 0.2;
      steam.scale.setScalar(0.48 * Math.sin(t * Math.PI));
    });
  }
}
