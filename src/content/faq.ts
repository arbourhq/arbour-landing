/**
 * Answers for a product that is open. Every claim here is checked against the
 * help centre in the main repo (apps/web/content/help). If the product
 * changes, the article changes first and this follows.
 */
export const FAQS = [
  {
    q: "How does the trial work?",
    a: "Fourteen days, no card. Pick Solo or Studio at sign-up and that plan applies from day one, limits and all. Add a card whenever you like and billing starts when the trial ends, not before. One trial per person, ever, so make it count.",
  },
  {
    q: "Do I have to move everything over in one go?",
    a: "No. Coming from Studio Ninja, Dubsado, Pixieset or Sprout Studio, zip up the export and upload it. Contacts, jobs, dates, invoices and documents come across in one run, and you see the counts before anything is written. Coming from anywhere else, export a CSV, say whether it is sales or bookings, and map the columns to your own fields. Arbour suggests the mapping, you correct it. Or bring the season in front of you and leave the archive where it is. It all goes out again too: one ZIP of the whole organisation with the files, plus the API, webhooks and accounting sync.",
  },
  {
    q: "Will my clients have to log into something?",
    a: "No password and no account. Every job has one private link, and it opens on their phone under your logo and colours: quotes to accept, contracts to sign, invoices to pay, meetings to book, the run sheet, the questionnaire and one conversation for the job. On Studio and House the link can live on your own domain, clients.yourstudio.com.au, and Arbour handles the certificate.",
  },
  {
    q: "Is this just Studio Ninja with better fonts?",
    a: "The fonts are better. The real difference is that Studio Ninja is built for photographers and Arbour is built for the wedding, so the florist, the celebrant, the caterer, the band and the venue all run their own pipeline in it. It also does the delivery half: the calendar, the crew, the hire stock, the run sheet, the money after the deposit.",
  },
  {
    q: "Does it assume every job is a wedding?",
    a: "No. A corporate function, a commercial shoot or a staff party gets the same quote and the same portal, on its own workflow if you want it kept apart. The words are jobs and contacts, not weddings and couples, because that is what the work actually is.",
  },
  {
    q: "What does the AI actually do?",
    a: "Three things, all on request. Arby answers questions from what your role can already see and changes nothing. Brief me writes a job up on one page. Build with Arby drafts automations, which save switched off until you have checked them. One switch turns all of it off for the whole organisation.",
  },
  {
    q: "Is there a referral programme?",
    a: "Yes. Your code and link are on the Referrals tab in account settings. When a vendor you referred makes their first subscription payment, you get 10% off your base plan for 24 billed months. Rewards stack, so ten referrals make the plan free. Extra seats are always billed in full.",
  },
  {
    q: "Does House include priority feature requests?",
    a: "Yes. House includes priority feature requests. Tell us what your business needs by emailing support@usearbour.com and one of the two of us will reply.",
  },
  {
    q: "Who answers support?",
    a: "Ben or Alex. Ben has worked over 250 weddings behind a camera and still shoots, Alex writes every line of the software. Saturdays included, because that is when the job is. The help centre is public if you would rather read than ask.",
  },
] as const;
