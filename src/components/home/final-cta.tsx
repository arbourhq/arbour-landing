import { ArrowUpRight } from "lucide-react";
import { TrialLink } from "@/components/trial-link";
import { Row } from "@/components/ui/row";
import { Miniature } from "./miniatures/miniature";
import { TRIAL_DAYS } from "@/content/site";

export function FinalCta() {
  return (
    <Row
      band="bottle"
      labelledBy="close-title"
      sheetClassName="grid items-center gap-6 px-5 pt-14 pb-6 sm:grid-cols-[1.4fr_1fr] sm:px-8 sm:py-16 lg:px-12"
    >
      <div>
        <h2
          id="close-title"
          className="headline max-w-[14ch] text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[.94] text-on-dark"
        >
          Have the Saturday. We'll take the rest.
        </h2>
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
          <TrialLink variant="sprout" size="lg">
            Start free trial <ArrowUpRight aria-hidden />
          </TrialLink>
          <span className="text-ui text-on-dark/90">
            {TRIAL_DAYS} days free. No credit card required.
          </span>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[28rem] max-sm:max-w-[19rem]">
        <Miniature
          subject="invitation"
          alt="An open invitation with a spray of lilac and white flowers."
        />
      </div>
    </Row>
  );
}
