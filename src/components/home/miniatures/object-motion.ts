import { MathUtils, type WebGLRenderer } from "three";
import { createObject, type ObjectName } from "./objects";
import { createRenderer } from "./studio";

// One WebGL context for all of the small objects. Copy each finished frame
// into its own slot so the DOM still handles scrolling, clipping and links.
let shared: WebGLRenderer | undefined;
let users = 0;

export function mountObject(
  canvas: HTMLCanvasElement,
  name: ObjectName,
  delay: number,
  ready: (value: boolean) => void,
) {
  const surface = canvas.getContext("2d");
  const control = canvas.closest<HTMLElement>("button, a");
  if (!surface || !control) return;
  const target = surface;
  const button = control instanceof HTMLButtonElement;
  const renderer = (shared ??= createRenderer(
    document.createElement("canvas"),
  ));
  const scene = createObject(name, renderer);
  users++;
  const { yaw, pitch } = scene.view;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  let visible = false;
  let drawn = false;
  let frame = 0;
  let last = 0;
  let start = -Infinity;
  let arriving = false;
  let scroll = 0;
  let turn = 0;
  let hover = 0;
  let tilt = 0;
  let angle = yaw;
  let elevation = pitch;
  let dragged = false;
  let drag: { x: number; turn: number; id: number } | undefined;

  function schedule() {
    if (
      visible &&
      !frame &&
      !document.hidden &&
      !renderer.getContext().isContextLost()
    ) {
      if (performance.now() - last > 250) last = performance.now() - 16;
      frame = requestAnimationFrame(draw);
    }
  }

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    const still = motion.matches;
    const duration = arriving ? 660 : 810;
    const time = still ? 1 : MathUtils.clamp((now - start) / duration, 0, 1);
    // A replay winds back from the finished pose before playing forward.
    const progress = arriving
      ? time
      : time < 0.24
        ? 1 - MathUtils.smoothstep(time, 0, 0.24)
        : (time - 0.24) / 0.76;
    const destination = yaw + turn + (still ? 0 : hover + scroll * 0.9);
    const height = pitch + (still ? 0 : tilt - scroll * 0.21);
    const ease =
      still || drag || !drawn ? 1 : 1 - Math.exp(-Math.max(0, now - last) / 52);
    last = now;
    angle += (destination - angle) * ease;
    elevation += (height - elevation) * ease;
    scene.draw(canvas.width, angle, elevation, progress);
    target.clearRect(0, 0, canvas.width, canvas.height);
    target.drawImage(renderer.domElement, 0, 0);
    if (!drawn) {
      drawn = true;
      ready(true);
    }
    if (
      time < 1 ||
      Math.abs(destination - angle) + Math.abs(height - elevation) > 0.002
    )
      schedule();
  }

  function followScroll() {
    if (motion.matches) return;
    const rect = canvas.getBoundingClientRect();
    const next = (rect.top + rect.height / 2) / innerHeight - 0.5;
    if (Math.abs(scroll - next) < 0.001) return;
    scroll = next;
    schedule();
  }
  function play() {
    if (!visible || motion.matches || performance.now() - start < 330) return;
    start = performance.now();
    arriving = false;
    schedule();
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      if (!visible) {
        window.removeEventListener("scroll", followScroll);
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      if (!motion.matches) {
        arriving = true;
        start = performance.now() + delay;
      }
      window.addEventListener("scroll", followScroll, {
        signal,
        passive: true,
      });
      followScroll();
      schedule();
    },
    { threshold: 0.25 },
  );
  observer.observe(canvas);
  window.addEventListener("resize", followScroll, { signal });
  document.addEventListener("visibilitychange", schedule, { signal });
  motion.addEventListener(
    "change",
    () => {
      start = -Infinity;
      hover = tilt = 0;
      followScroll();
      schedule();
    },
    { signal },
  );
  const source = renderer.domElement;
  source.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      drawn = false;
      ready(false);
    },
    { signal },
  );
  source.addEventListener("webglcontextrestored", schedule, { signal });

  control.addEventListener(
    "pointerenter",
    (event) => {
      if (event.pointerType === "mouse") play();
    },
    { signal },
  );
  control.addEventListener(
    "focus",
    () => {
      if (control.matches(":focus-visible")) play();
    },
    { signal },
  );
  control.addEventListener(
    "pointermove",
    (event) => {
      if (drag?.id === event.pointerId) {
        const dx = event.clientX - drag.x;
        if (Math.abs(dx) > 4) dragged = true;
        if (dragged) turn = drag.turn - (dx * Math.PI) / canvas.clientWidth;
      } else if (!motion.matches && event.pointerType === "mouse") {
        const box = control.getBoundingClientRect();
        hover = (0.5 - (event.clientX - box.left) / box.width) * 1.12;
        tilt = ((event.clientY - box.top) / box.height - 0.5) * 0.46;
      } else return;
      schedule();
    },
    { signal },
  );
  control.addEventListener(
    "pointerleave",
    () => {
      hover = tilt = 0;
      schedule();
    },
    { signal },
  );
  if (button) {
    control.addEventListener(
      "pointerdown",
      (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        control.setPointerCapture(event.pointerId);
        drag = { x: event.clientX, id: event.pointerId, turn };
        dragged = false;
      },
      { signal },
    );
    control.addEventListener(
      "lostpointercapture",
      () => {
        drag = undefined;
      },
      { signal },
    );
    control.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        turn += ((event.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 4;
        schedule();
      },
      { signal },
    );
  }
  control.addEventListener(
    "click",
    (event) => {
      if (event.detail && dragged) return;
      if (button) turn = Math.abs(turn) < 0.1 ? -yaw * 2 : 0;
      play();
      schedule();
    },
    { signal },
  );

  return {
    play,
    dispose() {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.dispose();
      users--;
      if (!users) {
        renderer.dispose();
        shared = undefined;
      }
    },
  };
}
