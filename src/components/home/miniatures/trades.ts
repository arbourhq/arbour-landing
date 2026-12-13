import { MathUtils } from "three";
import { flower } from "./garden";
import { hall } from "./planner";
import {
  bottle,
  group,
  ink,
  lilac,
  type Model,
  paper,
  sprout,
  wash,
  white,
} from "./studio";

function camera(m: Model, film = false) {
  const body = group(m.root, 0, film ? -0.32 : -0.06, -0.18);
  body.rotation.z = -0.09;
  m.box(body, bottle, [0, 0, 0], [2.48, 1.54, 0.81], 0.18);
  m.box(body, paper, [0, 0.48, 0], [2.5, 0.55, 0.83], 0.12);
  m.box(body, ink, [-0.92, -0.12, 0.42], [0.43, 1.15, 0.25], 0.11);
  m.box(body, ink, [0.91, 0.49, 0.45], [0.35, 0.21, 0.06], 0.03);
  const lens = group(body, 0.11, -0.018, 0.42);
  lens.rotation.x = Math.PI / 2;
  m.cylinder(lens, ink, [0, 0.14, 0], 0.73, 0.41);
  m.cylinder(lens, bottle, [0, 0.49, 0], 0.63, 0.35);
  m.ring(lens, sprout, [0, 0.44, 0], 0.637, 0.044).rotation.x = Math.PI / 2;
  m.ring(lens, wash, [0, 0.68, 0], 0.53, 0.046).rotation.x = Math.PI / 2;
  m.cylinder(lens, ink, [0, 0.68, 0], 0.49, 0.074);
  m.oval(lens, lilac, [-0.13, 0.717, -0.16], 0.17, 0.035, 0.123);
  m.oval(lens, white, [0.1, 0.717, -0.25], 0.054);
  m.animate((t) => {
    lens.scale.y = 0.3 + 0.7 * t;
    lens.rotation.y = (t - 1) * 2.2;
  });
  if (!film) {
    m.box(body, bottle, [0.1, 0.79, -0.04], [0.87, 0.4, 0.62], 0.07);
    m.box(body, lilac, [0.1, 0.84, 0.28], [0.54, 0.16, 0.05], 0.024);
    const shutter = m.cylinder(body, sprout, [-0.87, 0.84, 0], 0.19, 0.19);
    m.animate((t) => {
      shutter.position.y = 0.84 - 0.11 * Math.sin(t * Math.PI);
    });
    return;
  }
  m.box(body, bottle, [0, 0.76, 0], [1.46, 0.12, 0.47], 0.05);
  for (const side of [-1, 1]) {
    const spool = group(body, side * 0.54, 1.27, 0);
    m.cylinder(spool, bottle, [0, 0, 0], 0.51, 0.46).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4;
      m.cylinder(
        spool,
        wash,
        [Math.sin(a) * 0.32, Math.cos(a) * 0.32, 0.23],
        0.122,
        0.026,
      ).rotation.x = Math.PI / 2;
    }
    m.animate((t) => {
      spool.rotation.z = t * 3;
    });
  }
}

function venue(m: Model) {
  // Pivot about the centre of the hall, independent of its spot in the garden.
  hall(m).position.set(0, 0, 1.055);
  m.root.scale.setScalar(0.55);
  m.root.position.y = -1.32;
  m.animate((t) => {
    m.root.rotation.y = (t - 1) * 1.28;
  });
}

function microphone(m: Model) {
  m.cylinder(m.root, bottle, [0, -1.19, 0], 0.76, 0.16);
  m.cylinder(m.root, bottle, [0, -0.91, 0], 0.108, 0.5);
  const mic = group(m.root, 0, 0.4);
  m.box(mic, bottle, [0, 0, 0], [1.25, 1.93, 1.16], 0.51);
  m.box(mic, wash, [0, 0.35, 0], [1.26, 1.27, 1.17], 0.5);
  for (let i = 0; i < 5; i++) {
    m.block(mic, bottle, [0, i * 0.15 - 0.03, 0.58], [0.77, 0.06, 0.064]);
  }
  m.oval(mic, sprout, [0, -0.4, 0.582], 0.115);
  for (const s of [-1, 1]) {
    m.block(m.root, bottle, [s * 0.79, -0.15, 0], [0.16, 1.13, 0.27]);
    m.cylinder(m.root, lilac, [s * 0.77, 0.4, 0], 0.17, 0.43).rotation.z =
      Math.PI / 2;
  }
  m.block(m.root, bottle, [0, -0.69, 0], [1.72, 0.17, 0.26]);
  m.animate((t) => {
    mic.rotation.x = (t - 1) * 1.28 - 0.2;
  });
}

function catering(m: Model) {
  m.cylinder(m.root, bottle, [0, -0.71, 0], 1.44, 0.14);
  m.ring(m.root, sprout, [0, -0.65, 0], 1.35, 0.068).rotation.x = Math.PI / 2;
  m.cylinder(m.root, wash, [0, -0.57, 0], 1.2, 0.1);
  const lid = group(m.root, 0, -0.52);
  m.cylinder(lid, bottle, [0, 0.08, 0], 1.18, 0.16);
  for (let i = 0; i < 15; i++) {
    const y = i / 15;
    m.cylinder(
      lid,
      paper,
      [0, 0.17 + y * 1.03, 0],
      1.13 * Math.sqrt(1 - y * y),
      0.075,
    );
  }
  m.oval(lid, bottle, [0, 1.27, 0], 0.22, 0.16, 0.22);
  m.animate((t) => {
    lid.position.y = -0.52 + 0.62 * Math.sin(Math.PI * t);
    lid.rotation.z = 0.14 * Math.sin(Math.PI * t);
  });
}

function music(m: Model) {
  m.root.rotation.z = -0.14;
  m.box(m.root, bottle, [0, 0, 0], [2.66, 2.17, 0.49], 0.16);
  const disc = group(m.root, -0.28, 0, 0.28);
  m.cylinder(disc, ink, [0, 0, 0], 0.935, 0.14).rotation.x = Math.PI / 2;
  for (const r of [0.86, 0.78, 0.68, 0.55])
    m.ring(disc, bottle, [0, 0, 0.068], r, 0.023);
  m.cylinder(disc, lilac, [0, 0, 0.08], 0.39, 0.045).rotation.x = Math.PI / 2;
  m.oval(disc, white, [0.18, -0.11, 0.102], 0.097, 0.062, 0.03);
  m.oval(disc, ink, [0, 0, 0.102], 0.073);
  const arm = group(m.root, 0.99, 0.68, 0.48);
  m.cylinder(arm, sprout, [0, 0, -0.06], 0.175, 0.39).rotation.x = Math.PI / 2;
  m.beam(arm, paper, [0, 0, 0], [-0.26, -1.14, 0], 0.075);
  m.beam(arm, paper, [-0.26, -1.14, 0], [-0.64, -1.22, 0], 0.075);
  m.block(arm, lilac, [-0.66, -1.22, 0], [0.26, 0.17, 0.19]);
  m.animate((t) => {
    disc.rotation.z = -Math.PI * t * 2;
    arm.rotation.z = 0.64 * (1 - t) - 0.14;
  });
}

function brushes(m: Model) {
  m.cylinder(m.root, bottle, [0, -0.66, 0], 0.67, 1.25);
  m.ring(m.root, sprout, [0, -0.18, 0], 0.664, 0.054).rotation.x = Math.PI / 2;
  for (let i = -1; i <= 1; i++) {
    const brush = group(m.root, i * 0.245, -0.47, -0.12 * i);
    m.cylinder(brush, paper, [0, 0.55, 0], 0.114, 1.16);
    m.cylinder(brush, bottle, [0, 1.12, 0], 0.145, 0.28);
    m.oval(brush, i === 0 ? lilac : 0x4c3a99, [0, 1.52, 0], 0.26, 0.4, 0.25);
    m.animate((t) => {
      brush.rotation.z = -i * (0.22 + t * 0.3);
    });
  }
}

function styling(m: Model) {
  m.cylinder(m.root, bottle, [0, -1.1, 0], 1.31, 0.13);
  for (let i = 0; i < 3; i++) {
    const candle = group(m.root, (i - 1) * 0.72, -1.05, i === 1 ? -0.28 : 0.24);
    const height = [1.12, 1.83, 0.78][i];
    m.cylinder(
      candle,
      i === 1 ? lilac : paper,
      [0, height / 2, 0],
      0.36,
      height,
    );
    const flame = group(candle, 0, height, 0);
    m.oval(flame, sprout, [0, 0.24, 0], 0.12, 0.24, 0.12);
    m.cylinder(candle, ink, [0, height, 0], 0.03, 0.2);
    m.animate((t) => {
      flame.scale.setScalar(MathUtils.smoothstep(t, 0.22 * i, 0.48 + 0.22 * i));
      flame.rotation.z = 0.37 * Math.sin(t * 2 * Math.PI + i);
    });
  }
  flower(m, m.root, [0, -0.72, 0.92], 0.35, bottle).rotation.x = -0.5;
}

function answers(m: Model) {
  const question = group(m.root, -0.34, 0.31, -0.29);
  m.box(question, bottle, [0, 0, 0], [2.29, 1.48, 0.43], 0.18);
  m.block(question, bottle, [-0.67, -0.65, 0], [0.62, 0.62, 0.32]).rotation.z =
    Math.PI / 4;
  for (let i = 0; i < 3; i++) {
    const dot = m.oval(question, white, [(i - 1) * 0.42, 0, 0.26], 0.124);
    m.animate((t) => {
      dot.position.y =
        0.21 *
        Math.sin(Math.PI * MathUtils.smoothstep(t, i * 0.14, 0.4 + i * 0.14));
    });
  }
  const reply = group(m.root, 0.49, -0.42, 0.43);
  m.box(reply, lilac, [0, 0, 0], [1.83, 1.17, 0.42], 0.17);
  m.block(reply, lilac, [0.53, -0.49, 0], [0.46, 0.46, 0.32]).rotation.z =
    Math.PI / 4;
  for (const i of [-1, 1])
    m.block(
      reply,
      bottle,
      [i * -0.07, i * 0.125, 0.22],
      [1 + i * 0.12, 0.117, 0.065],
    );
  m.animate((t) => {
    const amount = MathUtils.smoothstep(t, 0.34, 1);
    reply.position.y = -0.87 + amount * 0.45;
    reply.scale.setScalar(0.17 + amount * 0.83);
    reply.rotation.y = 1.24 * (1 - amount);
  });
}

export const trades = {
  camera: (m: Model) => camera(m),
  video: (m: Model) => camera(m, true),
  microphone,
  venue,
  catering,
  music,
  brushes,
  styling,
  answers,
};
