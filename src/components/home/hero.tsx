"use client";

import { ArrowDown, ArrowUpRight, Check, Mail } from "lucide-react";
import { TRIAL_DAYS } from "@/content/site";
import { useCategory } from "@/components/category-context";
import { CategorySelect } from "@/components/home/category-select";
import { Miniature } from "./miniatures/miniature";
import { TrialLink } from "@/components/trial-link";
import { Row } from "@/components/ui/row";
import { buttonClass } from "@/components/ui/button";
import styles from "./hero.module.css";

export function Hero() {
  const { category } = useCategory();
  return (
    <Row first labelledBy="hero-title" sheetClassName={styles.hero}>
      <div className={styles.copy}>
        <h1 id="hero-title" className="headline m-0 text-bottle">
          Book it. <br />
          Run it. <br />
          Bank it.
        </h1>
        <p>
          The Australian wedding CRM for <CategorySelect /> brings enquiries,
          quotes, run sheets and invoices together on one job.
        </p>
        <div className={styles.actions}>
          <TrialLink variant="sprout" size="lg">
            Start free trial <ArrowUpRight aria-hidden />
          </TrialLink>
          <a className={buttonClass("secondary", "lg")} href="#stage-enquiry">
            See how it works <ArrowDown aria-hidden />
          </a>
        </div>
        <span className="mt-4 block text-ui text-ink-secondary">
          {TRIAL_DAYS} days free. No credit card required.
        </span>
      </div>

      <div className={styles.planner}>
        <Miniature
          subject="planner"
          alt="A miniature garden wedding on the pages of a spiral-bound planner."
        />
        <a href="#stage-enquiry" className={`${styles.pin} ${styles.enquiry}`}>
          <span className="bg-cornflower-wash text-cornflower-ink">
            <Mail aria-hidden />
          </span>
          New enquiry
        </a>
        <a
          href={
            category.stages[3] === "Final numbers"
              ? "#stage-day"
              : "#stage-booked"
          }
          className={`${styles.pin} ${styles.booked}`}
        >
          <span className="bg-sprout-wash text-sprout-ink">
            <Check aria-hidden strokeWidth={3} />
          </span>
          {category.stages[3]}
        </a>
      </div>
    </Row>
  );
}
