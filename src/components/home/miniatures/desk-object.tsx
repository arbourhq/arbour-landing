"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ObjectName } from "./objects";
import type { mountObject } from "./object-motion";

type Props = {
  subject: ObjectName;
  className: string;
  label?: string;
  delay?: number;
  replayOn?: string;
};

export function DeskObject({
  subject,
  className,
  label,
  delay = 0,
  replayOn,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountObject>>(undefined);
  const [live, setLive] = useState<ObjectName>();
  const ready = live === subject;

  useEffect(() => {
    const node = canvas.current;
    if (!node || !window.WebGL2RenderingContext || !window.IntersectionObserver)
      return;
    let disposed = false;
    const start = async () => {
      try {
        const { mountObject } = await import("./object-motion");
        if (disposed) return;
        scene.current = mountObject(node, subject, delay, (on) =>
          setLive(on ? subject : undefined),
        );
      } catch {
        // Keep the matching still when the chunk or WebGL is unavailable.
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
    observer.observe(node);
    const faq = subject === "answers" ? node.closest("#faq") : null;
    const reply = (event: Event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.open)
        scene.current?.play();
    };
    faq?.addEventListener("toggle", reply, true);
    return () => {
      disposed = true;
      observer.disconnect();
      faq?.removeEventListener("toggle", reply, true);
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, [subject, delay]);
  useEffect(() => {
    scene.current?.play();
  }, [replayOn]);

  const size = label ? 256 : 176;
  const content = (
    <span
      className="relative block size-full pointer-events-none"
      aria-hidden
      data-object={subject}
      data-live={ready}
    >
      <Image
        src={`/miniatures/${subject}.webp`}
        alt=""
        width={300}
        height={300}
        unoptimized
        className={ready ? "size-full opacity-0" : "size-full"}
      />
      <canvas
        ref={canvas}
        width={size}
        height={size}
        className={`absolute inset-0 size-full ${ready ? "" : "opacity-0"}`}
      />
    </span>
  );
  // Stage objects belong to their anchor. A second button would steal taps.
  return label ? (
    <button
      type="button"
      disabled={!ready}
      aria-hidden={!ready}
      aria-label={label}
      className={`shrink-0 select-none rounded-md enabled:[touch-action:pan-y_pinch-zoom] enabled:cursor-grab enabled:active:cursor-grabbing ${className}`}
    >
      {content}
    </button>
  ) : (
    <span className={`block shrink-0 select-none ${className}`}>{content}</span>
  );
}
