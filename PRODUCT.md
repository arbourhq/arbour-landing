# Product

<!-- impeccable:product-schema 1 -->

Durable product truth for the Arbour marketing site (`usearbour.com`). Visual
system, type, colour, wordmark and voice are canonical in
[docs/brand.md](docs/brand.md) and are binding; this file does not repeat them. Product truth for the
software itself lives in the main app repo (`arbourhq/arbour`, at
`docs/PRODUCT.md`); this file records only what the site is, who it is for and
what it may claim. Read both before designing anything a visitor sees.

## Platform

web

## Users

Wedding vendors deciding whether to start a 14-day trial. Two situations,
weighted equally:

- **Solo owner-operator.** A photographer, videographer, celebrant or florist
  who does sales, delivery and admin alone. Often arrives on a phone from the
  Instagram profile link (`/bio`), between jobs, and gives the page seconds.
- **Small studio owner with a team.** Two to eight staff, evaluating on a
  laptop, comparing against the CRM they already pay for.

Both are experienced operators. Copy assumes someone who has run a hundred
wedding days and used a CRM for two years. No hand-holding.

Vendor categories the site speaks to (registry in `src/content/categories.ts`,
eleven of them): photographers, videographers, florists, celebrants, venues,
caterers, bands and DJs, hair and makeup, stylists, cake, planners. The main
app's registry carries more; the site's eleven are the confirmed marketing set.

Secondary audiences:

- **House prospects.** Venues, groups and studios who have outgrown other
  software. Not self-serve; they reach the founders through `/contact` or
  `support@usearbour.com`.
- **Press and partners** through `/contact`.
- **The two founders** (Ben and Alex), who edit every word of copy themselves.

## Product Purpose

The site sells a product that is open. It exists to explain what Arbour is,
why it is different from the CRM a vendor already has, show the real console
doing the job, and send the vendor to `app.usearbour.com/sign-up`, where the
14-day trial starts without a card.

Success is a started trial. Secondary success is a House enquiry from a venue
or group. There is no drip sequence, no webinar and no demo call: the product
is the demo.

## Positioning

The same four claims the product makes. All four are load-bearing, and each
one on the home page sits beside a real capture of the screen that earns it.

1. **One record, enquiry to invoice.** Sales CRM and delivery on the same job
   record. The competitors do the sales half only.
2. **Wedding-only, every vendor.** Built for the whole wedding industry, not
   photographers first with everyone else bolted on. The brand lives in the
   wedding niche; the software never assumes a booking is a wedding, and the
   site shows non-wedding work (a venue gala, a staff party) on purpose.
3. **Australian-first.** AUD, GST-inclusive pricing, Xero and QuickBooks,
   Australian English, support answered by one of the two founders, on a
   Saturday if that is when the job is.
4. **No lock-in, priority feature requests.** Studio Ninja import in; API keys,
   webhooks, accounting sync and CSV out. House customers get priority
   feature requests.

Named competitors: Studio Ninja, HoneyBook, Iris Works, Táve.

## Operating Context

- **Open since September 2026.** The console at `app.usearbour.com` takes
  sign-ups with a 14-day trial, no card, one trial per person. The site still
  has no customers it can name and no usage numbers, so it claims what the
  product does (with real captures) and never traction (who uses it, how much
  runs through it).
- **Routes.** `/` (a miniature venue on a planner, an inline trade selector,
  five illustrated links to real product recordings, the quiet section with
  automations and Arby, every vendor, pricing, FAQ, final call, and a
  fixed Arby Help button), `/about`,
  `/contact`, `/wedding-crm-australia` (Australian buying questions, real screens,
  current plans and migration details), `/bio` (phone-only link stack for Instagram, no nav or footer),
  `/privacy`, `/terms`.
- **Call to action.** Every CTA is `src/components/trial-link.tsx`, a plain
  link to the console's sign-up. There is no form of our own, no dialog and
  no waitlist; the product owns sign-up. The nav also carries Log in.
- **Contact flow.** `/contact` posts a topic and message to `/api/contact`,
  delivered to the one shared inbox (`support@usearbour.com`). Both founders
  read it. There is no second address to keep alive.
- **Product hosts.** The software runs at `app.usearbour.com`,
  `portal.usearbour.com` and `api.usearbour.com`, in a separate repo
  (`arbourhq/arbour`). The site links to sign-up, sign-in and the public help
  centre at `app.usearbour.com/help`, all in `src/content/site.ts`.
- **Copy lives in `src/content/`**, not in components: site facts, nav,
  categories, the five stages, pricing, FAQ, about, bio, contact. Each file's
  header comment states what it may and may not claim.
- **Category picker.** The inline trade selector in the introduction and the
  vendor buttons share one selection. It sets the booking label, trade
  miniature, automation example and sample pipeline in the vendor section. The
  five recordings show the same seeded jobs for every trade.
- **Product captures.** `public/product/*.webp` are help-centre screenshots
  of the seeded console from the main repo (`apps/web/public/help`), copied
  by hand. They are real screens with seed data (Acme Weddings, Ella & Jack)
  and every frame's caption says so. Refresh them from the main repo when the
  screens change; the stage copy in `src/content/stages.ts` is checked
  against the matching help article.
- **Founders' language.** Jobs, not weddings. Contacts, not couples. Trade
  language where it is genuine: the book, the run sheet, load-in, the rain
  call, covers, load out.

## Capabilities and Constraints

Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 with the
brand tokens declared in `src/app/globals.css`, bun, oxlint and oxfmt. Fonts
are self-hosted through `next/font`. No CMS, no cookie banner. Analytics is
Vercel Analytics plus the Meta Pixel (`src/components/meta-pixel.tsx`, off
unless `NEXT_PUBLIC_META_PIXEL_ID` is set), its twin the Reddit Pixel
(`src/components/reddit-pixel.tsx`, off unless `NEXT_PUBLIC_REDDIT_PIXEL_ID`
is set), a first-touch `arbour_attribution` cookie the console reads at
sign-up, and an `arbour_ref` cookie (newest wins) that carries a vendor's
`?ref=<code>` referral link from any page to the console's onboarding
(`src/lib/referral.ts`). Both pixel ids are production env vars on the Vercel project. Env in
`.env.example`.

Confirmed site facts:

- **Pricing mirrors the plan catalogue** in the main repo
  (`packages/core/src/plans.ts`): Solo $89, Studio $129 AUD a month, GST
  inclusive, yearly at twelve months for the price of ten, extra Studio seats $19, House by
  arrangement. Trial is 14 days, no card, one per person. Solo and Studio
  route to sign-up; House routes to `/contact`.
- **The site wears the product register.** Decided 26 October 2026: the
  separate marketing look (Acid, Cream floods, square corners) is retired,
  and the site uses the console's own grounds, greens and 6px corner
  ceiling. A capture is still labelled as a real screen with seed data.
- **Australian English throughout.** `lang="en-AU"`, `en_AU` Open Graph
  locale.
- **Never em dashes in shipped copy.**
Undecided or deliberately absent:

- Facebook exists as an empty tile on `/bio` until the page is created.
- Native apps, multi-currency and a directory. The site does not promise them.
- Testimonials and customer logos. None exist yet; the day they do, they go
  on with a name.

## Brand Commitments

[docs/brand.md](docs/brand.md) is fully binding: the wordmark, colour system, type
stack, visual language, motion, voice and the product patterns in section 7.
Do not restate or reinterpret it here; change it there first.

The commitments future site work must never loosen:

- **Wordmark is fixed.** The open A with no crossbar and a flat apex, then
  RBOUR in Bricolage Grotesque 800. Rendered by `src/components/wordmark.tsx`;
  raster versions at `public/arbour-wordmark-acid.png` and
  `public/arbour-wordmark-bottle.png`, icon at `public/arbour-icon-bottle.svg`.
  Never as live text, never on a photograph.
- **One register, site and product.** The site looks like the software it
  sells: Sprout is the one lit action, Bottle is the structure, white and
  panel are the grounds. Acid and Cream do not appear on this site.
- **Voice.** Upbeat, dry, human, Australian. Weddings are parties, not
  projects. Wit lives in body copy; headings stay plain. No pitch-deck
  vocabulary, no stacked exclamation marks, no fake urgency.
- **Honesty over proof.** The proof is the product: real captures, labelled
  as real screens with seed data. The copy never invents customers, usage or
  quotes to stand beside them.
- **Founder bios are canon.** Everything in `src/content/about.ts` was
  confirmed by Ben or Alex. Do not add biography, employers or company names
  that are not already there.

## Evidence on Hand

Present:

- Founder photos on Bottle at `public/ben.png` and `public/alex.png`, and
  handwritten signatures at `public/ben-signature.png` and
  `public/alex-signature.png` (hosted here for the founders' email
  signatures; the site code does not reference them).
- Brand artwork: wordmark and icon PNG/SVG in `public/`, `src/app/icon.svg`,
  `src/app/apple-icon.png`, `public/arbour-squares.png`.
- The home page uses the product's ArbyMark in a fixed Help button and the
  chat header. `public/arby.webp` comes directly from
  `packages/ui/src/components/arby/avatar.webp` on the product repo's remote
  `main` branch. The About page uses the kit's waving pose in
  `src/components/arby/poses/`.
- Real console captures in `public/product/` (24 screens, WebP, captured 4
  to 7 September 2026 from the seeded console, plus the Arby sheet copied
  from the help centre on 26 October 2026). Provenance is recorded in each
  file's `.json` sidecar and in the header of `src/content/stages.ts`.
- Real facts about the founders in `src/content/about.ts`: Ben's decade of
  weddings and Love Poets, Alex's seven years writing software, the
  Apr 2025 / Jun 2026 / Aug 2026 timeline, zero investors.
- The public help centre at `app.usearbour.com/help`, one article per
  screen, which the site's product copy is checked against.

Absent. Do not fabricate:

- No customers, testimonials, logos, case studies, press or quotes.
- No usage numbers, revenue, deposit totals, wedding counts run on Arbour, or
  trial counts.

## Product Principles

1. **Show the product, never invent traction.** Say what it does, beside the
   real screen that does it. The day there is real usage, it goes on the site
   with a number; until then the absence is the honesty.
2. **Never assume a wedding.** Every example, screen and label must read
   correctly for a corporate function or a commercial shoot, and the site
   shows at least one on purpose.
3. **Assume a two-year user.** The reader has used a CRM. Explain the
   difference, not the category.
4. **One ask.** Every path ends at sign-up or the contact inbox. No second
   sales CTA, no lead magnet, no demo call. Arby Help answers product questions
   on request and points to the help centre or the founders when needed.
5. **Two people, and say so.** Support, copy and code are Ben and Alex. The
   site never implies a team, a sales function or a support desk.

## Accessibility & Inclusion

- The home page respects `prefers-reduced-motion`. It stops automatic
  movement in the 3D scenes and the count tallies. Visitors can still turn
  objects, select stages and compare the two desk states by hand.
- Text on white and panel grounds is Ink and its secondary steps, which all
  clear 4.5:1; text on Bottle is On dark or Sprout. Hairlines are Ink at low
  opacity, never grey, so contrast holds.
- `/bio` is built for one thumb and a bad signal: no nav, no footer, large
  targets, no horizontal scroll.
- The stage rail is a list of real anchors with `aria-current`, so keyboard
  and screen-reader users get the same five stops.
