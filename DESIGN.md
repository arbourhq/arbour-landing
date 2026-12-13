---
name: Arbour marketing site
description: The site for the wedding industry CRM, drawn in the console's own register as one ruled sheet.
colors:
  bottle: "#0b4030"
  bottle-ink: "#052117"
  bottle-wash: "#e9f1eb"
  sprout: "#9fe870"
  sprout-ink: "#2a5a1d"
  sprout-wash: "#eafadd"
  cornflower: "#4e6df5"
  cornflower-ink: "#2438a8"
  cornflower-wash: "#e7ebfe"
  lilac: "#b9a7ff"
  coral: "#ff4438"
  coral-ink: "#9e1d14"
  coral-wash: "#ffe5e2"
  ochre-ink: "#7a5510"
  ochre-wash: "#fbf1d6"
  page: "#ffffff"
  panel: "#f5f6f2"
  panel-hover: "#edeee9"
  line: "#efefec"
  track: "#ddded8"
  ink: "#17211b"
  ink-secondary: "#57574f"
  ink-muted: "#61615a"
  ink-faint: "#6a6a62"
  on-dark: "#f4f4f0"
  border-default: "rgba(23, 33, 27, 0.1)"
  border-input: "rgba(23, 33, 27, 0.12)"
  border-input-hover: "rgba(23, 33, 27, 0.28)"
  mark: "rgba(23, 33, 27, 0.5)"
  focus: "rgba(11, 64, 48, 0.55)"
typography:
  statement:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 0.25rem + 8.6vw, 8rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "normal"
  hero:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 0.9rem + 5.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "normal"
  readout:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 1.5rem + 4.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "normal"
  close:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1rem + 5.4vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "normal"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 2.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "normal"
  stage:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.1rem + 2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "normal"
  page-title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 0.95
  section:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.05
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.05
  lead:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  article-body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  article-intro:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.65
  ui:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
  mono-eyebrow:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
  mono-label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.5625rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
rounded:
  tiny: "2px"
  small: "4px"
  base: "6px"
  dot: "9999px"
spacing:
  gutter-phone: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "48px"
  row-top-phone: "64px"
  row-top: "96px"
  row-foot-phone: "40px"
  row-foot: "48px"
  cell: "40px"
  sheet-max: "1280px"
  nav-gap: "12px"
  nav-height: "56px"
components:
  button-sprout:
    backgroundColor: "{colors.sprout}"
    textColor: "{colors.bottle}"
    typography: "{typography.body}"
    rounded: "{rounded.base}"
    height: "48px"
    padding: "0 22px"
  button-primary:
    backgroundColor: "{colors.bottle}"
    textColor: "{colors.on-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 16px"
  button-secondary-hover:
    backgroundColor: "{colors.panel}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bottle}"
    rounded: "{rounded.base}"
    height: "36px"
    padding: "0 14px"
  button-ghost-hover:
    backgroundColor: "{colors.panel}"
  button-on-dark:
    backgroundColor: "rgba(244, 244, 240, 0.1)"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 16px"
  input-field:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.base}"
    height: "44px"
    padding: "0 14px"
  nav-bar:
    backgroundColor: "{colors.page}"
    rounded: "{rounded.base}"
    height: "{spacing.nav-height}"
  nav-link-current:
    backgroundColor: "{colors.bottle}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.small}"
    height: "36px"
  stage-index:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bottle}"
  stage-index-current:
    backgroundColor: "{colors.page}"
    textColor: "{colors.bottle}"
  badge-enterprise:
    backgroundColor: "{colors.cornflower-wash}"
    textColor: "{colors.cornflower-ink}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
  claim-pointing:
    backgroundColor: "{colors.sprout-wash}"
    textColor: "{colors.bottle}"
    rounded: "{rounded.small}"
    padding: "0 12px"
  capture-cell:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.base}"
  billing-selected:
    backgroundColor: "{colors.bottle}"
    textColor: "{colors.on-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.small}"
    padding: "8px 24px"
---

# Design System: Arbour marketing site

## Overview

**Creative North Star: "The Ruled Sheet"**

The site is one printed run sheet, nav to footer, set in the console's own register. Every section is a full-bleed row whose top rule crosses the window; inside it the sheet is a single column whose two side rules run unbroken from the top of the window to the foot of the page, with a small ink registration cross wherever a row rule meets a column rule. Cells butt against each other inside that column and draw their own hairlines, so a claim always sits in a cell beside the real console screen that proves it.

The site uses the console kit's tokens (`arbour/packages/ui/src/styles/globals.css`). White page, grey-green Panel cells, near-black Ink, Bottle for structure and one lit Sprout action per view. Corners are 6px, buttons carry a letterpress bottom edge, and only floating chrome casts a shadow. The home page pairs miniature wedding objects with real console recordings.

The world refuses the feature-card grid and the retired marketing look (Acid, Cream floods, square corners, the Acid stage rail). Colour arrives in whole rows or cells, never as tinted cards on white.

**Key Characteristics:**
- One continuous ruled column, 1280px maximum, with registration marks at every crossing.
- White by default, Panel for sunken cells and Bottle for the home overview and the close.
- Bricolage 800 hard left at fluid sizes, with optical size doing the tightening.
- Martian Mono as a small uppercase label voice: captions, field labels, indices, block heads.
- Real screens as proof, with claims that point at measured regions of them.
- 6px corners, letterpress depth on content, blur only on floating chrome.

## Colors

A neutral console palette with one structural green, one lit green, and status colours that never decorate.

### Primary
- **Bottle** (`{colors.bottle}`) marks the default solid button, current nav link, active stage underline, selected trade and billing interval.
- **Bottle Ink** (`{colors.bottle-ink}`): hover on Bottle text links.
- **Bottle Wash** (`{colors.bottle-wash}`): the ground for Arby placements that need one.

### Secondary
- **Sprout** (`{colors.sprout}`) marks the trial, reading progress, the selected trade's tick, the completed pipeline stage, the playing caption leaf and measured regions on a capture.
- **Sprout Ink** (`{colors.sprout-ink}`): check marks in plan feature lists and text on Sprout Wash.
- **Sprout Wash** (`{colors.sprout-wash}`) sits behind the active crosshair control, success badges and selected text.

### Tertiary
- **Cornflower** (`{colors.cornflower}`), **Cornflower Ink** and **Wash** mark the House plan, information badges and the enquiry pin.
- **Lilac** (`{colors.lilac}`) marks tentative states in the product and appears in the miniature flowers.
- **Coral** (`{colors.coral}`), **Coral Ink**, **Coral Wash**: danger only. Form errors and overdue badges.
- **Ochre Ink** and **Ochre Wash** (`{colors.ochre-wash}`): warning badges only.

### Neutral
- **Page** (`{colors.page}`): the ground everywhere, and the raised plan cells inside the Panel band.
- **Panel** (`{colors.panel}`) sits behind the stage index, overview examples, vendor pipeline and pricing. Secondary and ghost controls use it on hover. **Panel Hover** (`{colors.panel-hover}`) marks hover on Panel and the pipeline tracks.
- **Line** (`{colors.line}`): the opaque hairline. Every rule, divider and the sheet's column rules.
- **Track** (`{colors.track}`): idle leaves and dots.
- **Ink** (`{colors.ink}`), **Ink Secondary** (`{colors.ink-secondary}`), **Ink Muted** (`{colors.ink-muted}`) and **Ink Faint** (`{colors.ink-faint}`) cover text, descriptions, mono labels and placeholders respectively.
- **On Dark** (`{colors.on-dark}`): text on Bottle, at full strength for headlines and 60 to 75% for body and labels.
- **Borders** (`{colors.border-default}`, `{colors.border-input}`, `{colors.border-input-hover}`): translucent Ink, never a grey hex. Default frames captures and panels; input frames fields and secondary buttons.
- **Mark** (`{colors.mark}`): the registration crosses on white rows.
- **Focus** (`{colors.focus}`): the focus outline. Bottle at 55%, where the kit uses 30%, because the lighter ring falls under 3:1 on white.

### Named Rules
**The One Lit Action Rule.** Sprout marks the single thing to do next in any view: the trial button. Every other button is Bottle, secondary or ghost. Two Sprout buttons in one view means there is no headline action.

**The Status Is Not Decoration Rule.** Coral and Ochre speak only for danger and warning.

**The Bottle Close Rule.** Bottle spans the final call to action and footer. The home page also uses a Bottle band for "Nothing needs you." Inside a Bottle band the rules turn On Dark at 14%, the marks On Dark at 60%, and the focus ring Sprout at 70%.

**The One Panel Band Rule.** Pricing is the one full Panel band on the home page. Elsewhere Panel lives in cells, not rows.

**The No Acid, No Cream Rule.** Acid and Cream are print and social colours. Neither appears on a screen; Acid survives only as the A on the app icon.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui), loaded with its `opsz` axis.
**Body Font:** Instrument Sans (with ui-sans-serif, system-ui).
**Label/Mono Font:** Martian Mono (with ui-monospace).

**Character:** A heavy, slightly quirky grotesque that the optical size axis tightens at display sizes, over a plain, even sans for reading, with a wide mono doing the small print of a run sheet.

### Hierarchy
- **Statement** (800, `{typography.statement}`, 0.85): one per page, sized to hold one line from a laptop up.
- **Hero** (800, `{typography.hero}`, 0.92) sets page titles. The home headline uses Bottle, up to 96px at 0.9 line height, with 0.96 on phones.
- **Readout** (800, `{typography.readout}`, 0.85) uses tabular figures. Home plan prices use 48 to 64px at 0.92.
- **Close** (800, `{typography.close}`, 0.9) sets the final headline on Bottle. Home uses 0.94 line height.
- **Headline** (800, `{typography.headline}`, 0.95): section heads, held to 16 to 18ch.
- **Stage** (800, `{typography.stage}`, 0.95) sets the Bottle title beside each recording.
- **Page title / Section / Title** (800, 32px, 24px, 20px): plan names, legal headings and footer lines, panel and card titles.
- **Lead** (400, 17px, 1.5) sits under a headline at 44 to 52ch. The home introduction scales from 17 to 20px.
- **Body** (400, 15px, 1.5): all reading text and claim bodies, held to 40 to 68ch. Claim labels are body at 600.
- **UI** (600, 14px, 1.4): buttons, nav links, chips, fields.
- **Mono eyebrow** (11px, +0.14em, uppercase) marks legal section indices and console block headings such as "Needs you".
- **Mono label** (9px, +0.16em, uppercase): captions under captures, field labels, meta under prices and buttons, plan limits.
- **Article body / Intro** (400, `{typography.article-body}` / `{typography.article-intro}`): long-form reading, capped at 70ch. Body uses Ink secondary; the opening paragraphs use Ink. Paragraph gaps are 20px.

### Named Rules
**The Eight Hundred Rule.** Bricolage is set at 800 and nothing else, with no added letter spacing and balanced wrapping. The `opsz` axis does the tightening.

**The Label Voice Rule.** Mono is always uppercase and always small. It captions, labels fields, indexes and heads the console's blocks. It never sits above a heading as a kicker and never carries a sentence of body copy.

**The Numbers Are Display Rule.** Set prices and pipeline counts in Bricolage 800. Stage indices use small mono labels.

## Layout

The page is a stack of full-bleed rows. Each row's top rule spans the window. The sheet inside is `min(100% - 1.5rem, 80rem)` on a phone, `- 3rem` from 640px and `- 5rem` from 1024px, with its own left and right rules. The floating nav matches the sheet's width. The first row drops its top rule and its marks and starts under the nav.

Inside a row, a heading block sits on a 12-column grid (headline across 7, supporting copy across 5, aligned to the foot), then a cell rule, then butted cells. Cells draw their own top or left hairline so any cell can carry its own ground: stacked on a phone, two by two from 640px, three or four across from 1024px.

Gutters step through 20, 32 and 48px. A standard row head opens 64px from the rule on a phone and 96px from 640px, and closes 40 or 48px above the cell rule. Cells pad 32 to 40px vertically. Headlines sit hard left.

On the home page the three-line headline, introduction and actions take the left 43% of the hero. The planner fills the right. At 930px and below the headline takes two lines and the planner sits below the actions. On phones the trial and demo links share the row equally.

The stage index spans the sheet below the planner. At 1024px and above the recording stays in view on the left as the reader opens details on the right. Below 1024px the title, recording and details stack in that order. The overview, vendor examples, plans and FAQ also stack below 1024px.

Rows develop as they scroll in: content is fully visible by default, and where scroll timelines exist and motion is allowed, a row rises 14px from 18% opacity over a stretch of its cover range, with cells staggered by `--develop-at`, and the row's top rule draws in from the left. A row that sits at the fold on load keeps its rule still.

Article reading keeps the sheet and its rules, with a contents rail beside a single prose column. Below 1024px the contents become a native, initially collapsed details control above the text. The desktop rail is 15rem, increasing to 18rem from 1280px, and sticks below the floating nav. Sections open after 48px on phones and 56px from 640px. A short takeaway block precedes the intro; captioned figures follow the sections they explain, with 40px vertical margins. These are Read-mode patterns; the Articles composition is recorded in its surface brief.

## Elevation & Depth

Solid buttons have an inset bottom edge. Fields and sunken controls use an inset hairline. Only floating chrome may cast a blurred shadow, including the nav, planner pins, menus and Arby Help.

### Shadow Vocabulary
- **Letterpress button** (`box-shadow: inset 0 -4px 0 rgba(11, 64, 48, 0.4)`): Bottle and Sprout buttons, and the selected category chip.
- **Inset panel** (`box-shadow: inset 0 0 0 1px rgba(23, 33, 27, 0.1)`) frames the vendor example and billing control.
- **Thumb** (`box-shadow: 0 1px 2px rgba(23, 33, 27, 0.28)`): the chosen segment of a segmented control.
- **Lifted** (`box-shadow: 0 10px 28px rgba(23, 33, 27, 0.13), 0 2px 5px rgba(23, 33, 27, 0.07)`): floating chrome only.

### Named Rules
**The Lift Is For Chrome Rule.** A blurred shadow means the object floats over the page. Content cells, captures and plan cells never cast one; they sit in the sheet.

**The Lift On Hover Rule.** Solid buttons rise 3px on the overshoot curve, with a 6px hover bridge under them so the cursor never drops off mid-lift, and settle back on press.

## Shapes

Use 6px corners for buttons, fields, captures, the nav bar, planner pins, menus and panels. Small controls use 4px and leaves use 2px. Every larger Tailwind radius maps back to 6px. Status dots and planner pin endpoints are circles. The ruled sheet and stage index have square corners. The registration mark is a 13px hairline cross.

## Components

### Buttons
Pressed letterpress, lifting on the overshoot.
- **Shape:** 6px corners.
- **Sprout (the trial):** Sprout ground, Bottle text, 48px tall at 22px padding with 15px semibold text. One per view.
- **Primary:** Bottle ground, On Dark text. The default solid button.
- **Secondary:** white with an input-strength border; hover darkens the border and floods Panel.
- **Ghost:** no box, Bottle text, Panel on hover. "Log in" in the nav.
- **On dark:** On Dark at 10% with a 40% border, for secondary actions on a Bottle band.
- **Sizes:** 36px (dense, 14px padding), 40px (UI, 16px), 48px (body, 22px).
- **Hover / Focus:** colours ease out over 180ms; the lift uses the overshoot at 260ms. Focus is the 3px Bottle 55% outline, offset 1px, composing with the letterpress edge. Disabled is 45% opacity.

### Trade selection
The underlined Bottle trade name and chevron in the introduction open a native select. The vendor section offers the same choices as 44px buttons with 6px corners. The selected button turns Bottle with a Sprout tick and a letterpress edge. Both controls update the booking pin, sample pipeline and automation examples. The recordings stay the same.

### Cards / Containers
- **Corner Style:** square inside the sheet; 6px on captures and floating panels.
- **Background:** Page, or Panel for a sunken cell.
- **Shadow Strategy:** none on content (see Elevation & Depth).
- **Border:** the cell's own Line hairline; captures use Border default.
- **Internal Padding:** 20/32/48px gutters, 32 to 40px vertical.

### Inputs / Fields
- **Style:** white, input-strength border, 6px corners, 44px tall, 14px horizontal padding, UI text. Mono label above.
- **Focus:** the border turns Bottle with a 3px Bottle 30% halo, the kit's field treatment. Hover darkens the border.
- **Error:** a Coral Wash block with a Coral border at 40% and Coral Ink text.

### Navigation
The console's floating bar, moved to the top of the window: fixed 12px from the top, the sheet's width, white, a Line border, 6px corners and the lifted shadow, 56px tall. The wordmark sits left; links are 14px semibold Ink secondary, Panel on hover, and the current page is a Bottle 4px chip. A 2px Sprout line along its foot fills with reading progress. Below 1024px the links fold into a Menu button that opens a ruled list inside the bar.

On the home page the bar gains its shadow on scroll. Its inner row grows to 64px from 640px. The desktop links sit in the centre and include Vendors. Below 400px the nav trial moves into the menu. The home footer pairs a larger white wordmark with a Help centre link.

### Billing interval
The white track has 4px padding and a 3px gap. The active interval turns Bottle with a letterpress edge. Prices flip in place on change. Each white plan panel pairs the plan name with a miniature vase.

### Home miniatures
The garden wedding sits on a ring-bound planner. White pins with dashed lines link to the enquiry and the selected trade's booking or event day. The final trial button sits beside a floral invitation. Both Three.js scenes support horizontal dragging and leave vertical scrolling free. The planner also has two 44px buttons that turn it 45 degrees at a time.

The five stage objects move in order as they enter view. The letter rises, the pen signs, the date flips, the cake stacks and the coins land. Hover or keyboard focus replays the movement. The whole stage remains one link.

The cup lifts on an overview change. Picking a trade replaces the model beside the heading. Changing the billing interval opens the flowers and opening a question brings up the reply bubble. Tap these objects to turn them, drag sideways or use the arrow keys. The invitation flowers open as the envelope comes into view.

Reduced motion keeps manual rotation and removes automatic movement. A still render of the same scene holds its place while loading or when WebGL is unavailable.

### Stage index
Five equal links on Panel pair miniature objects with 20px Bottle names and small mono indices. The current link uses white with a 3px inset Bottle underline. Below 1024px each object sits above its short label. All five links stay visible. Each stage has a direct link and opens one recording below the index.

### Signature Component: the Capture Frame
A 6px frame with a translucent Ink border holds the real console recording at 16:10. The mono caption names the stage and identifies the seed data. Its 7px leaf turns Sprout during playback. Recordings play only in view, in the front tab and with motion allowed. Otherwise the poster holds the frame. Below 640px the frame opens on a close-up with a "Whole screen" control.

### Stage details
Ruled rows open one at a time, the first by default. Only details with measured regions offer "Show on screen". It pauses the demo on the poster, rings the regions in Sprout and zooms up to 2.4 times over 320ms. On phones it moves the crop within the same frame. The button turns Sprout Wash and reads "Back to demo".

### Morning overview
The Bottle band pairs a coffee cup with the heading. Opening the overview, Automations or Arby updates the adjacent Panel example. With reduced motion, buttons switch between example tasks and a clear desk.

### Arby Help Panel
The product's transparent Arby avatar sits on a fixed Bottle wash button in the bottom right. Use the kit's 1px feather outline. On desktop the 40px icon sits in a 52px button with 24px insets. Phones use a 32px icon in a 44px button with 12px insets. Allow for safe areas. The open panel replaces the button and pairs the same mark at 40px with a 20px Bricolage title.

The white panel uses a Line border, 6px corners and the lifted shadow. Starter questions sit in bordered 44px rows. The reader's words sit in a Panel bubble and replies use plain text. The send button is Bottle and goes flat to Panel when there is nothing to send. Keep Sprout out of Help.

### Article rows
A story is a ruled row with one link and one keyboard stop. A 3:2 photo or actual product cover sits beside a Bricolage title and small mono reading time; collection headings supply the category. The thumbnail is 88px on phones, 160px from 640px and 208px from 1024px, with 4px corners. Description and arrow appear from 640px. Hover and keyboard focus put Panel behind the row; hover turns the title Bottle and moves the arrow. Reduced motion removes the arrow transform. The same row serves the collection and related reading.

### Article reading
The contents use ordinary section anchors, small Instrument Sans links and a mono block heading on desktop. On phones a Bottle summary opens the native details control. Sources are a ruled numbered list; inline citations are small Bottle links to the matching source. Body links stay underlined. Neither the prose nor the contents casts a shadow. The article typography and paragraph gaps above preserve the reading rhythm across every story.

The takeaway block is Panel with the inset hairline, 6px corners, 20px padding on phones and 24px from 640px. Its Bricolage heading sits over a 15px list with 12px item gaps; 32px separates it from the intro. Figure headings use Bricolage, with plain-text captions below. Real product captures stay unfiltered. Photography alone uses the Bottle colour treatment and carries credit. Article media never uses AI-generated raster images.

HTML/CSS figures use real text, Bottle ink, Panel grounds and ruled divisions. Processes are ordered lists; comparison tables retain row and column headings in a keyboard-focusable horizontal scroll region. Charts show text values, begin bars at zero and link measured data to sources. Captions state whether a figure is measured, forecast or an example. Keep product demonstrations visibly distinct from research results; never imitate a product screen in CSS.

Screenshot figures have a 6px frame with a translucent Ink border. Shared profiles may show labelled pairs or stacks of genuine extracts, with separate layouts below and above 640px. A figure's explicit focus takes precedence over the shared profile. Every crop uses the unchanged source; its alternative text combines the figure title and the selected detail. A native details control with a Panel summary reveals the original full screen; the summary changes to Show close-up while open. A separate full-size image link and demonstration-data label sit beneath the frame. Screens without a preview retain the original view.

## Do's and Don'ts

### Do:
- **Do** put every new section in a ruled row inside the sheet, so the column rules and registration marks stay continuous from nav to footer.
- **Do** set a claim in a cell beside the real screen that proves it, and give it measured regions when the screen can show it.
- **Do** keep one Sprout action per view; make every other button Bottle, secondary or ghost.
- **Do** set headlines in Bricolage 800 hard left with no added tracking, using the fluid steps (stage, headline, readout, hero, statement).
- **Do** use mono labels to caption, to label fields, to index and to head a console block.
- **Do** use 6px corners, 4px for small controls, 2px for leaves.
- **Do** use the 3px Bottle 55% focus outline on white and the Sprout 70% outline on Bottle.
- **Do** let motion pop on the overshoot (`cubic-bezier(0.34, 1.8, 0.45, 1)`, 260ms) and slide on the glide (`cubic-bezier(0.16, 0.84, 0.36, 1)`, 180 to 320ms), and keep content visible when motion is reduced.

### Don't:
- **Don't** build a feature-card grid. Keep the home page's full Panel band for pricing.
- **Don't** put Acid or Cream on a screen.
- **Don't** use Coral or Ochre for anything but danger and warning.
- **Don't** set a mono kicker or eyebrow above a heading.
- **Don't** cast a blurred shadow from content; only floating chrome lifts.
- **Don't** use a radius above 6px, a pill, a gradient or glassmorphism.
- **Don't** use a grey hex for a border; borders are translucent Ink and rules are Line.
- **Don't** put Sprout in the Arby Help panel.
