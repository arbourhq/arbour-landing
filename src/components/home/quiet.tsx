"use client";

import { DeskObject } from "./miniatures/desk-object";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useCategory } from "@/components/category-context";
import { ArbySheet } from "./arby-sheet";
import { CaptureFrame } from "./capture-frame";
import { NeedsYou } from "./needs-you";
import { Row } from "@/components/ui/row";
import { PRODUCT } from "@/content/product";
import { AUTOMATION_CAPTURE } from "@/content/stages";

const features = [
  { id: "overview", name: "Your morning overview" },
  { id: "automations", name: "Automations" },
  { id: "arby", name: "Arby, your assistant" },
] as const;

export function Quiet() {
  const { category } = useCategory();
  const [active, setActive] =
    useState<(typeof features)[number]["id"]>("overview");
  return (
    <Row band="bottle" labelledBy="quiet-title">
      <div className="flex items-center gap-3 px-5 pt-12 pb-8 sm:gap-8 sm:px-8 sm:pt-16 lg:px-12">
        <h2
          id="quiet-title"
          className="headline text-[clamp(2.8rem,7vw,6.5rem)] leading-[.92] text-on-dark"
        >
          Nothing needs you.
        </h2>
        <DeskObject
          subject="coffee"
          label="Turn the coffee cup"
          replayOn={active}
          className="size-[clamp(5rem,11vw,10rem)] -rotate-12"
        />
      </div>
      <div className="grid items-center gap-6 px-5 pb-14 sm:px-8 sm:pb-20 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:px-12">
        <div>
          {features.map(({ id, name }) => {
            const open = active === id;
            return (
              <div
                key={id}
                className="border-t border-on-dark/25 last:border-b"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-disabled={open}
                    aria-controls={`quiet-${id}`}
                    onClick={() => setActive(id)}
                    className="headline flex min-h-16 w-full items-center justify-between gap-4 text-left text-section text-on-dark hover:underline hover:underline-offset-4 aria-disabled:cursor-default"
                  >
                    {name}
                    <ChevronDown
                      aria-hidden
                      size={20}
                      className={open ? "rotate-180" : ""}
                    />
                  </button>
                </h3>
                <div
                  id={`quiet-${id}`}
                  hidden={!open}
                  className="animate-swap pb-6"
                >
                  <p className="max-w-[52ch] text-body text-on-dark/90">
                    {PRODUCT[id]}
                  </p>
                  {id === "automations" && (
                    <div className="mt-5 rounded-md border border-on-dark/25 p-4">
                      <p className="mono-label mb-2 text-on-dark/80">
                        Example for {category.name}
                      </p>
                      <p>
                        {category.automation.when}. {category.automation.then}.
                      </p>
                    </div>
                  )}
                  {id === "arby" && (
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-controls="arby-help"
                      onClick={() =>
                        window.dispatchEvent(new Event("arby-help-open"))
                      }
                      className="mt-4 inline-flex min-h-11 items-center gap-3 font-semibold underline underline-offset-4"
                    >
                      Ask Arby about Arbour <ArrowRight aria-hidden size={16} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="grid min-h-[18rem] items-center rounded-md bg-panel p-3 text-ink [--focus:var(--bottle)] sm:min-h-[24rem] sm:p-6 lg:min-h-[28rem]">
          <div key={active} className="animate-swap">
            {active === "overview" ? (
              <div className="mx-auto max-w-[28rem]">
                <NeedsYou />
              </div>
            ) : active === "arby" ? (
              <ArbySheet className="mx-auto w-full max-w-[21rem]" />
            ) : (
              <CaptureFrame
                capture={AUTOMATION_CAPTURE}
                sizes="(max-width:1024px) 90vw, 640px"
                caption="Real screen, seed data · Automations"
              />
            )}
          </div>
        </div>
      </div>
    </Row>
  );
}
