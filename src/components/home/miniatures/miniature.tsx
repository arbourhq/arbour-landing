"use client";

import Image from "next/image";
import { RotateCcw, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./miniature.module.css";

type Subject = "planner" | "invitation";

async function loadSubject(subject: Subject) {
  if (subject === "planner") {
    const { createPlanner, plannerView } = await import("./planner");
    return { build: createPlanner, view: plannerView };
  }
  const { createInvitation, invitationView } = await import("./stationery");
  return { build: createInvitation, view: invitationView };
}

// Leave the last frame on screen when the camera and bouquet settle.
function mount(
  canvas: HTMLCanvasElement,
  { build, view }: Awaited<ReturnType<typeof loadSubject>>,
) {
  const scene = build(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  let frame = 0;
  let last = 0;
  let visible = true;
  let yaw = view.yaw;
  let pitch = view.pitch;
  let angle = view.yaw;
  let scrollTurn = 0;
  let opening = 1;
  let bloom = 1;
  let tilt = 0;
  let hover = 0;
  let drag: { id: number; x: number; start: number } | null = null;

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    // Follow elapsed time so a slow frame never queues a long camera move.
    const ease =
      motion.matches || drag ? 1 : 1 - Math.exp(-Math.max(0, now - last) / 65);
    last = now;
    const target = angle + (motion.matches ? 0 : hover + scrollTurn);
    const elevation = view.pitch + (motion.matches ? 0 : tilt);
    const spread = motion.matches ? 1 : opening;
    yaw += (target - yaw) * ease;
    pitch += (elevation - pitch) * ease;
    bloom += (spread - bloom) * ease;
    if (Math.abs(spread - bloom) < 0.002) bloom = spread;
    scene.draw(
      Math.max(
        1,
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
      ),
      yaw,
      pitch,
      bloom,
    );
    if (
      bloom !== spread ||
      Math.abs(target - yaw) + Math.abs(elevation - pitch) > 0.002
    )
      requestDraw();
  }
  function requestDraw() {
    if (!frame && visible && !document.hidden) {
      if (performance.now() - last > 250) last = performance.now() - 16;
      frame = requestAnimationFrame(draw);
    }
  }
  function resetHover() {
    hover = tilt = 0;
    requestDraw();
  }
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      angle = yaw - (motion.matches ? 0 : scrollTurn);
      drag = { id: e.pointerId, x: e.clientX, start: angle };
      resetHover();
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (drag?.id === e.pointerId) {
        angle =
          drag.start -
          ((e.clientX - drag.x) * Math.PI * 1.5) / canvas.clientWidth;
      } else if (!drag && e.pointerType === "mouse" && !motion.matches) {
        hover = (e.offsetX / canvas.clientWidth - 0.5) * 0.26;
        tilt = (e.offsetY / canvas.clientHeight - 0.5) * 0.09;
      } else return;
      requestDraw();
    },
    { signal },
  );
  canvas.addEventListener("pointerleave", resetHover, { signal });
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      drag = null;
    },
    { signal },
  );
  motion.addEventListener("change", resetHover, { signal });
  document.addEventListener("visibilitychange", requestDraw, { signal });
  // Turn the book as it leaves and the invitation as it enters.
  // A stationary or offscreen scene needs no scroll or animation loop.
  const reveal = new IntersectionObserver(
    ([entry]) => {
      const entering = !visible && entry.isIntersecting;
      visible = entry.isIntersecting;
      if (!visible) return;
      if (entering) requestDraw();
      if (motion.matches || drag) return;
      const direction = entry.boundingClientRect.top < 0 ? -1 : 1;
      const next = direction * (1 - entry.intersectionRatio) * 0.78;
      opening = Math.min(1, entry.intersectionRatio * 1.3);
      if (Math.abs(next - scrollTurn) < 0.002) return;
      scrollTurn = next;
      requestDraw();
    },
    { threshold: Array.from({ length: 31 }, (_, i) => i / 30) },
  );
  reveal.observe(canvas);
  const resize = new ResizeObserver(requestDraw);
  resize.observe(canvas);
  draw(performance.now());
  return {
    turn(direction: number) {
      angle += (direction * Math.PI) / 4;
      requestDraw();
    },
    dispose() {
      events.abort();
      reveal.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      scene.dispose();
    },
  };
}

export function Miniature({ subject, alt }: { subject: Subject; alt: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<ReturnType<typeof mount> | null>(null);
  const [ready, setReady] = useState(false);
  const planner = subject === "planner";
  useEffect(() => {
    const node = canvas.current;
    if (!node || !window.WebGL2RenderingContext || !window.IntersectionObserver)
      return;
    let disposed = false;
    const start = async () => {
      try {
        const parts = await loadSubject(subject);
        if (disposed) return;
        model.current = mount(node, parts);
        setReady(true);
      } catch {
        // A blocked WebGL context or a failed chunk keeps the same still.
        setReady(false);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void start();
      },
      { rootMargin: "240px" },
    );
    const lost = (event: Event) => {
      event.preventDefault();
      setReady(false);
      model.current?.dispose();
      model.current = null;
    };
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", start);
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", start);
      model.current?.dispose();
      model.current = null;
    };
  }, [subject]);

  return (
    <div className={styles.model} data-ready={ready}>
      <Image
        className={styles.poster}
        src={`/miniatures/${subject}.webp`}
        alt={alt}
        width={planner ? 1536 : 900}
        height={planner ? 1281 : 753}
        preload={planner}
        unoptimized
      />
      <canvas ref={canvas} aria-hidden className={styles.scene} />
      {planner && ready ? (
        <div className={styles.turn}>
          <button
            type="button"
            onClick={() => model.current?.turn(-1)}
            aria-label="Rotate venue left"
          >
            <RotateCcw aria-hidden size={16} />
          </button>
          <span className="mono-label">Drag to rotate</span>
          <button
            type="button"
            onClick={() => model.current?.turn(1)}
            aria-label="Rotate venue right"
          >
            <RotateCw aria-hidden size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
