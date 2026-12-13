"use client";

import { DeskObject } from "./miniatures/desk-object";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { STAGES } from "@/content/stages";
import { Row } from "@/components/ui/row";
import { Stage } from "./stage";
import styles from "./stage.module.css";

// Articles and the main nav link directly to these five anchors. Keep the
// selected stage when visitors continue down the page to pricing or FAQs.
export function StageStrip() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    function update() {
      const index = STAGES.findIndex(
        (stage) => window.location.hash === `#stage-${stage.id}`,
      );
      if (index >= 0) setActive(index);
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <Row id="board" still labelledBy="stages-title">
      <h2 id="stages-title" className="sr-only">
        Follow a job from enquiry to payment
      </h2>
      <nav aria-label="Stages">
        <ol className={styles.index}>
          {STAGES.map((stage, i) => (
            <li key={stage.id}>
              <a
                id={`stage-${stage.id}`}
                href={`#stage-${stage.id}`}
                aria-current={i === active ? "step" : undefined}
              >
                <DeskObject
                  subject={stage.id}
                  className={styles.object}
                  delay={i * 54}
                />
                <span>
                  <span className="mono-label mb-1 hidden text-ink-muted lg:block">
                    Stage {stage.index}
                  </span>
                  <span className="headline text-title max-lg:hidden">
                    {stage.name}
                  </span>
                  <span className="text-ui font-semibold lg:hidden">
                    {stage.short}
                  </span>
                </span>
              </a>
              {i < STAGES.length - 1 && (
                <ChevronRight aria-hidden className={styles.arrow} />
              )}
            </li>
          ))}
        </ol>
      </nav>
      {STAGES.map((stage, i) => (
        <div key={stage.id} data-current={i === active} className={styles.page}>
          <Stage stage={stage} next={STAGES[i + 1]} selected={active === i} />
        </div>
      ))}
    </Row>
  );
}
