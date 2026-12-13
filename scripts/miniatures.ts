import { createPlanner } from "../src/components/home/miniatures/planner";
import { createInvitation } from "../src/components/home/miniatures/stationery";
import {
  createObject,
  objects,
  type ObjectName,
} from "../src/components/home/miniatures/objects";
import { createRenderer } from "../src/components/home/miniatures/studio";

const frames = (Object.keys(objects) as ObjectName[]).map((name) => [
  name,
  (canvas: HTMLCanvasElement) => {
    const renderer = createRenderer(canvas);
    const scene = createObject(name, renderer);
    return {
      draw: scene.draw,
      dispose() {
        scene.dispose();
        renderer.dispose();
      },
    };
  },
]);
Object.assign(window, {
  miniatures: {
    planner: createPlanner,
    invitation: createInvitation,
    ...Object.fromEntries(frames),
  },
});
