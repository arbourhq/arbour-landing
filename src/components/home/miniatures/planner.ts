import { Shape } from "three";
import { garden } from "./garden";
import {
  bottle,
  group,
  ink,
  lilac,
  Model,
  paper,
  type Point,
  sprout,
  studio,
  wash,
  white,
} from "./studio";

const stone = 0xddded8;
const glass = 0x4c3a99;

function book(m: Model) {
  m.box(m.root, bottle, [0, -0.55, 0], [7.14, 0.22, 5.58], 0.1);
  // Each signature has its own edge under the overhanging top sheet.
  for (let i = 0; i < 8; i++) {
    m.box(
      m.root,
      i % 2 ? paper : stone,
      [0, -0.422 + i * 0.051, 0],
      [6.91 + (i % 2) * 0.024, 0.052, 5.32 + (i % 2) * 0.03],
      0.023,
    );
  }
  m.box(m.root, white, [0, -0.026, 0], [6.98, 0.052, 5.38], 0.022);
  [lilac, bottle, sprout].forEach((colour, i) => {
    m.box(
      m.root,
      colour,
      [3.51, -0.16 - i * 0.08, -1.6 + i * 1.23],
      [0.65, 0.11, 0.97],
      0.05,
    );
  });
  for (let i = 0; i < 12; i++) {
    const z = -2.31 + i * 0.42;
    m.cylinder(m.root, ink, [-3.19, 0, z], 0.089, 0.018);
    m.ring(m.root, bottle, [-3.51, -0.136, z], 0.36, 0.056);
  }
  m.box(m.root, bottle, [-1.85, -0.32, 2.83], [0.44, 0.04, 1.02], 0.015);
  for (let i = 0; i < 3; i++) {
    m.box(m.root, wash, [1.85, 0.005, 2.29 + i * 0.094], [1.85, 0.012, 0.028]);
  }
  for (let i = 0; i < 5; i++)
    m.block(
      m.root,
      i < 3 ? bottle : wash,
      [-2.36 + 0.29 * i, 0.011, 2.39],
      [0.19, 0.02, 0.15],
    );
}

function arch(r: number, h: number) {
  const shape = new Shape()
    .moveTo(-r, 0)
    .lineTo(-r, h)
    .absarc(0, h, r, Math.PI, 0, true)
    .lineTo(r, 0);
  shape.closePath();
  return shape;
}

export function hall(m: Model) {
  const base = group(m.root, 0.11, 0.12, -0.29);
  const gable = new Shape()
    .moveTo(-1.26, 0)
    .lineTo(-1.26, 1.94)
    .lineTo(0, 3.15)
    .lineTo(1.26, 1.94)
    .lineTo(1.26, 0);
  gable.closePath();
  m.cut(base, white, [0, 0, -2.11], gable, 2.11);
  m.box(base, stone, [0, 0.08, -1.06], [2.66, 0.16, 2.24], 0.028);
  for (const side of [-1, 1]) {
    const panel = group(base, 0.7 * side, 2.56, -1.055);
    panel.rotation.z = -side * 0.766;
    m.box(panel, bottle, [0, 0, 0], [1.98, 0.13, 2.56], 0.035);
    m.box(panel, white, [0, -0.065, 1.22], [2, 0.145, 0.106], 0.018);
    for (let i = 0; i <= 12; i++) {
      m.block(panel, bottle, [0, 0.069, -1.2 + i * 0.2], [1.98, 0.048, 0.042]);
    }
    m.block(base, paper, [side * 1.17, 1.04, 0.048], [0.15, 1.84, 0.1]);
    const wall = group(base, side * 1.273, 0.56, -1.07);
    wall.rotation.y = (side * Math.PI) / 2;
    for (let w = -1; w <= 1; w++) {
      const window = group(wall, w * 0.64);
      m.cut(window, wash, [0, -0.045, 0], arch(0.249, 0.91), 0.03);
      m.cut(window, bottle, [0, 0, 0.034], arch(0.205, 0.84), 0.03);
      m.cut(window, lilac, [0, 0.035, 0.069], arch(0.166, 0.815), 0.01);
      m.box(window, white, [0, 0.54, 0.1], [0.034, 1.02, 0.032]);
      m.box(window, white, [0, 0.72, 0.11], [0.39, 0.035, 0.025]);
      m.block(window, paper, [0, -0.04, 0.05], [0.55, 0.074, 0.19]);
    }
  }
  // Recessed double doors and the little round window above them.
  m.cut(base, wash, [0, 0, 0.072], arch(0.68, 1.07), 0.044);
  m.cut(base, bottle, [0, 0, 0.125], arch(0.566, 1.04), 0.036);
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.096;
    const h = 1.04 + Math.sqrt(0.53 ** 2 - x * x);
    m.box(base, i === 0 ? ink : bottle, [x, h / 2, 0.17], [0.021, h, 0.024]);
  }
  for (const s of [-1, 1]) m.oval(base, wash, [s * 0.094, 0.68, 0.216], 0.043);
  m.cylinder(base, glass, [0, 2.25, 0.019], 0.27, 0.047).rotation.x =
    Math.PI / 2;
  m.ring(base, bottle, [0, 2.25, 0.065], 0.274, 0.042);
  for (let i = 0; i < 4; i++)
    m.box(base, white, [0, 2.25, 0.07], [0.49, 0.028, 0.04]).rotation.z =
      (i * Math.PI) / 4;
  m.ring(base, white, [0, 2.25, 0.08], 0.103, 0.027);

  const tower = group(base, 0, 3.16, -0.57);
  m.box(tower, white, [0, 0, 0], [0.66, 0.62, 0.66], 0.035);
  m.block(tower, wash, [0, 0.29, 0], [0.79, 0.1, 0.79]);
  for (const x of [-0.275, 0.275])
    for (const z of [-0.275, 0.275]) {
      m.block(tower, white, [x, 0.59, z], [0.113, 0.58, 0.113]);
    }
  m.oval(tower, bottle, [0, 0.64, 0], 0.165, 0.189, 0.165);
  m.cylinder(tower, bottle, [0, 0.51, 0], 0.2, 0.079);
  m.block(tower, paper, [0, 0.89, 0], [0.81, 0.13, 0.81]);
  m.pyramid(tower, bottle, [0, 1.32, 0], 0.95, 0.81);
  m.oval(tower, bottle, [0, 1.74, 0], 0.074);
  return base;
}

function ceremony(m: Model) {
  const path = group(m.root, 0.11);
  for (let i = 0; i < 6; i++) {
    m.box(
      path,
      i % 2 ? paper : wash,
      [0, 0.038, 0.67 + i * 0.339],
      [1, 0.084, 0.31],
      0.022,
    );
  }
  for (let i = 0; i < 3; i++) {
    m.box(
      path,
      i === 0 ? stone : white,
      [0, 0.081 + i * 0.083, 0.08 - i * 0.18],
      [1.63 - i * 0.15, 0.16, 0.8 - i * 0.14],
      0.025,
    );
  }
  for (const side of [-1, 1]) {
    for (let row = 0; row < 3; row++)
      for (let place = 0; place < 3; place++) {
        const chair = group(
          path,
          side * (0.95 + place * 0.52),
          0.118,
          0.29 + row * 0.54,
        );
        chair.rotation.y = side * -0.11;
        m.block(chair, white, [0, 0.23, 0], [0.401, 0.058, 0.34]);
        m.block(chair, paper, [0, 0.466, 0.163], [0.42, 0.15, 0.063]);
        for (const x of [-0.164, 0.164]) {
          m.box(chair, white, [x, 0.12, -0.13], [0.049, 0.24, 0.049]);
          m.box(chair, white, [x, 0.236, 0.15], [0.049, 0.47, 0.049]);
        }
      }
    // Festoon lights follow a sagging cable to each corner post.
    const point = (t: number): Point => [
      side * (1.29 + 1.07 * t),
      1.94 - 0.17 * t - 1.95 * t * (1 - t),
      -0.22 + t * 2.03,
    ];
    m.cylinder(path, bottle, [side * 2.36, 0.945, 1.81], 0.027, 1.74);
    m.oval(path, bottle, point(1), 0.056);
    for (let i = 1; i <= 12; i++) {
      const [x, y, z] = point(i / 12);
      m.beam(path, bottle, point((i - 1) / 12), [x, y, z], 0.011);
      m.cylinder(path, bottle, [x, y - 0.042, z], 0.022, 0.085);
      m.oval(path, white, [x, y - 0.12, z], 0.059, 0.072, 0.059);
    }
  }
}

export const plannerView = {
  width: 9.86,
  height: 8.22,
  centre: 1.19,
  yaw: 0.56,
  pitch: 0.48,
  maxTilt: 0.045,
  floor: -0.675,
};

export function planner(m: Model) {
  book(m);
  hall(m);
  ceremony(m);
  garden(m);
}

export function createPlanner(canvas: HTMLCanvasElement) {
  const m = new Model();
  planner(m);
  return studio(canvas, m.assemble(), plannerView);
}
