"use client";

import { useRef, useState } from "react";
import { ArrowRight, Crosshair, Minus, Plus } from "lucide-react";
import { CaptureFrame } from "@/components/home/capture-frame";
import type { Stage as StageContent } from "@/content/stages";
import styles from "./stage.module.css";

export function Stage({
  stage,
  next,
  selected,
}: {
  stage: StageContent;
  next?: StageContent;
  selected: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const [detail, setDetail] = useState<number | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  function showDetail(i: number) {
    if (detail === i) {
      setDetail(null);
      return;
    }
    setDetail(i);
    const node = screen.current;
    if (!node) return;
    const { top, bottom } = node.getBoundingClientRect();
    const nav = parseFloat(
      getComputedStyle(document.documentElement).scrollPaddingTop,
    );
    if (top < nav || bottom > innerHeight)
      node.scrollIntoView({ block: "start" });
  }

  return (
    <section className={styles.stage} aria-labelledby={`${stage.id}-title`}>
      <h3 id={`${stage.id}-title`} className="headline text-stage text-bottle">
        {stage.title}
      </h3>
      <div className={styles.demo}>
        <div ref={screen} className={styles.screen}>
          <CaptureFrame
            capture={stage.capture}
            focus={stage.focus}
            highlight={
              selected && detail !== null ? stage.facts[detail].regions : null
            }
            sizes="(max-width:640px) 300vw, (max-width:1024px) 92vw, 800px"
            caption={`Screen recording, seed data · ${stage.name}`}
          />
        </div>
      </div>
      <div className={styles.facts}>
        {stage.facts.map((fact, i) => {
          const id = `${stage.id}-fact-${i}`;
          const expanded = i === open;
          return (
            <div key={fact.label} className="border-t border-line">
              <h4>
                <button
                  type="button"
                  aria-controls={id}
                  aria-expanded={expanded}
                  onClick={() => {
                    setOpen(expanded ? null : i);
                    setDetail(null);
                  }}
                  className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-semibold hover:text-bottle"
                >
                  {fact.label}
                  {expanded ? (
                    <Minus aria-hidden size={16} />
                  ) : (
                    <Plus aria-hidden size={16} />
                  )}
                </button>
              </h4>
              <div id={id} hidden={!expanded} className="animate-swap pb-4">
                <p className="max-w-[52ch] text-body text-ink-secondary">
                  {fact.body}
                </p>
                {fact.regions && (
                  <button
                    type="button"
                    aria-pressed={detail === i}
                    onClick={() => showDetail(i)}
                    className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-sm bg-panel px-3 text-dense font-semibold text-bottle hover:bg-panel-hover aria-pressed:bg-sprout-wash max-lg:min-h-11"
                  >
                    <Crosshair aria-hidden size={15} />
                    {detail === i ? "Back to demo" : "Show on screen"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
        <a
          className="flex min-h-12 items-center justify-between gap-2 border-t border-line text-ui font-semibold text-bottle underline-offset-4 hover:underline"
          href={next ? `#stage-${next.id}` : "#vendors"}
        >
          {next ? `Next, ${next.name.toLowerCase()}` : "See your workflow"}{" "}
          <ArrowRight aria-hidden size={17} />
        </a>
      </div>
    </section>
  );
}
