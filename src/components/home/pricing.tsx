"use client";

import { DeskObject } from "./miniatures/desk-object";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { EXTRA_SEAT, TIERS, type Interval } from "@/content/pricing";
import { CONTACT_TOPICS } from "@/content/contact";
import { TRIAL_DAYS } from "@/content/site";
import { trackMetaEvent } from "@/components/meta-pixel";
import { trackRedditEvent } from "@/components/reddit-pixel";
import { TrialLink } from "@/components/trial-link";
import { buttonClass } from "@/components/ui/button";
import { Row } from "@/components/ui/row";
const vases = { Solo: "solo", Studio: "studio", House: "house" } as const;
const INTERVALS: { key: Interval; label: string }[] = [
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" },
];

export function Pricing() {
  const [interval, setInterval] = useState<Interval>("monthly");
  const yearly = interval === "yearly";
  const sectionRef = useRef<HTMLDivElement>(null);

  // ViewContent once per visit, once the plans have climbed a quarter of the
  // way up the screen. A rootMargin rather than a threshold: on a phone the
  // row is taller than four screens and would never reach a quarter visible.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            trackMetaEvent("ViewContent", { content_name: "pricing" });
            trackRedditEvent("ViewContent");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Row id="pricing" labelledBy="pricing-title" band="panel">
      <div
        ref={sectionRef}
        className="flex flex-wrap items-center justify-between gap-6 px-5 pt-14 pb-9 sm:px-8 sm:pt-20 lg:px-12"
      >
        <div>
          <h2 id="pricing-title" className="headline text-headline text-bottle">
            Plans and pricing.
          </h2>
          <p className="mt-4 max-w-[50ch] text-lead text-ink-secondary">
            Australian dollars, GST included. Try Solo or Studio free for{" "}
            {TRIAL_DAYS} days. No card required.
          </p>
        </div>
        <div>
          <fieldset className="m-0 inline-flex items-center gap-[3px] rounded-md border-0 bg-page p-1 inset-shadow-depth-panel">
            <legend className="sr-only">Billing interval</legend>
            {INTERVALS.map((option) => {
              const on = option.key === interval;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setInterval(option.key)}
                  className={`min-h-11 rounded-sm px-6 py-2 text-ui font-semibold transition-colors duration-[var(--duration-base)] max-lg:min-h-11 ${
                    on
                      ? "bg-bottle text-on-dark inset-shadow-depth-button"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </fieldset>
          <p className="mt-2 text-ui text-ink-secondary">
            Pay yearly and get two months free.
          </p>
        </div>
      </div>

      <div className="grid gap-4 px-5 sm:px-8 lg:grid-cols-3 lg:px-12">
        {TIERS.map((tier, i) => (
          <div
            key={tier.name}
            className="group flex min-w-0 flex-col rounded-md bg-page px-6 pt-4 pb-6 inset-shadow-[inset_0_0_0_1px_var(--border-default),inset_0_-5px_0_var(--border-default)] sm:px-8 sm:pb-9 lg:px-6 xl:px-8"
          >
            <div className="flex items-center justify-between gap-1">
              <div>
                <h3 className="headline text-page-title text-bottle">
                  {tier.name}
                </h3>
                {tier.enterprise && (
                  <span className="mono-label mt-1 inline-block rounded-sm bg-cornflower-wash px-2 py-1.5 font-semibold text-cornflower-ink">
                    Enterprise
                  </span>
                )}
              </div>
              <DeskObject
                subject={vases[tier.name]}
                label={`Turn the ${tier.name} flowers`}
                delay={i * 74}
                replayOn={interval}
                className="size-24 sm:size-28"
              />
            </div>
            <p className="max-w-[34ch] text-body text-ink-secondary lg:min-h-[4.5em]">
              {tier.who}
            </p>

            <div className="mt-6 flex min-h-24 flex-col justify-end border-t border-dashed border-input pt-6 lg:min-h-32">
              {tier.price === null ? (
                <span className="headline text-page-title text-ink">
                  By arrangement
                </span>
              ) : (
                <span
                  key={interval}
                  className="headline animate-flip text-[clamp(3rem,5vw,4rem)] leading-[.92] text-ink tabular-nums"
                >
                  $
                  {yearly
                    ? tier.price.yearly.toLocaleString("en-AU")
                    : tier.price.monthly}
                </span>
              )}
              <span className="mono-label mt-2 text-ink-muted">
                {tier.price === null
                  ? "Contact Ben or Alex"
                  : yearly
                    ? "AUD a year"
                    : "AUD a month"}
              </span>
            </div>

            <div className="mt-6">
              {tier.enterprise ? (
                <Link
                  href={`/contact?topic=${encodeURIComponent(CONTACT_TOPICS[1])}`}
                  className={buttonClass("secondary", "md", "w-full")}
                >
                  Talk to us
                </Link>
              ) : (
                <TrialLink size="md" className="w-full" />
              )}
            </div>

            <p className="mono-label m-0 mt-6 text-ink-muted">
              {tier.limits.join(" · ")}
            </p>
            <ul className="m-0 mt-3 list-none p-0">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 border-t border-line py-2.5 text-body text-ink"
                >
                  <Check
                    aria-hidden
                    className="mt-[0.2em] size-4 shrink-0 text-sprout-ink"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="max-w-[88ch] px-5 pt-8 pb-14 text-body text-ink-secondary sm:px-8 sm:pb-20 lg:px-12">
        Extra Studio seats cost ${EXTRA_SEAT.monthly} a month or $
        {EXTRA_SEAT.yearly} a year each. You get one trial per person, with your
        chosen plan from day one. Billing starts when the trial ends. Refer
        another vendor and get 10% off your base plan for 24 months once they
        pay.
      </p>
    </Row>
  );
}
