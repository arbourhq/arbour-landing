import Link from "next/link";
import { DeskObject } from "./miniatures/desk-object";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQS } from "@/content/faq";
import { Row } from "@/components/ui/row";
import { buttonClass } from "@/components/ui/button";

export function Faq() {
  return (
    <Row
      id="faq"
      labelledBy="faq-title"
      sheetClassName="grid items-start gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.8fr] lg:gap-16 lg:px-12"
    >
      <div className="flex items-center justify-between gap-2 lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:block">
        <div>
          <h2
            id="faq-title"
            className="headline max-w-[12ch] text-headline text-bottle"
          >
            Reasonable questions.
          </h2>
          <p className="mt-6 text-lead text-ink-secondary">
            Got a different one?
          </p>
          <Link
            href="/contact"
            className={buttonClass("secondary", "md", "mt-3")}
          >
            Ask Ben or Alex <ArrowUpRight aria-hidden />
          </Link>
        </div>
        <DeskObject
          subject="answers"
          label="Turn the speech bubbles"
          className="size-[clamp(3.75rem,21vw,9.5rem)] lg:mt-7 lg:size-44"
        />
      </div>
      <div className="border-t border-line">
        {FAQS.map((faq, i) => (
          <details
            key={faq.q}
            name="questions"
            open={i === 0}
            className="group border-b border-line"
          >
            <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-lead font-semibold text-ink group-open:text-bottle hover:text-bottle [&::-webkit-details-marker]:hidden">
              {faq.q}
              <Plus
                aria-hidden
                className="size-5 shrink-0 transition-transform group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[66ch] animate-swap pb-6 text-body text-ink-secondary sm:pr-7">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </Row>
  );
}
