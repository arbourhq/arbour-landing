import type { WebGLRenderer } from "three";
import { stationery } from "./stationery";
import { trades } from "./trades";
import { Model, studio } from "./studio";

export const objects = { ...stationery, ...trades };
export type ObjectName = keyof typeof objects;

// Live scenes and their no-WebGL posters share the same framing.
export function objectView(name: ObjectName) {
  const reverse = [
    "quote",
    "day",
    "coffee",
    "studio",
    "camera",
    "video",
    "answers",
  ].includes(name);
  return {
    width: 3.52,
    height: 3.52,
    centre: name === "styling" ? -0.1 : 0,
    yaw: name === "paid" ? 0.22 : reverse ? -0.38 : 0.36,
    pitch: name === "coffee" ? 0.48 : 0.26,
    maxTilt: 0.34,
  };
}

export function createObject(name: ObjectName, renderer: WebGLRenderer) {
  const m = new Model();
  objects[name](m);
  const view = objectView(name);
  return { ...studio(renderer.domElement, m.assemble(), view, renderer), view };
}
