"use client";

import Link from "next/link";
import { DeskObject } from "./miniatures/desk-object";
import type { ObjectName } from "./miniatures/objects";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useCategory } from "@/components/category-context";
import { PipelineFragment } from "./pipeline-fragment";
import { Row } from "@/components/ui/row";
import { CATEGORIES } from "@/content/categories";
import { APP, WEDDING_CRM_LINK } from "@/content/site";

const tools: Record<string, ObjectName> = {
  Photographers: "camera",
  Videographers: "video",
  Florists: "house",
  Celebrants: "microphone",
  Venues: "venue",
  Caterers: "catering",
  "Bands & DJs": "music",
  "Hair & makeup": "brushes",
  Stylists: "styling",
  Cake: "day",
  Planners: "quote",
};

const CLAIMS = [
  {
    title: "Bring your records",
    lines: [
      "Import from Studio Ninja, Dubsado, Pixieset or Sprout Studio, or map your own CSV.",
      "API keys and the full API reference on every plan. Outbound webhooks on Studio and House.",
      "Export the whole organisation as one ZIP, files included, whenever you like.",
    ],
  },
  {
    title: "Built in Australia",
    lines: [
      "Australian dollars, GST included, ABN on the tax invoice.",
      "Dates the right way round. Weeks start on Monday.",
      "Gmail and Microsoft 365, Stripe, Xero, QuickBooks, Flodesk.",
      "Support answered by one of the two founders, Saturdays included.",
    ],
  },
  {
    title: "Beyond weddings",
    lines: [
      "A corporate function or a commercial shoot gets its own workflow, or shares yours.",
      "Custom fields carry what your category needs, nothing hard-coded.",
      "Pick a category at sign-up and the starter fields, questions and stages are there.",
    ],
  },
];

export function Vendors() {
  const { category, index, setIndex } = useCategory();
  const { when, then } = category.automation;

  return (
    <Row id="vendors" labelledBy="vendors-title">
      <div className="grid gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <div>
          <div className="flex items-center gap-3 sm:gap-5">
            <h2
              id="vendors-title"
              className="headline max-w-[17ch] text-headline text-bottle"
            >
              Built for the whole industry.
            </h2>
            <DeskObject
              key={category.name}
              subject={tools[category.name]}
              label={`Turn the model for ${category.name.toLowerCase()}`}
              className="size-[clamp(4.75rem,22vw,9.5rem)] lg:size-[clamp(7rem,10.5vw,9.5rem)]"
            />
          </div>
          <p className="mt-5 max-w-[44ch] text-lead text-ink-secondary">
            Pick your trade to see a sample pipeline. At sign-up, Arbour sets up
            your stages, fields and enquiry form. You can change the lot.
          </p>
          <fieldset className="mt-7 flex flex-wrap gap-2">
            <legend className="sr-only">Vendor category</legend>
            {CATEGORIES.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === i}
                aria-controls="vendor-setup"
                onClick={() => setIndex(i)}
                className="relative flex min-h-11 items-center rounded-md border border-input bg-page px-4 aria-pressed:pr-2 aria-pressed:pl-6 text-ui font-semibold hover:border-input-hover hover:bg-panel aria-pressed:border-transparent aria-pressed:bg-bottle aria-pressed:text-on-dark aria-pressed:inset-shadow-depth-button motion-safe:transition-transform motion-safe:duration-[var(--duration-pop)] motion-safe:ease-overshoot motion-safe:hover:-translate-y-[3px]"
              >
                {index === i && (
                  <Check
                    aria-hidden
                    size={15}
                    className="absolute left-1.5 text-sprout"
                  />
                )}
                {item.name}
              </button>
            ))}
          </fieldset>
        </div>
        <div
          id="vendor-setup"
          className="rounded-md bg-panel p-3 inset-shadow-depth-panel sm:p-6"
        >
          <PipelineFragment />
          <div
            className="px-2 pt-6 pb-3 sm:px-3"
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="mono-label text-ink-muted">
              Sample automation for {category.name}
            </p>
            <p
              key={category.name}
              className="headline mt-3 animate-swap text-title text-bottle sm:text-section"
            >
              {when}, {then.charAt(0).toLowerCase()}
              {then.slice(1)}.
            </p>
          </div>
        </div>
      </div>
      <div className="cell-rule-t grid lg:grid-cols-3">
        {CLAIMS.map((claim, i) => (
          <details
            key={claim.title}
            className="group border-line px-5 first:border-0 max-lg:border-t sm:px-8 lg:border-l lg:px-10"
          >
            <summary className="headline flex min-h-16 items-center justify-between gap-4 py-5 text-title text-bottle hover:underline hover:underline-offset-4">
              {claim.title}
              <Plus
                aria-hidden
                size={18}
                className="shrink-0 group-open:rotate-45"
              />
            </summary>
            <ul className="pb-6">
              {claim.lines.map((line) => (
                <li
                  key={line}
                  className="border-t border-line py-3 text-body text-ink-secondary"
                >
                  {line}
                </li>
              ))}
            </ul>
            {i === 1 && (
              <Link
                href={WEDDING_CRM_LINK.href}
                className="mb-6 inline-flex items-center gap-2 font-semibold text-bottle underline underline-offset-4"
              >
                {WEDDING_CRM_LINK.label}
                <ArrowRight aria-hidden size={15} />
              </Link>
            )}
          </details>
        ))}
      </div>
      <p className="cell-rule-t px-5 py-5 text-body text-ink-secondary sm:px-8 lg:px-12">
        Every screen is in the{" "}
        <a
          href={APP.help}
          className="font-semibold text-bottle underline underline-offset-4"
        >
          help centre
        </a>
        . No login required.
      </p>
    </Row>
  );
}
