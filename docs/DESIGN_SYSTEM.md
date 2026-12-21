# Staycation Studio — Design System

Status: Proposed baseline; brand assets and commercial claims require owner approval. The Studio homepage design system (Direction A) was adopted 2026-12-12 and is recorded in "Studio homepage design system" below.
System model: primitive → semantic → component tokens
Target: WCAG 2.2 AA, mobile-first, light themes

## Studio homepage design system: Direction A (adopted 2026-12-12)

Applies to Studio marketing pages (`StudioLayout`, `.studio-document`). It supersedes the Studio parts of section 3 ("Studio identity"), section 4.1, and the Studio font stacks in section 5. The client directions, configurator presets, NOIR sample, and accessibility contract are unchanged.

Source of truth in code: `src/styles/global.css` (`@theme` primitives, `.studio-document` semantic layer, `studio-*` component classes). Reference screenshots: `artifacts/homepage-a/`.

### Character

Refined editorial: a confident serif voice on warm paper, one deep green, one brass accent, real photography, and square-edged surfaces. One bold moment per section (the oversized typographic headline, the gallery of full-page sample screenshots, the pricing photograph); everything around it stays quiet. Since the showroom redesign (2026-12-20, gallery since 2026-12-21) the page *shows* the three samples instead of describing them: the samples supply the colour, the Studio keeps its own palette and type.

### Typefaces

Self-hosted via `@fontsource-variable`, imported only in `StudioLayout` (asset IDs `SS-FT-001`, `SS-FT-002` in `ASSET_REGISTER.md`). Two families maximum.

| Role | Family | Token | Notes |
|---|---|---|---|
| Display, headings, lead, titles, numerals, FAQ questions, captions | Newsreader (variable, optical size, roman + italic) | `--font-studio-serif` | Weight 450 (380 italic for the developer name); `font-optical-sizing: auto`; tracking -0.015em |
| Body, labels, navigation, buttons, notes | Hanken Grotesk (variable) | `--font-studio-sans` | Body 400; labels/buttons 600; navigation 500 |

Labels are sentence case, never all caps.

### Palette

| Primitive token | Value | Role (semantic token) |
|---|---|---|
| `studio-paper` | `#FBFAF7` | Page background (`--studio-background`) |
| `studio-tint` | `#F1EFE9` | Alternate section, preview paper (`--studio-surface-tint`) |
| `studio-white` | `#FFFFFF` | Cards, text on pine (`--studio-surface`, `--studio-on-accent`) |
| `studio-ink` | `#1A1F1C` | Text (`--studio-text`) |
| `studio-muted` | `#4A524D` | Secondary text (`--studio-text-muted`) |
| `studio-rule` | `#D9D5CC` | Dividers (`--studio-border`) |
| `studio-rule-strong` | `#B9B3A7` | Card frames, decorative only (`--studio-border-strong`) |
| `studio-pine` | `#1F3A33` | Actions, mark, developer band (`--studio-accent`, `--studio-band`) |
| `studio-pine-deep` | `#172C27` | Hover, footer (`--studio-accent-hover`, `--studio-band-deep`) |
| `studio-brass` | `#845820` | The single accent: labels, step numerals, FAQ markers, nav hover (`--studio-highlight`) |
| `studio-brass-light` | `#D9B98A` | Accent on dark (`--studio-on-band-highlight`), selection |
| `studio-linen` | `#F3EFE7` | Feature text on pine (`--studio-on-band`) |
| `studio-mist` | `#D6DDD8` | Body text on pine (`--studio-on-band-muted`) |

Measured contrast: ink on paper 16.0:1, muted on paper 7.7:1 (7.0:1 on tint), pine on paper 11.8:1, brass on paper 5.9:1 (5.4:1 on tint), white on pine 12.3:1, linen on pine 10.7:1, mist on pine 8.9:1, brass-light on pine 6.6:1. Brass was darkened from `#9C6A2C` (4.05–4.46:1) to pass AA at label size. `rule-strong` (2.1:1 on white) is never the only boundary of a meaningful control.

Components use only the semantic `--studio-*` tokens. Dark sections remap `--studio-accent` to white locally, so links, buttons and focus rings inside them stay visible without extra rules.

### Type scale

Tailwind utilities `text-studio-*` carry size and line height together.

| Token | Size | Line height | Used for |
|---|---|---:|---|
| `display` | `clamp(3rem, 6.4vw, 5.75rem)` | 0.98 | Unused since 2026-12-21 (the hero headline is set locally at `clamp(3rem, 11.5vw, 7.5rem)`, line height 0.95, tracking -0.02em) |
| `feature` | `clamp(4rem, 10vw, 8.5rem)` | 0.9 | Unused since 2026-12-20 (the developer name now uses `heading`, italic) |
| `heading` | `clamp(2.125rem, 3.6vw, 3.25rem)` | 1.06 | Section headings (h2), developer name (italic), mobile step numerals |
| `numeral` | `3rem` | 1 | Step numerals from 768 px |
| `title` | `1.75rem` | 1.2 | Step titles (h3), developer heading |
| `subtitle` | `1.3125rem` | 1.35 | FAQ questions, gallery site names, feature-grid titles |
| `lead` | `clamp(1.25rem, 1.6vw, 1.4rem)` | 1.5 | Hero introduction (serif) |
| `body` | `1.0625rem` (17 px) | 1.65 | Body copy |
| `small` | `0.9375rem` (15 px) | 1.55 | Labels, notes, captions, footer |

Nothing on the page renders below 14 px. (Text inside the gallery screenshots is part of an image and is not counted. Gallery tags are 14 px.)

### Layout rules

- Container `min(100% - 2.5rem, 78rem)`, widening to `min(100% - 4rem, 78rem)` from 768 px. Section padding 4.5rem, 7rem from 1024 px.
- **Header:** 5.25rem bar on paper with a bottom rule. Desktop navigation from 1024 px; below that, the existing `<details>` menu (Escape closes it and returns focus).
- **Hero (word swap, 2026-12-21, `HomeHero`):** "Your condo / resort / house deserves its own website." Fills the first screen (`100svh` minus the header). Every 4 s the word, the backdrop (that sample's hero photo, washed from the left in its `--studio-mat-*` colour, decorative) and a floating first-screen screenshot of its Home (`SS-SC-012` to `014`, 10 px corners, one soft shadow, tilted 1.5° on desktop) move to the next sample: NOIR, Tide House, Weekend Home. The word is underlined in the sample's own accent (`--studio-sample-noir|tide|weekend`, decorative; the word itself is ink). The three words share one grid cell, so the headline never reflows. Under the screenshot, on solid paper: a pill bar with a **Condo / Resort / House** selector (toggle buttons, `aria-pressed`, 44 px targets; choosing one shows that sample and stops the rotation) and a Pause/Play control (icon-only below 768 px, label kept for screen readers), plus a "Shown: <site>" pill linking to the sample (768 px and up, aligned to the screenshot's right edge). The copy sits on a slim solid paper card (max 32rem, 12 px radius from 768 px; full-bleed below 768 px): label, headline (`clamp(2.75rem, 4.4vw, 4.25rem)`; 42 px on phones), intro, supporting line and signature (hidden below 768 px), the two buttons. Layout: card left, screenshot right from 1024 px; below 1024 px the screenshot and controls come first so the swapping visual is on the first screen at 360 px. Screen readers get the stable headline "Your property deserves its own website." (visually hidden); the swapping version is `aria-hidden`.
- **Gallery ("Sample designs", `ShowroomGallery`):** intro (label, heading, body, a hover/touch hint) split in two columns from 1024 px. Then one card per sample: Tide House full width first, NOIR and Weekend Home side by side (one column below 1024 px). Each card is a **tinted stage** (2026-12-21, refined the same day to be minimal): no border, a faint glow of the sample's own colour rising from behind the screenshot (a radial gradient from the bottom centre over a barely tinted base; `--studio-mat-noir|tide|weekend` mixed into paper at a per-sample `--wash` of 20%, 20% and 55% for the pale butter), 12 px radius (`--studio-radius-stage`), padding 16 px on top and sides (20 px from 768 px, 24 px from 1024 px) and none at the bottom. The screenshot window (16:10, 16:8 for the wide card; 10 px top corners, `--studio-radius-window`) sits flush on the stage's bottom edge, so the page seems to rise out of it. It shows a full-page screenshot (`SS-SC-009` to `011`). Below the stage comes the caption: the site name (serif, 22 px on phones, 32 px from 480 px; the only link, stretched over the whole card) with an aria-hidden "View sample" cue, then three pill tags (category, signature idea, page count; 15 px / 600, 14 px with tighter padding below 480 px so a short set stays on one row, muted, 1 px rule-strong border). No device frames, no hard mat.
- **Feature grid ("What every site includes"):** tint section after the samples; six items with one line icon each (24 px grid, 1.5 stroke, brass), 1 / 2 / 3 columns (2 from 640 px, 3 from 1024 px), so no row is ever half empty. Copy is a draft awaiting owner approval (`studioIncludes.status`).
- **Developer:** full-bleed pine band. The owner's 4:5 portrait (`SS-PH-004`, 12.5rem wide, shown at no more than its native 320 px) sits beside the name (italic, `heading`), heading, description, then, under a hairline rule, the owner's proof line (serif italic, `subtitle`, linen on pine) and a "View my GitHub" secondary button (opens in a new tab, `rel="noopener noreferrer"`). On the band, outline buttons hover to a white fill with pine text (`--studio-on-accent` is remapped to pine there). Both come from `studioHome.developer` (`proof`, `proofAction`, the GitHub entry in `socialProfiles`), approved 2026-12-21. The footer shows a GitHub text link beside "Designed & developed by John 316."
- **Process:** tint section; sticky intro beside a numbered list (numbers are a real sequence). Steps are separated by rules; the numeral column is 3.25rem on mobile, 4.5rem from 768 px.
- **Pricing:** the `SS-PH-002` photograph (decorative, `alt=""`) fills the section from 1024 px with a paper panel (max 38rem) over it; on mobile the photo sits above and the panel overlaps it by 5rem.
- **FAQ:** heading beside a list with an ink top rule; serif questions, brass `+` that rotates 45° when open (transition only without reduced motion).
- **Contact:** structure unchanged from the pre-Direction-A homepage.
- **Footer:** pine-deep band, light wordmark with brass-light mark.

### Component rules

- **Radius:** 2 px (`--studio-radius`) on buttons, the menu trigger, photos and panels. Buttons are never pills; this project rule overrides the global rounded-button default. Exceptions (owner decisions, 2026-12-21): **tags may be pills** (`--studio-radius-pill`), the **hero property-type selector and its pause control are pill toggles**, the gallery stage and window use 12 px and 10 px, and the hero card uses 12 px. Action buttons (Explore Designs, How It Works, Request a Quote) stay at 2 px.
- **Buttons:** 54 px minimum height, 16 px / 600, padding 0.875rem 1.75rem, sized to content. Primary is filled pine (hover pine-deep); secondary is pine outline (hover fills). One primary action per view.
- **Labels:** brass, 15 px / 600, sentence case, one per section above the heading.
- **Focus:** 3 px outline offset 4 px, coloured from `--studio-accent` (not `currentColor`, which made it invisible beside filled buttons).
- **Motion:** 160 ms ease-out (`--studio-motion`) on colour changes, arrow nudges and the FAQ marker. Hero rotation: every 4 s, backdrop crossfade 1.2 s, word fade 0.6 s, screenshot fade-and-rise (1rem) 0.9 s; it holds while anything in the hero has keyboard focus or the tab is hidden, stops for good when a property type is chosen, and has a Pause/Play control. Under reduced motion it never rotates and changes are instant (the selector still works); without JavaScript the first sample shows and the controls stay hidden. The gallery scroll-through is the other slow moment: hovering a card (pointer devices) or focusing its link lifts the window 6 px with a deeper shadow (`--studio-shot-shadow-raised`, 0.5 s), holds on the sample's hero for 0.8 s, then scrolls the screenshot linearly to the bottom of the home page (6 to 16 s, scaled to page length via `--scroll-time`); leaving returns it to the top and back onto the stage in 1.2 s. On touch screens a card plays one 5 s peek (to 30% depth and back) when it is 60% in view, and a tap opens the sample. All of it runs only under `prefers-reduced-motion: no-preference`; with reduced motion the screenshot stays on the hero and the window never lifts. No auto-rotation, no entrance animations.
- **Gallery cards:** one tab stop per card (the site-name link). The focus ring is drawn on the stage via `:has(.work__link:focus-visible)`. Window shadow `--studio-shot-shadow` (cast upward onto the wash). Sample colours are decorative; all caption text sits on paper (tags 7.7:1).

### Design lab record (2026-12-12)

Three directions were built at `/lab/a/`, `/lab/b/`, `/lab/c/` with identical content and links, then removed once a direction was chosen.

| Direction | Typefaces | Palette | Radius | Character |
|---|---|---|---|---|
| **A. Refined editorial** (chosen) | Newsreader + Hanken Grotesk | Paper `#FBFAF7`, ink `#1A1F1C`, pine `#1F3A33`, brass accent `#845820` | 2 px | Split photo hero, green developer band, serif voice |
| B. Warm boutique hotel | Bodoni Moda + Jost | Linen `#F5EEE3`, sand `#EADFCE`, mahogany `#3A2420`, saffron accent `#C9952B` | 0 | Dark mahogany hero, high-contrast didone display |
| C. Bold modern minimal | Archivo (width axis) only | Off-white `#F7F6F2`, black `#000000`, grey `#4D4D4A`, mango accent `#F2B233` | 4 px | Oversized grotesque type, stark black/white blocks |

The owner chose A. The rationale below was recorded at selection and is an assessment, not the owner's own words:

- A continues the existing botanical-green "Quiet Modern" Studio identity instead of replacing it, and is the most readable at body size.
- Its serif gives a premium hospitality voice while leaving room for property photography; it also stays clearly distinct from NOIR's ink-and-warm-white condo sample.
- B read as a hotel brand in its own right, which competes with the client demos it is meant to frame. C's black-and-mango contrast leaned toward the generic startup look AGENTS.md asks the Studio to avoid.

Lab fixes carried into A: brass darkened to `#845820` for AA contrast. The lab screenshots were not kept; this table is the record.

### Showroom redesign lab record (2026-12-20)

Goal: make the homepage *show* the three samples instead of describing them. Three hero directions were built at `/lab/showroom/a/`, `/b/` and `/c/`, all with the same copy, the same showcase blocks (variants of each), the feature grid and the developer slots, then deleted once a direction was chosen.

| Direction | Hero | Motion |
|---|---|---|
| **A. Device showcase** (chosen) | Headline beside a laptop and phone showing real screenshots of each sample | Slow 9 s crossfade with a gentle phone rise; pause control |
| B. Takeover | Full-screen hero flooded in each sample's own palette, photo and display face (Instrument Serif, Cormorant, Caprasimo), with the Studio headline on a fixed paper card | 9 s crossfade, slow photo zoom, background colour fade, progress bar under the current sample |
| C. Try it here | Tabs and a laptop/phone toggle over a live, scaled iframe of the real sample site | None on its own; short fades on switching |

The owner chose A. Owner's reasons (2026-12-20): instant "this person builds websites" clarity, credible, and fast. Assessment: device frames read as finished work at a glance; B's takeover made the Studio look like one of its own samples and loaded three extra display faces; C loaded a whole second site and placed the preview below the fold at 1440 px.

Superseded on 2026-12-21 by the gallery (record below). Changes made while locking A: the selector became one joined control group in the Studio button style (the critique then moved its selected state from a pine fill to tint plus a pine bar, and stretched it to the stage width); the Tide House block shows the Tide House hero (pool and card) instead of the villas page; the phone mockup was enlarged on small screens.

### Gallery switch record (2026-12-21)

The device-showcase hero (laptop + phone mockups, a rotating selector and pause control, showcase blocks with signature-feature callouts) was replaced by a typographic hero and a gallery of full-page screenshots, after a lab at `/lab/showroom/gallery/` (deleted).

- Owner's reason: device frames read as app marketing; flat screenshots read as a website showroom.
- What changed: the hero lost its screenshots, selector, pause control and rotation script; the showcase blocks became gallery cards with tags instead of long descriptions; hover/focus scroll-through and the touch peek replaced the crossfade. Kept: the sample colours (now as mats), the feature grid, the developer band (now with the owner's photo), pricing, FAQ and contact.
- Removed code: `ShowroomDevices.astro`, `ShowroomSamples.astro`, `showroom-rotator.ts`, the device tokens, and the screenshots `SS-SC-001` to `008`.

### Gallery card lab record (2026-12-21)

The first gallery cards sat on flat, square colour mats. Owner's reaction: heavy and plain, "a box, not a gallery piece". Three treatments were built at `/lab/showroom/cards/` (deleted), all with pill tags, a larger caption and a 0.8 s hold on the hero before the scroll-through:

| Treatment | Description |
|---|---|
| A. Clean card | No mat; 14 px rounded screenshot, hairline border, soft wide shadow; sample colour only as a dot before the name |
| **B. Tinted stage** (chosen) | Soft gradient wash of the sample colour, no border; the screenshot has rounded top corners and bleeds off the stage's bottom edge |
| C. Reveal on hover | Neutral white rounded card; on hover/focus a glow of the sample colour fades in and the card lifts; tinted by default on touch |

The owner chose B, plus C's lift (applied to the window only, 6 px, no lift under reduced motion). Owner's reasons: B keeps each sample's identity as a soft wash instead of a hard frame, and the window bleed gives depth. Same decision: pills are allowed for tags on Studio pages; buttons stay at 2 px. Refinement (owner, same day): the first build's wash was too thick and still read as a frame, so the margin dropped from up to 64 px to 16–24 px, the wash became a faint glow and the stage radius dropped from 18 px to 12 px. Owner's reason for the final form: it keeps each sample's identity as a soft glow, not a hard frame.

### Hero lab record (2026-12-21)

Owner's reaction to the typographic hero: it felt empty, and the first screen showed no websites. Three directions were built at `/lab/showroom/hero/a|b|c/` (deleted), each filling the first screen with real captures of the samples:

| Direction | Description |
|---|---|
| A. Marquee wall | All 18 sample pages glide in three tilted rows, alternating direction, behind a solid paper copy panel; pause on hover and with a control |
| B. Exploded stack | The three sample home pages fanned out in 3D beside the copy, separating with scroll parallax |
| **C. Word swap** (chosen) | "Your condo / resort / house deserves its own website."; the word, the backdrop photo and palette, and a floating screenshot change every 4 s |

The owner chose C. Owner's reasons: extravagant and meaningful; the visitor sees their own property type and its website in the first seconds. Refinements while porting: a Condo / Resort / House selector (picking one stops the rotation; the pause control stays), a slimmer copy card so more photo and screenshot show, the underline colours as tokens, and the visual first on phones. Only the three Home captures were kept (`SS-SC-012` to `014`); the other 15 lab captures were deleted.

## NOIR Residence design system: "After dark" (chosen 2026-12-14)

NOIR is the fictional Condo & Apartment sample (`/designs/condo-apartment/`). Its tokens are scoped to `.noir-document` in `src/styles/noir.css` and never leak into the Studio. This replaces the earlier system-font "Quiet Luxury Minimalism" look (ink and warm white).

### NOIR design lab record (2026-12-12 to 2026-12-14)

Three Home page directions were built at `/lab/noir/a/`, `/b/`, `/c/` with NOIR's approved content and photos, then removed once a direction was chosen. Every direction raised the nav to 15px and labels to at least 14px, and passed WCAG AA on all text pairs.

| Direction | Typefaces | Palette | Character |
|---|---|---|---|
| A. Hush | Bodoni Moda + Albert Sans | Paper `#f7f5f0`, ink `#161616`, smoke `#6a6a66`, stone `#dcd7ce`, bronze accent `#7a5a3a` | Centred spaced-capital wordmark, didone headline, full-width photo, editorial page index |
| B. Concrete | Archivo (width axis) only | Concrete `#e9e8e4`, ink `#1c1e1f`, graphite `#3a3d3f`, rule `#c4c3be`, patina accent `#2f5b5a` | Extra-wide wordmark, ruled grid like a floor plan, spec block of facts, shared-border cards |
| **C. After dark** (chosen) | Instrument Serif + Instrument Sans | Charcoal `#1e1f1d`, smoke `#2a2b29`, mist `#e8e4dc`, muted `#a9a59c`, champagne accent `#c9b48a` | Dark first, italic lower-case "Noir" wordmark, full-bleed photo hero, large photo tiles |

The owner chose C. The owner did not give a reason; the rationale below is an assessment, not the owner's words:

- "Noir" means black: a dark-first site makes the name literal, and the property's dark wood and stone photography sits naturally on charcoal.
- It is the clearest contrast with the Studio's light paper-and-pine Direction A, and with the light Resort and House samples still to come, so the showroom shows real range.
- A and B reuse families trialled (and not chosen) in the Studio lab; C's Instrument pairing is new to the project.

The lab screenshots were not kept; this table is the record. Unchosen fonts were uninstalled on 2026-12-14. Reference screenshots of the built site: `artifacts/noir-c/`.

### NOIR tokens (as built)

| Token | Value | Role |
|---|---|---|
| `--noir-night` | `#171816` | Page headers, footer, lightbox |
| `--noir-charcoal` | `#1e1f1d` | Default page and section surface |
| `--noir-smoke` | `#2a2b29` | Alternate sections (`.noir-section--warm`), fact panel, mobile menu |
| `--noir-mist` | `#e8e4dc` | Text, outline buttons, interactive borders |
| `--noir-muted` | `#a9a59c` | Secondary text, labels |
| `--noir-champagne` | `#c9b48a` | The single accent: eyebrows, current nav item, primary button, focus ring |
| `--noir-line` / `--noir-line-strong` | `#3a3b38` / `#4f504b` | Decorative hairlines only |

Lowest text contrast is 5.79:1 (muted on smoke). Champagne-filled buttons carry charcoal text (8.18:1) and take a mist focus ring; everything else takes a champagne ring.

Type: Instrument Serif 400 (and italic for the wordmark) for headings, fact values and the wordmark; Instrument Sans for everything else. Scale: labels 14px, nav, eyebrows and buttons 15px, body 17px, lead 18px; headings `clamp()` from about 28px (list headings) to 104px (home `h1`). Sentence case throughout; no uppercase micro-labels. Radius 2px.

Rules: section surfaces alternate charcoal and smoke; night is reserved for page headers and the footer so they frame the page. Text never sits directly on a photo except the home hero at 1024px and up, where a scrim anchored to the copy column (not the viewport) keeps the worst case above AA. Below 1024px the hero photo sits above the copy. Inner page headers pair the copy (left, on night) with a topic photo bleeding to the right edge from 768px, and stack the photo above the copy below that; the photo for each page is set in `pageHeaders` in `noir-residence.ts`.

## Tide House design system: "Immersive" (chosen 2026-12-14)

Tide House is the fictional Resort & Villa sample (`/designs/resort-villa/`, six pages, built 2026-12-14): a small private pool-villa resort on an unnamed stretch of Philippine coast, for couples, families and barkada groups. Brief: lush daylight, immersive, slow and photo-led; clearly different from NOIR's night city and the Studio's paper and pine. Voice: unhurried, warm, plain. Unlike NOIR (minimal, quiet motion), Tide House is where the samples go rich on motion, while staying calm and never flashy.

### Tide House design lab record (2026-12-14)

Home page directions were built at `/lab/tide-house/<letter>/` with shared draft copy and the interim photo set, each with a motion layer (scroll reveals, staggered text, parallax, a horizontal drag gallery, cross-document View Transitions, one signature moment).

| Direction | Typefaces | Palette | Character and signature motion |
|---|---|---|---|
| A. Canopy | Cormorant + Karla | Limestone `#f4f0e8`, bark `#2f2a24`, moss `#5a6440`, sand `#e2d6c0`, lagoon accent `#1d6a70` | Full-bleed photos in a slow vertical sequence, quiet text in a narrow column. Slow hero crossfade with a pause control |
| B. Tide line | Bricolage Grotesque only | Sea glass `#e3eeea`, lagoon `#0e4a52`, sand `#f3ece0`, driftwood `#6f6352`, sun accent `#e3a637` (fills only) | Wide tracked-capital wordmark, panoramic bands, horizon rules. A pinned panorama with a scroll-linked horizon line; pages rise in like a tide |
| C. Siesta | Fraunces (SOFT axis) + Figtree | Linen `#f7f1e6`, husk `#43372b`, frond `#3e6b57`, shell `#efd9c3`, mango accent `#d99a2b` (fills only) | Soft collage of small overlapping photos. A photo morphs into its own page (shared-element View Transition) |
| **D. Immersive** (chosen) | Cormorant + Karla (A's) | A's palette | Full-screen photo first, all text on solid limestone cards (after the Studio homepage pricing panel). Ken Burns hero crossfade, pinned photo scenes with cards scrolling over them |

Decision trail, in the owner's words where quoted:

- C was dropped first: "Small, scattered collage photos don't work for a resort."
- D was added at the owner's request, built around the homepage pricing section the owner liked: "a full-bleed photo filling the screen with a solid card over it."
- The owner chose D. Why it won (owner's direction, summarised): the visitor's first view is the place itself, full screen, with text on solid cards rather than squeezed beside or over the photo; and its motion is slow and cinematic.
- D reuses A's type and palette (assessment): a light serif on a paper-like card lets the photo lead, while B's tracked capitals and deep lagoon would compete with full-screen imagery.

Refinements made in the lab before locking D, after two `/design-critique` rounds the owner agreed with:

- Hero card carries the primary action ("Explore the villas") and a quiet "See rates" link; the slideshow control is a separate 44px icon button at the photo's bottom-right.
- Solid sections (a slim facts band, a villas row) sit between at most two pinned scenes, so each full-screen photo feels like an arrival rather than a pattern.
- Placeholder facts carry one small "Draft" tag, never underlines (underlines read as links).
- Close-up photos never fill the screen; pinned scenes use wide shots only.
- A photo appears at most twice on a page; the home gallery shows only photos not used elsewhere, and is hidden until there are at least three.

Lab bugs found and fixed: a wipe reveal whose clip-path sat on the IntersectionObserver target never fired (the clip now sits on the image, and reveals fail open: on-screen content is revealed at load, a scroll sweep catches misses, and a head failsafe drops motion if the script never finishes); a scrim-backed pause control below AA over light photos; a footer wordmark made invisible by an over-broad selector.

Unchosen fonts (Bricolage Grotesque, Fraunces, Figtree) were uninstalled on 2026-12-14. The lab pages and lab screenshots were deleted once the real site replaced them; reference screenshots of the built site are in `artifacts/tide-house/`.

### Tide House tokens and rules

| Token | Value | Role |
|---|---|---|
| limestone | `#f4f0e8` | Page surface and every text card |
| bark | `#2f2a24` | Text; facts band and header scrim (at 0.75) |
| bark-muted | `#5e554a` | Secondary text, control borders |
| moss | `#5a6440` | Small labels on limestone only (5.55:1); never on sand (4.39:1) |
| sand | `#e2d6c0` | Labels and tags on bark (9.89:1) |
| lagoon | `#1d6a70` | The single accent: primary buttons (limestone text 5.52:1) and focus ring |

Type: Cormorant (light italic wordmark; 300 to 400 headings and values) and Karla for everything else; labels 14px, body 17px. Radius 2px. Rules: text never sits directly on a photo; it sits on a limestone card or a bark band, so contrast never depends on the image. The home header floats over the hero on a 0.75 bark band (limestone text at least 5.57:1 over any pixel). The hero fills the first screen below the sample bar except for a 64px peek of the facts band (`--tide-hero-peek`), which acts as a scroll cue.

Motion: crossfades 2.6s and Ken Burns drift 10s on the hero (transform only); cards fade and rise over 1s, the hero card 1.4s after load; image reveals 1.4s; text staggers 900ms with 120ms steps; page changes are a 900ms crossfade. All motion is opt-in under `.motion-ok`, off under `prefers-reduced-motion`, and fails open.

Quality standard (owner decision, 2026-12-15): Tide House is the quality bar for all future sites; the principles are in `.claude/skills/new-sample-site/SKILL.md`, "Quality bar: Tide House". Its look stays its own.

Motion (owner's brief, 2026-12-14): rich, slow motion is the point of this sample. Since 2026-12-15 each new site sets its own pace in its brief, following the quality bar, instead of a fixed 320 ms cap. The release-1 limits in section 1 (no parallax, scroll scrubbing, auto-rotation or staggered reveals) still apply to the Studio homepage and NOIR. What still holds here: transform and opacity only, the hero slideshow has a pause control and stops on focus, off-screen and hidden tabs, and reduced motion shows the final state at once.

Build (2026-12-14): `src/styles/tide.css` (tokens scoped to `html.tide-document`), `src/layouts/TideLayout.astro`, components in `src/components/property/tide/`, content and photo slots in `src/data/demo/tide-house.ts`. Page structure:
- Every page opens with a full-bleed photo under the floating header: the hero slideshow on Home, a photo page header with the page's single `h1` on a card elsewhere.
- Home: hero, facts band, pinned "rooms" scene, villa cards, pinned "who it is for" scene, filmstrip (renders only with 3+ unused photos), "Plan your stay" page links, closing Studio CTA.
- Inner pages end with "Continue planning" (the same page-links block without the current page); Inquire ends with the Studio CTA.
- Photos are assigned in `tidePhotoSlots`; swapping in a single-shoot set is a data-only change.

## Weekend Home design system: "Who's Coming" (chosen 2026-12-15)

Weekend Home is the fictional Staycation House sample (`/designs/staycation-house/`): a whole garden house rented to one group at a time, for families and barkada groups. Mood: warm, homey, playful, welcoming. Voice: warm, quick, a little cheeky. Its experiment is playful micro-interactions instead of cinematic motion. Status: built as six pages on 2026-12-15 with owner-approved fictional content (`docs/WEEKEND_HOME_CONTENT_CHECKLIST.md`). Tokens are `--wh-*`, scoped to `.weekend-document`; reference screenshots are in `artifacts/weekend-home/`.

### Weekend Home design lab record (2026-12-15)

Three Home page directions were built at `/lab/weekend-home/a|b|c/` with the same draft content and interim photos.

| Direction | Typefaces | Palette | Character and signature moment |
|---|---|---|---|
| **A. Who's Coming** (chosen) | Caprasimo + DM Sans | Butter `#ffe9a8`, navy `#1c2340`, white, cobalt accent `#2447b8` | Bold and sunny, split hero. A guest counter: drawn people hop in, and the rate, beds and featured room update |
| B. Open House | Gabarito + Literata | Mint `#ddebdc`, forest `#1e3b2f`, white, lamp `#ffcb4d`, brick accent `#b2401f` | Calm and curious, full-width living-room hero. A drawn cutaway house whose rooms light up and change the photo |
| C. Weekend Prints | Young Serif + Schibsted Grotesk | Blush `#f9dcd3`, plum `#3b1f2b`, white, leaf `#2f5d45`, bougainvillea accent `#b8234a` | Tidy scrapbook. A stack of prints to flick through and a sticky "Your weekend" list that ticks itself |

The owner chose A, and kept B's cutaway house as the room explorer on "The house" page, restyled in A's colours and fonts. Owner's reason: A's playful moment is also the most useful one. Assessment, not the owner's words: the counter answers a group's first questions (do we fit, and what does it cost), while C's ticking list was mostly decoration.

Gabarito, Literata, Young Serif and Schibsted Grotesk were uninstalled on 2026-12-15 and the lab pages, layout, styles and screenshots were deleted once the real pages replaced them.

### Weekend Home tokens and rules

| Token | Value | Role |
|---|---|---|
| butter | `#ffe9a8` | Page surface, selected states, lit rooms |
| navy | `#1c2340` | Text, drawn lines, footer, focus ring (12.81:1 on butter) |
| white | `#ffffff` | Alternate sections and cards |
| cobalt | `#2447b8` | The single accent, for actions only (white text 7.87:1; 6.55:1 on butter) |

Type: Caprasimo 400 for the wordmark, headings and the guest count; DM Sans for everything else, including prices, because Caprasimo has no peso sign. Shape: pill buttons and 20px card corners (owner-approved in the brief), unlike the square-cornered Studio, NOIR and Tide House.

Motion (owner's brief): micro-interactions of 150 to 350 ms with one small overshoot. Entrances are opt-in under `.motion-ok` and fail open; reduced motion shows the final state at once.

Guest counter: places still free show as faint outlines, so the line always reads "up to twelve". The room that suits the group gets a "Made for your N" sticker. From 48rem the one-line summary is only announced to screen readers, because the chosen card is always in view.

Room explorer (redrawn 2026-12-15): a code-drawn cutaway with the four bedrooms, living, dining, kitchen and a garden strip (shower, pool, grill). Drawings live in `room-drawings.ts` and read inherited variables (`--line`, `--wall`, `--cloth`, `--paper`, `--pane`), so lit and dusk states only change variables. `--lamp` `#ffd057` is light only, never text or a control. A real button sits over each room in a toolbar: Tab enters once, arrow keys move between rooms. A toggle button switches the scene to dusk: it reads "Lights off" by day and "Lights on" at dusk, with `aria-pressed` true at dusk. Rooms without a photograph show their drawing in the card; never stand in a photo of another room. Extra height becomes sky, so the scene always matches the card.

Group size: Home's counter and The House share it through `guest-group.ts` (sessionStorage, validated, falling back to 6). Sleepers are the same twelve people as on Home, in the same order (`weekend-people.ts`).

Lists: ticks mean included; house rules, booking terms and pet rules use neutral dots, because a tick beside "No smoking" reads as allowed.

Photo rules (owner, 2026-12-15): the site reads as a house, not a pool villa. Lead with the exterior, living room and kitchen; the pool is a supporting scene and never the hero. The photographed property is never named or located.

### Differences from the Tide House quality bar

| Quality bar item | Weekend Home | Why (assessment, for the owner to confirm) |
|---|---|---|
| 1. Full-screen photo hero with a card | Split hero: text on solid butter, exterior photo beside it (above it on phones) | The exterior photo is portrait, and the owner allowed a split hero. Text still sits on a solid |
| 3. Facts band peeks under the hero | The guest counter peeks (about 90px) | It is this site's version of the basics: group size, rate and beds |
| 4. Long, calm motion with no bounce | Short springs with a small overshoot | Set by the owner's brief |

## 1. Design principles

1. **Hospitality before technology.** Property imagery and useful guest information lead; interface chrome recedes.
2. **Warm confidence.** The Studio sounds experienced and transparent without unapproved claims, urgency theater, or exaggerated outcomes.
3. **Editorial restraint.** Strong type, proportion, whitespace, and image crops create premium character. Avoid decorative glass, arbitrary gradients, noisy shadows, and excessive rounding.
4. **Curated choice.** The configurator offers professionally constrained directions and accessible color pairs instead of transferring design risk to the customer.
5. **Static clarity.** Important content is present in HTML and understandable without motion or client JavaScript.
6. **Local relevance without cliché.** Philippine context appears in language, pricing format, inquiry habits, and hospitality details—not token tropical decoration.

## 2. Brand and voice

### Positioning

Staycation Studio is a specialist web-design service for Philippine leisure-property operators who need a polished, accurate, inquiry-ready website without commissioning a booking platform.

### Voice traits

| Trait | Meaning | Use | Avoid |
|---|---|---|---|
| Assured | Clear recommendations and boundaries | “Choose a direction, then we refine it around your approved content.” | “Guaranteed to increase bookings.” |
| Warm | Helpful, human, locally aware | “Let’s organize what your guests need to know.” | Overfamiliar slang or forced cheerfulness |
| Precise | Scope and status are explicit | “Proposed introductory price; final quotation follows scope review.” | “Everything included.” |
| Respectful | Owners retain authority over facts and approval | “We publish rates after your confirmation.” | Inventing or polishing facts into claims |
| Calm | One clear action at a time | “Create your project brief.” | Countdown timers or pressure tactics |

### Message hierarchy

- **Primary:** Premium property websites designed for Philippine staycation businesses.
- **Support 1:** Present the information guests look for—clearly, beautifully, and on mobile.
- **Support 2:** Start from a curated design direction while keeping the final site specific to the client’s approved brand and content.
- **Support 3:** Hand inquiries to the channels the business already uses; Staycation Studio does not pretend to be a booking engine.
- **Proof permitted at launch:** transparent process, live fictional demonstration, explicit deliverables, accessible implementation, and client-supplied factual content. Do not substitute fabricated social proof.

### CTA language

- Primary Studio: **Create your project brief**
- Secondary Studio: **View the flagship demo** / **Compare services**
- Configurator completion: **Copy project brief** then **Open Messenger**
- Property template: **Ask about this property**, **Message on Messenger**, **Message on WhatsApp**, or **View map**
- Never use “Book now” unless the link truly opens an approved booking destination and its behavior is clear.

## 3. Visual direction

### Studio identity

> Superseded for Studio pages on 2026-12-12 by "Studio homepage design system: Direction A" above. Kept for history.

The Studio uses a quiet editorial foundation: warm ivory, deep botanical ink, clay accent, hairline borders, rectangular image crops, and moderate radii. Layouts may be asymmetrical at large widths but retain simple source order and a single-column mobile reading path.

No logo is invented in this document. Until an owner-approved mark exists, use a typographic wordmark with the business name. Logo rules, clear space, and minimum size become binding only after the final asset is approved.

### Client directions

The three directions alter typography, layout rhythm, palette, image treatment, and surface character—not the information architecture or accessibility contract. A theme is not complete if it only swaps colors.

| Direction | Typography | Layout rhythm | Surface character | Image treatment |
|---|---|---|---|---|
| Coastal Luxury | Editorial serif display (`ui-serif`, Georgia fallback), quiet sans body, lighter 500–600 heading weight | Most spacious rhythm; wide hero, long section intervals, fine dividers, occasional asymmetry | Light sand/white planes, hairline borders, minimal shadow, 4–10 px radii | Bright natural light, open water/sky context, low-clutter wide crops, restrained color grade |
| Urban Modern | Sans display and body (`ui-sans-serif`, system stack), 650–700 headings, tighter tracking and shorter line lengths | Most structured rhythm; 12-column alignment, compact fact bands, offset editorial blocks, sharper section transitions | Stone/white planes, stronger borders, near-square 2–8 px radii, no decorative softness | Architectural lines, tighter crops, controlled contrast, neutral/cool grade |
| Cozy Escape | Humanist sans display (`Trebuchet MS`, `ui-sans-serif` fallback), system-sans body, softer 600 headings | Moderate, layered rhythm; intimate text measures, alternating image/text sections, grouped details | Cream/tinted panels, visible material warmth, subtle borders/shadow, 8–14 px radii | Warm natural light, tactile details, closer human-scale crops, gentle warm grade |

Each direction uses only its approved palette records in section 4.2. Typography, spacing, crop, and surface tokens are stored with the theme so the configurator preview and flagship template change as a coherent system.

Excessive glassmorphism, neon, gradient mesh, floating dashboard cards, and scroll-dependent storytelling are excluded from all three.

## 4. Color system

### 4.1 Studio palette

> Planning palette, superseded for Studio pages on 2026-12-12 by the Direction A palette above. Not implemented.

| Token | Value | Intended use |
|---|---:|---|
| `studio-ivory-50` | `#FBF8F1` | Page background |
| `studio-sand-100` | `#F1EADF` | Alternate surface |
| `studio-sand-300` | `#D7C9B7` | Borders and dividers |
| `studio-ink-800` | `#1F2A24` | Headings, dark buttons |
| `studio-ink-650` | `#415149` | Body/subdued text after contrast validation |
| `studio-clay-700` | `#A14D2B` | Primary accent/CTA |
| `studio-clay-800` | `#833C22` | Hover/active accent |
| `white` | `#FFFFFF` | On-dark text, clean cards |

Verified planning pairs: ink `#1F2A24` on ivory `#FBF8F1` = 13.99:1; white on clay `#A14D2B` = 5.81:1. Every additional foreground/background assignment must be checked before implementation.

### 4.2 Configurator palette presets

Only tokenized, pretested accent choices are selectable in release 1.

| Direction | Background | Foreground | Default accent | Alternate accent | On-accent |
|---|---|---|---|---|---|
| Coastal Luxury | `#F4EBDD` | `#153B4A` | `#2F6F73` | `#1F5D62` | `#FFFFFF` |
| Urban Modern | `#F4F2EE` | `#202326` | `#8A5A32` | `#6F3D24` | `#FFFFFF` |
| Cozy Escape | `#FFF8EA` | `#2F4A3A` | `#A64B2A` | `#6F3D24` | `#FFFFFF` |

Planning contrast results against white: `#2F6F73` 5.77:1, `#1F5D62` 7.50:1, `#8A5A32` 5.85:1, `#6F3D24` 8.86:1, `#A64B2A` 5.74:1. These values cover normal text on solid accents; focus rings and boundaries need separate contextual checks.

### 4.3 Semantic roles

- `background`, `surface`, `surface-raised`
- `text`, `text-muted`, `text-on-accent`
- `border`, `border-strong`
- `brand`, `accent`, `accent-hover`, `accent-active`
- `focus`, `success`, `warning`, `danger`, `info`

Semantic colors never rely on hue alone. Error and success states include text and an accessible icon or status phrase. Raw palette values are not used directly in component markup.

### 4.4 Accent validation contract

- A palette record stores `accent`, `onAccent`, `focus`, and tested surface assignments together.
- The configurator selects a palette ID, never an unchecked hex string.
- A future free-form color feature must test relative luminance, normal-text 4.5:1, large/non-text 3:1, focus visibility, and hover/active pairs before enabling “Next.”
- Unsafe input must explain why and offer the nearest approved choices; it must not silently change the user’s value.

## 5. Typography

### Font strategy

> Studio pages now use self-hosted Newsreader and Hanken Grotesk (Direction A, 2026-12-12). The system stacks below remain the baseline for client directions.

Release baseline uses no remote font request:

- **Display/editorial:** `ui-serif, Georgia, Cambria, "Times New Roman", serif`
- **Body/interface:** `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`

An owner-approved, properly licensed, self-hosted font pair may replace these stacks later. Keep metrics-compatible fallbacks and `font-display: swap` or `optional`. Do not preload more than the critical face(s).

Theme typography aliases:

- Coastal Luxury: `--font-display: ui-serif, Georgia, Cambria, serif`; `--font-body: ui-sans-serif, system-ui, sans-serif`.
- Urban Modern: `--font-display` and `--font-body` both use the system sans stack, differentiated through weight, tracking, line height, and measure.
- Cozy Escape: `--font-display: "Trebuchet MS", ui-sans-serif, system-ui, sans-serif`; body uses the standard system sans stack.

These are dependency-free release defaults, not final licensed brand-font claims.

### Fluid type roles

| Role | Mobile → large | Weight | Line height | Measure |
|---|---|---:|---:|---:|
| Display | `clamp(2.5rem, 7vw, 5.5rem)` | 600 | 0.98–1.05 | 12–18ch |
| H1 | `clamp(2.25rem, 5vw, 4.5rem)` | 600 | 1.0–1.08 | 18ch |
| H2 | `clamp(1.75rem, 3.5vw, 3rem)` | 600 | 1.08–1.15 | 24ch |
| H3 | `clamp(1.375rem, 2vw, 1.75rem)` | 600 | 1.2 | 30ch |
| Lead | `clamp(1.125rem, 1.5vw, 1.375rem)` | 400 | 1.55 | 55ch |
| Body | `1rem` | 400 | 1.65 | 68ch |
| Small | `0.875rem` | 400/500 | 1.5 | 68ch |
| Eyebrow/label | `0.8125rem` | 600 | 1.3 | n/a |

Short headings may use `text-wrap: balance` as progressive enhancement. Natural wrapping must remain readable; do not hardcode line breaks or blanket nonbreaking spaces. Prices use tabular figures. Body copy is never below 16 px; 14 px is reserved for supplemental text.

## 6. Spacing, sizing, and layout

### Primitive spacing scale

`0, 0.25rem, 0.5rem, 0.75rem, 1rem, 1.5rem, 2rem, 3rem, 4rem, 6rem, 8rem`

Name as `space-0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32`. Semantic aliases:

- `space-control-gap`: 0.75rem
- `space-card`: 1.25rem mobile / 1.5rem desktop
- `space-section-sm`: clamp(3rem, 6vw, 5rem)
- `space-section`: clamp(4.5rem, 9vw, 8rem)
- `space-section-lg`: clamp(6rem, 12vw, 10rem)

### Breakpoints and verification widths

Tailwind’s existing mobile-first breakpoints are used unless implementation proves a content-driven exception. Required manual verification widths are 375, 768, 1024, and 1440 CSS px, plus landscape for dense configurator and navigation states.

### Containers and grids

| Context | Maximum width | Gutters | Grid |
|---|---:|---|---|
| Reading copy | 68ch | 20 px mobile, 32 px tablet | 1 column |
| Standard page | 80rem | 20 / 32 / 48 px | 4 mobile, 8 tablet, 12 desktop conceptual columns |
| Wide media | 90rem | 20 / 32 / 48 px | 12 desktop columns |
| Configurator | 80rem | 16 / 24 / 40 px | 1 column <1024; 7/5 form-preview split ≥1024 |

No fixed-width page structure. Grid/flex children containing prose use `min-width: 0`; long URLs use `overflow-wrap: anywhere`. Meaningful text wraps instead of truncating.

### Aspect ratios

- Homepage/property hero: `4:5` mobile, `16:9` or `3:2` desktop using `<picture>`/Astro image crops.
- Property card: `4:3`.
- Room/accommodation card: `3:2`.
- Gallery landscape: `3:2`; portrait detail: `4:5`.
- Logo: intrinsic ratio, never cropped.
- Social preview: `1.91:1` with a dedicated approved crop.

Images use focal-position metadata when one asset must serve multiple crops. Never stretch an image to satisfy the ratio.

## 7. Shape, border, shadow, icon, and layer tokens

### Radius

- `radius-xs`: 2 px — fine tags/dividers
- `radius-sm`: 6 px — controls in Urban Modern
- `radius-md`: 10 px — standard controls/cards
- `radius-lg`: 16 px — selected Cozy Escape media/surfaces
- `radius-pill`: 999 px — status chips only, not general cards/buttons

### Borders and shadows

- Standard border: 1 px semantic border.
- Strong/selected border: 2 px without changing outer layout size.
- Shadows: none for most cards; `shadow-sm` for raised navigation or floating preview only; `shadow-md` reserved for modal/sheet.
- Never use glow or multiple decorative shadows.

### Icons

Use one approved SVG outline family or project-local SVG set with consistent 1.5–2 px stroke. Do not add an icon package without approval. Decorative icons beside text use `aria-hidden="true"`; icon-only controls receive an accessible name and state. Primary control hit areas are at least 44×44 CSS px.

### Z-index

- `base`: 0
- `raised`: 10
- `sticky`: 20
- `navigation`: 30
- `overlay`: 40
- `modal`: 50
- `toast/status`: 60

Sticky elements reserve space and never cover focused content.

## 8. Component language

### Buttons and links

Variants: `primary`, `secondary`, `outline`, `text`, `danger`. Sizes: `default` (minimum 44 px high), `large` (48 px), and `icon` (44×44 px). Only one primary action appears in a local decision region.

Every variant defines default, hover, active, focus-visible, disabled, and loading/busy behavior. Hover never carries unique information. Pressed feedback changes color/border/shadow without moving surrounding layout.

### Cards

Use cards only when content is a distinct object or choice. Variants:

- `property`: image, demo/live label, name, summary, text link.
- `service`: package name, fit, inclusions, exclusions, provisional price, CTA.
- `choice`: native radio/checkbox input with a large label target and explicit selected text/icon/border.
- `fact`: compact definition list item; avoid wrapping every fact in a raised surface.

Within one grid, cards use consistent image ratios and aligned content zones; text may wrap and cards may grow rather than truncate.

### Forms

- Persistent visible label, optional marker, helper text, and associated error.
- Input minimum height 48 px on mobile; textarea minimum 8 visible lines for manual brief fallback.
- Default, hover, focus, filled, disabled, read-only, error, and success states are visually and semantically distinct.
- Use native radio, checkbox, select, button, and details/summary when they meet the need.
- Validate on blur/step transition. Do not show an error before a user has had a reasonable chance to answer.

### Navigation

- Studio desktop: wordmark, Home, Portfolio, Services, Customize, About, FAQs, and one inquiry CTA. If width becomes crowded, move lower-priority About/FAQs into a predictable secondary menu rather than shrinking targets.
- Client template desktop: Overview, Stay/Properties, Amenities, Rates, Location, Rules, Contact, based only on enabled sections.
- Mobile: labeled menu button; full-width panel in DOM order; visible current page; Escape and close button; focus restoration.

### Status and badges

Use sentence-case labels: “Fictional demonstration,” “Proposed price,” “Selected,” “Optional,” and “External link.” Do not communicate status by color alone.

### Gallery

Prefer an accessible grid with a native-link full-size view. If a dialog/lightbox is implemented later, it must trap focus, close with Escape and a labeled button, restore focus, announce position, and provide previous/next controls. Swipe is supplemental, never required.

### Accordion

Use native `details/summary` for FAQs and rules when styling and browser behavior are sufficient. Keep question text visible, expose expanded state natively, and avoid collapsing content needed for basic comprehension merely for visual neatness.

### Configurator stepper and preview

- Text says “Step 2 of 5 — Brand”; visual progress supplements it.
- Completed/current/upcoming states include text or icon plus color.
- Back remains available after the first step; Next names the destination where useful.
- Preview includes a persistent “Illustrative preview” label and representative placeholder copy, never fabricated property data.
- At ≥1024 px the preview may be sticky only if it never obscures focus and its height fits; otherwise it remains in flow.

### Feedback

Clipboard feedback appears next to the copy control and in one `role="status"`/polite live region. Errors use clear recovery language. No transient toast is the only record of a failure.

## 9. Motion

Motion communicates a state change; it does not decorate page entry.

- `duration-instant`: 0 ms for immediate semantic state.
- `duration-fast`: 120 ms for color/press feedback.
- `duration-base`: 180 ms for hover/focus-adjacent transitions.
- `duration-slow`: 240 ms for menu/accordion disclosure when animation is used.
- `ease-out`: decelerating arrival; `ease-in`: faster departure.

Animate `opacity` and `transform` only, never height/width when it causes layout thrash. Avoid parallax, scroll scrubbing, auto-rotation, and staggered reveal systems in release 1. Under `prefers-reduced-motion: reduce`, remove nonessential transitions and present final content immediately. Correctness never depends on `transitionend`/`animationend`.

## 10. Accessibility contract

- Normal text ≥4.5:1; large text and meaningful non-text UI ≥3:1.
- Focus ring at least 2 px with offset and ≥3:1 against adjacent colors.
- Semantic HTML precedes ARIA. No positive `tabindex`.
- Skip link, landmarks, logical source/heading order, unique page title, and one primary `h1`.
- Controls work with keyboard, touch, and a single pointer; no hover/swipe/drag-only behavior.
- Focus is not obscured by sticky UI. Route/step changes move focus only when needed for orientation or error recovery.
- Images have useful alt text based on purpose; captions do not duplicate alt text unnecessarily.
- Forms retain inline errors; multi-error transitions focus a linked summary.
- Browser zoom is never disabled; layouts reflow at 200% zoom and enlarged text.
- External platform marks use official approved assets and accessible labels.

## 11. Tailwind CSS 4 token example

Use CSS-first configuration in `src/styles/global.css`; do not add a legacy `tailwind.config` solely for tokens.

```css
@import "tailwindcss";

/* Primitive values exposed as Tailwind theme utilities where useful. */
@theme {
  --color-studio-ivory-50: #fbf8f1;
  --color-studio-sand-100: #f1eadf;
  --color-studio-sand-300: #d7c9b7;
  --color-studio-ink-800: #1f2a24;
  --color-studio-clay-700: #a14d2b;
  --color-studio-clay-800: #833c22;
  --font-display: ui-serif, Georgia, Cambria, "Times New Roman", serif;
  --font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --breakpoint-sm: 40rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem;
  --breakpoint-xl: 80rem;
}

:root {
  /* Semantic */
  --color-background: var(--color-studio-ivory-50);
  --color-surface: #ffffff;
  --color-text: var(--color-studio-ink-800);
  --color-border: var(--color-studio-sand-300);
  --color-accent: var(--color-studio-clay-700);
  --color-accent-hover: var(--color-studio-clay-800);
  --color-on-accent: #ffffff;
  --color-focus: var(--color-studio-ink-800);
  --space-section: clamp(4.5rem, 9vw, 8rem);

  /* Component */
  --button-primary-bg: var(--color-accent);
  --button-primary-bg-hover: var(--color-accent-hover);
  --button-primary-text: var(--color-on-accent);
  --control-radius: 0.625rem;
  --card-border: var(--color-border);
}
```

Theme records for client directions should set semantic custom properties on a site root (for example `data-theme="coastal-luxury"`). Component markup consumes semantic/component variables; it must not branch on raw brand colors or dynamically construct Tailwind class names.

## 12. Imagery and asset governance

- Prioritize owner-supplied property photography with written publication approval.
- Record source, creator, license, download date, restrictions, attribution, client approval, and approved crops in an asset register.
- No scraping from Airbnb, Facebook, booking platforms, competitors, or search results.
- Photography should be truthful: natural color, straight architecture, no compositing that invents amenities or views.
- Show exterior/context, primary accommodation, sleeping configuration, bathroom, shared spaces, signature amenity, and access/location cues as available and approved.
- Demo imagery must be licensed for commercial web use and cannot imply a real bookable property.

## 13. Design review checklist

### Flagship visual gate

Before building a page family, implement one representative single-property flagship page using real component boundaries and approved fictional content. Capture at minimum a 375 px mobile screenshot and a 1440 px desktop screenshot, plus focused crops for navigation and critical controls. Review the rendered result—not only tokens or mockups—for spacing, typography, image crops, alignment, hierarchy, responsive behavior, keyboard focus, and measured contrast. Record changes and owner approval before expanding the design to the remaining template or Studio pages.

- Direction and palette use approved token assignments.
- Each direction visibly changes typography, rhythm, crop treatment, and surfaces in addition to color.
- Visual hierarchy still works in grayscale and without imagery.
- One primary action per page/decision region.
- Card grids share ratio and rhythm without truncating meaningful copy.
- 375/768/1024/1440 widths and landscape have no overflow or sticky overlap.
- Keyboard order follows visual/source order; focus is visible and unobscured.
- Contrast pairs are measured, not inferred.
- Reduced-motion mode retains all content and state.
- Demo/provisional/external statuses are explicit in visible text.
- No unapproved logo, font, photo, claim, rate, review, or platform mark is used.
