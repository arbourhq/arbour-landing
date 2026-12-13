import { Color, type Group } from "three";
import {
  bottle,
  group,
  lilac,
  type Model,
  type Point,
  sprout,
  white,
} from "./studio";

const mix = (amount: number) =>
  new Color(bottle).lerp(new Color(sprout), amount).getHex();
const fern = mix(0.18);
const leaf = mix(0.38);
const pine = mix(0.055);

export function flower(
  m: Model,
  parent: Group,
  at: Point,
  r: number,
  colour: number,
) {
  const head = group(parent, ...at);
  for (let p = 0; p < 5; p++) {
    const a = (p * Math.PI * 2) / 5;
    m.oval(
      head,
      colour,
      [Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, 0],
      r * 0.52,
      r * 0.38,
      r * 0.33,
    ).rotation.z = a;
  }
  m.oval(head, sprout, [0, 0, r * 0.24], r * 0.29);
  return head;
}

export function garden(m: Model) {
  // Repeatable planting keeps the first frame identical to the still.
  let seed = 34;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  function hedge(x: number, z: number, r: number) {
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4;
      const y = random();
      m.oval(
        m.root,
        [pine, fern, leaf][i % 3],
        [
          x + Math.cos(a) * r * 0.6,
          0.14 + y * r * 0.5,
          z + Math.sin(a) * r * 0.55,
        ],
        r * 0.62,
        r * (0.54 + random() * 0.4),
        r * 0.54,
      );
    }
  }

  function cypress(x: number, z: number, height: number, tint: number) {
    const root = group(m.root, x, 0.12, z);
    m.cylinder(root, bottle, [0, height * 0.18, 0], 0.056, height * 0.36);
    const crown = group(root, 0, height * 0.18, 0);
    crown.scale.setScalar(height);
    m.oval(crown, tint, [0, 0.41, 0], 0.132, 0.42, 0.132);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4;
      const t = (i + 1) / 28;
      const r = (1 - t * 0.65) * 0.105;
      const tuft = group(
        crown,
        Math.cos(a) * r,
        t * 0.68 + 0.06,
        Math.sin(a) * r,
      );
      tuft.rotation.y = -a;
      m.oval(
        tuft,
        i % 5 ? tint : mix(0.12),
        [0, 0, 0],
        r * 0.67,
        0.13,
        r * 0.61,
      ).rotation.z = -0.19;
    }
  }

  function flowers(
    x: number,
    y: number,
    z: number,
    count: number,
    radius: number,
  ) {
    for (let i = 0; i < count; i++) {
      const a = 2.4 * i;
      const r = radius * Math.sqrt(random());
      const centre: Point = [
        x + Math.sin(a) * r,
        y + random() * 0.15,
        z + Math.cos(a) * r,
      ];
      const stem = group(m.root, ...centre);
      stem.rotation.y = a;
      m.oval(
        stem,
        i % 3 ? fern : leaf,
        [0, -0.08, 0],
        0.065,
        0.19,
        0.042,
      ).rotation.x = 0.65;
      const head = flower(
        m,
        m.root,
        centre,
        0.053 + random() * 0.084,
        i % 3 ? white : lilac,
      );
      head.rotation.set(-random() * 1.5, random() - 0.3, a);
    }
  }

  for (const side of [-1, 1]) {
    // A clipped garden either side of the stone path.
    m.box(
      m.root,
      leaf,
      [side * 1.79 + 0.11, 0.05, -0.1],
      [2.42, 0.13, 4.44],
      0.062,
    );
    m.box(
      m.root,
      fern,
      [side * 2.77 + 0.11, 0.17, -0.12],
      [0.39, 0.28, 4.22],
      0.11,
    );
    cypress(side * 2.13 + 0.11, -1.85, side === 1 ? 2.52 : 2.96, pine);
    cypress(side * 2.62 + 0.11, -1.42, side === 1 ? 1.96 : 2.33, fern);
    cypress(side * 2.52 + 0.11, -0.61, 1.56, bottle);
    cypress(side * 2.65 + 0.11, 1.22, 1.36, pine);
    for (let i = 0; i < 7; i++)
      hedge(side * 2.76 + 0.11, -1.84 + i * 0.59, 0.26 + random() * 0.16);
    for (let i = 0; i < 5; i++)
      flowers(side * 2.78 + 0.11, 0.41, -1.1 + i * 0.74, 10, 0.29);
    hedge(side * 1.75 + 0.11, -0.32, 0.49);
    flowers(side * 1.75 + 0.11, 0.55, -0.32, 14, 0.36);
    for (let i = 0; i < 4; i++) {
      hedge(side * (0.78 + i * 0.49) + 0.11, 1.92, 0.21);
      flowers(side * (0.78 + i * 0.49) + 0.11, 0.34, 1.92, 7, 0.19);
    }
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const angle = (t * Math.PI) / 2;
      flowers(
        0.11 + side * (0.66 * Math.cos(angle) + random() * 0.048),
        1.25 + 0.66 * Math.sin(angle),
        -0.14,
        3,
        0.09,
      );
    }
    for (let i = 0; i < 5; i++)
      flowers(0.11 + side * 0.65, 0.44 + i * 0.17, -0.16, 3, 0.11);
  }
}
