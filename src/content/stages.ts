/**
 * The board. Five stages a job moves through, each carrying one real capture
 * of the console and the facts that stage is allowed to claim.
 *
 * Fact regions and each stage's phone close-up are measured off the poster
 * frames in public/product/demos/; re-measure them when a recording is
 * refreshed, because the poster is the frame they point at.
 *
 * The stage demos are Playwright recordings of the local seeded console.
 * Their posters, capture routes and provenance live in public/product/demos/.
 * Supporting facts are checked against the corresponding help articles.
 */

export type Capture = {
  src: string;
  alt: string;
  width: number;
  height: number;
} & (
  | { recording?: never; label?: never }
  | {
      /** Animated WebP, loaded only while visible and motion is allowed. */
      recording: string;
      label: string;
    }
);

/** A box on a capture's poster frame, in percent of its width and height. */
export type Region = { x: number; y: number; w: number; h: number };

export type StageFact = {
  label: string;
  body: string;
  /**
   * Where the poster frame shows the claim, when it does. Hovering or
   * focusing the claim holds the poster and rings these boxes. A claim the
   * screen cannot show has none, rather than a box pointing at something
   * nearby.
   */
  regions?: Region[];
};

export type Stage = {
  id: "enquiry" | "quote" | "booked" | "day" | "paid";
  index: string;
  /** Rail label, full and short. */
  name: string;
  short: string;
  title: string;
  capture: Capture;
  /** The close-up a phone shows, in percent of the frame. */
  focus: Region;
  facts: StageFact[];
};

export const STAGES: Stage[] = [
  {
    id: "enquiry",
    index: "01",
    name: "Enquiry in",
    short: "Enquiry",
    title: "Every “are you free?” lands on the board.",
    capture: {
      src: "/product/demos/enquiries-board-poster.webp",
      recording: "/product/demos/enquiries-board.webp",
      label: "enquiries",
      alt: "The enquiries board switching between board and list views, with each enquiry’s contact, event date and package kept together.",
      width: 2880,
      height: 1800,
    },
    focus: { x: 3, y: 36, w: 34, h: 42 },
    facts: [
      {
        label: "A form on your site",
        body: "Hosted or embedded, one public link that never changes. A submission is a card on the board with every answer on it.",
        regions: [{ x: 4, y: 44.6, w: 18.1, h: 33 }],
      },
      {
        label: "Your inbox, filed on the job",
        body: "Connect Gmail or Microsoft 365. Mail with a contact files itself on their job, and a reply from Arbour goes out from your address. Anything it cannot place waits in Needs linking.",
      },
      {
        label: "Stages are yours",
        body: "Rename, reorder, add and remove them. Saved views, filters, assignees, and a custom field for anything we did not think of.",
        regions: [
          { x: 3, y: 40, w: 62.4, h: 4.6 },
          { x: 8.9, y: 33.6, w: 22.6, h: 3.8 },
        ],
      },
      {
        label: "One workflow per service line",
        body: "Weddings on one board, corporate work on another, and the two never mix. Up to five workflows, each with its own stages, fields, forms and automations.",
        regions: [{ x: 14.7, y: 13.2, w: 6.9, h: 3.1 }],
      },
      {
        label: "The first call, booked by them",
        body: "Offer a video call or a venue walkthrough. The client picks a time in their portal from the free hours of whoever takes it, and gets a reminder the day before.",
      },
      {
        label: "Coming from somewhere else",
        body: "Studio Ninja, Dubsado, Pixieset or Sprout Studio: zip up the export and the history comes across in one run. Anything else, upload the CSV and map the columns yourself.",
      },
    ],
  },
  {
    id: "quote",
    index: "02",
    name: "Quote out",
    short: "Quote",
    title: "Quote, contract, deposit. One chain.",
    capture: {
      src: "/product/demos/quote-poster.webp",
      recording: "/product/demos/quote.webp",
      label: "quote",
      alt: "A quote being edited: two lines, Photo and film and Extra reception hour, a $7,000 total including GST, then a payment plan with a 30% deposit on acceptance and the balance due before the event.",
      width: 2880,
      height: 1800,
    },
    focus: { x: 50, y: 15, w: 34, h: 42 },
    facts: [
      {
        label: "Fixed or flexible",
        body: "Send it take-it-or-leave-it, or let the client tick the optional lines. Packages copy in with their price and their description.",
        regions: [
          { x: 58.6, y: 17.6, w: 10.3, h: 4.6 },
          { x: 15.9, y: 27.8, w: 39.4, h: 6.8 },
        ],
      },
      {
        label: "The contract rides on the quote",
        body: "Accepting freezes the wording and sends it for signature in the portal. The client confirms a code from their email, types or draws their name, and gets the signed PDF. Countersign if you want to.",
      },
      {
        label: "Deposit on acceptance",
        body: "Instalments come off a payment plan: a percentage or a set amount on acceptance, the rest so many days before the event, or after it. Card through Stripe, bank transfer or cash.",
        regions: [{ x: 15.9, y: 58.6, w: 67.8, h: 15 }],
      },
      {
        label: "Revisions, not resends",
        body: "Edit a sent quote and it becomes a revision. The client keeps seeing the published one until you send the new one.",
        regions: [
          { x: 15.9, y: 7, w: 38.4, h: 7.2 },
          { x: 72.5, y: 87.6, w: 11.3, h: 4.8 },
        ],
      },
      {
        label: "Follow-ups that know when to stop",
        body: "Chase a quote with a run of emails. The moment the client replies, that job's run stops, so nobody gets a nudge after they have said yes.",
      },
      {
        label: "Brief me before you ring back",
        body: "Arby reads the job and writes it up on one page: what was agreed, what was said lately and what is still undecided, with links to where it came from.",
      },
    ],
  },
  {
    id: "booked",
    index: "03",
    name: "Booked",
    short: "Booked",
    title: "Accepted. Same record, now a booking.",
    capture: {
      src: "/product/demos/booking-poster.webp",
      recording: "/product/demos/booking.webp",
      label: "booking",
      alt: "A booking for Ella & Jack on Saturday 3 October 2026: the stage strip across the header, $3,150 outstanding and overdue of $4,500, and the contacts and client portal cards below.",
      width: 2880,
      height: 1800,
    },
    focus: { x: 62, y: 16, w: 36, h: 27 },
    facts: [
      {
        label: "One private link per job",
        body: "Quotes, contracts, invoices, questionnaires, meetings, the run sheet and one conversation, with the next step always on top. Your logo and colours, your own domain if you have one. No account, no password.",
        regions: [
          { x: 50.9, y: 60, w: 46.1, h: 26.9 },
          { x: 62.7, y: 20, w: 10.6, h: 4.4 },
        ],
      },
      {
        label: "The money, on the header",
        body: "Paid instalments ticked off, the next one dated, the outstanding figure in large type. Overdue turns red here, on the overview and in the portal.",
        regions: [{ x: 74.4, y: 26.7, w: 22.6, h: 13 }],
      },
      {
        label: "Questionnaires",
        body: "The questions you need answered before the day, with file uploads and revisions. Answers land on the job, not in a PDF.",
      },
      {
        label: "Custom fields",
        body: "Guest count, dietaries, shot list, load-in window. Yours to define, shown on the card, the board and the form.",
      },
      {
        label: "Tasks for the team",
        body: "To-dos on the booking, or on nothing at all, with due dates and tasks that wait on others. A workflow's checklist can land on every new booking. Clients never see them.",
      },
      {
        label: "Clients and vendors, sorted",
        body: "Contacts are typed as clients or vendors, each on their own tab. The florist you always recommend sits beside the people who booked you, not in the same pile.",
      },
    ],
  },
  {
    id: "day",
    index: "04",
    name: "The day",
    short: "The day",
    title: "The book, the run sheet, and who is where.",
    capture: {
      src: "/product/demos/calendar-poster.webp",
      recording: "/product/demos/calendar.webp",
      label: "calendar",
      alt: "The October 2026 calendar opening Ella & Jack’s booking details, then switching between month and year views.",
      width: 2880,
      height: 1800,
    },
    focus: { x: 62, y: 36, w: 34, h: 42 },
    facts: [
      {
        label: "One calendar, every job",
        body: "Enquiries, bookings, appointments and unavailable time in one grid, by year, month, week or day. Subscribe from your phone. The map puts the same jobs on pins, so the long drives show up early.",
        regions: [
          { x: 3.1, y: 31.6, w: 6.4, h: 3.8 },
          { x: 74.2, y: 23.9, w: 22.8, h: 4.9 },
          { x: 79, y: 12.2, w: 6.4, h: 4 },
        ],
      },
      {
        label: "Run sheets the client can edit",
        body: "Timings on the booking's Day-of tab, shared into the portal. You decide whether they can view, add, edit or delete entries.",
      },
      {
        label: "Crew on the job",
        body: "Assign members to a booking. Everyone sees the work that is theirs; roles decide who sees the money.",
        regions: [{ x: 11.1, y: 31.4, w: 17.3, h: 3.9 }],
      },
      {
        label: "Reminders that count the days",
        body: "Automations run on a date around the event: the final-numbers questionnaire fourteen days out, the run sheet five days out.",
      },
      {
        label: "Hire stock, reserved",
        body: "Count what you own, reserve it on the booking, and mark it out and back. Reserve the same piece twice and Arbour warns you. Gear signed out to crew stays on record.",
      },
      {
        label: "A wiki for the venue notes",
        body: "Load-in, curfews, parking, the noise limit. A tab per venue, searchable from anywhere, and a page you publish shows in every client's portal.",
      },
    ],
  },
  {
    id: "paid",
    index: "05",
    name: "Paid",
    short: "Paid",
    title: "The whole job, banked.",
    capture: {
      src: "/product/demos/payments-poster.webp",
      recording: "/product/demos/payments.webp",
      label: "payments",
      alt: "The payments overview: outstanding, overdue, collected and average days to pay across the top, a money-in chart, and the ageing bar underneath.",
      width: 2880,
      height: 1800,
    },
    focus: { x: 3, y: 30, w: 34, h: 42 },
    facts: [
      {
        label: "Tax invoices with your numbering",
        body: "Your ABN, your sequence, prices with or without GST. Instalments follow the payment plan the quote was sent with.",
      },
      {
        label: "Reminders that do the chasing",
        body: "Three days before an instalment is due, on the day and a week after, at 9am. They follow whichever instalment is payable and stop when it is paid. Pause one if you would rather ring.",
      },
      {
        label: "Xero or QuickBooks, one way",
        body: "Issued invoices, payments and refunds push across. Nothing your bookkeeper changes over there comes back to touch what the client sees.",
      },
      {
        label: "Reports, not a spreadsheet",
        body: "Enquiries, conversion, time to convert, booked revenue, outstanding, overdue, ageing. Export CSV from any card.",
        regions: [
          { x: 3.1, y: 33.6, w: 93.2, h: 11.1 },
          { x: 89.8, y: 48.2, w: 7.1, h: 4 },
        ],
      },
      {
        label: "Stripe under the hood",
        body: "Card payments through Stripe Connect, into your own account. Receipts go out on their own, and a refund you make in Stripe shows on the invoice.",
      },
      {
        label: "Flodesk, with consent",
        body: "Contacts who ticked the box on your form sync to Flodesk. Unsubscribes come back every hour, and an automation can add a client to a segment once the job is done.",
      },
    ],
  },
];

/** The automations screen, for the quiet section. */
export const AUTOMATION_CAPTURE: Capture = {
  src: "/product/automation.webp",
  alt: "An automation rule, When a quote is sent, move the enquiry, switched on: when a quote was sent to a customer, runs every time, then move to Enquiries: Quote sent.",
  width: 2880,
  height: 1800,
};

/** The Arby sheet, opened from the console's top bar. Portrait. */
export const ARBY_CAPTURE: Capture = {
  src: "/product/arby.webp",
  alt: "The Arby sheet in the console: Ask about anything on the books, Arby reads what you can already see and changes nothing, with four starter questions, a composer and a model picker.",
  width: 896,
  height: 1800,
};

export const OVERVIEW_CAPTURE: Capture = {
  src: "/product/overview.webp",
  alt: "The console overview: setup progress, Start something and Jump to on the left, Needs you in the middle with enquiries, overdue invoices and overdue tasks, and the upcoming dates on the right.",
  width: 2880,
  height: 1800,
};
