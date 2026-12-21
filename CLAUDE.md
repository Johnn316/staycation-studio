@AGENTS.md

# Staycation Studio: Claude context

AGENTS.md (imported above) holds the binding rules. This file only summarizes current state.

## Purpose
A web-design service for Philippine staycation, condo-rental, and private-resort owners, presented by "John 316". The site sells customized, fully static property websites. Fictional sample sites show each design direction. A planned browser-only React configurator will produce a brief that visitors copy into Messenger.

## Stack
Astro 7.4 (static output), React 19 via @astrojs/react (installed, **not used yet**), Tailwind CSS 4 via @tailwindcss/vite (CSS-first, no config file), strict TypeScript. Requires Node >= 22.23.4. Dev: `npm run dev` (or `npx astro dev --background` per AGENTS.md). Build: `npm run build`. Type check: `npm run check` (`astro check`, via the devDependencies `@astrojs/check` 0.9.12 and `typescript` 6.0.3; TypeScript 7 is outside `@astrojs/check`'s supported range). Run it with the build after any code change. Never run bare `npx tsc` in this project: it skips `.astro` files, and before TypeScript was installed locally it fetched an unrelated npm package named `tsc`. No test or lint tooling is configured.

## Structure
- `src/pages/index.astro`: Studio homepage, the showroom (word-swap hero, sample gallery, "What every site includes", developer, process, pricing, FAQ, contact).
- `src/pages/designs/condo-apartment/`: NOIR Residence, a six-page fictional sample site (`index`, `residence`, `gallery`, `amenities-rates`, `location`, `inquire`).
- `src/pages/designs/resort-villa/`: Tide House, a six-page fictional sample site (`index`, `villas`, `gallery`, `amenities-rates`, `location`, `inquire`), with `TideLayout`, `src/components/property/tide/`, `src/styles/tide.css` and `src/data/demo/tide-house.ts`.
- `src/pages/designs/staycation-house/`: Weekend Home, a six-page fictional sample site (`index`, `the-house`, `gallery`, `amenities-rates`, `location`, `inquire`), with `WeekendLayout`, `src/components/property/weekend/`, `src/styles/weekend.css` and `src/data/demo/weekend-home.ts`.
- `src/layouts/`: `StudioLayout` (homepage), `NoirLayout` (NOIR demo, adds `noir.css`), `PrototypeLayout` (**orphaned**: the old Casa Amihan prototype; no page uses it). Every layout sets `noindex`.
- `src/components/studio/`: Studio header/footer/mark/social links; the showroom parts `HomeHero` (word-swap hero with property-type selector), `ShowroomGallery` (full-page screenshot cards with hover/focus scroll-through and a touch peek) and `StudioIncludes` (feature grid).
- `src/components/property/sample-site/SampleSiteBar.astro` + `src/data/demo/sample-site.ts`: shared frame for every sample site (page ids, "Fictional sample · Back to showroom" bar).
- `src/components/property/noir/`: NOIR header/footer, hero slideshow, page header, page links, gallery + lightbox, and section parts.
- `src/components/property/prototype/`: **orphaned** Casa Amihan components.
- `src/data/studio/home.ts`: homepage copy, typed. `src/data/studio/showroom.ts`: the three samples' full-page screenshots (`src/assets/studio/showroom/`, `SS-SC-009` to `011`), tags and card layout, the hero samples (`showroomHeroSamples`: word, first-screen capture `SS-SC-012` to `014`, backdrop photo), the feature grid, the developer photo (`SS-PH-004`) and the proof-line placeholder; copy marked `draft` awaits owner approval. `src/data/demo/noir-residence.ts`: NOIR pages, approved fictional content and photo records. `src/data/demo/casa-amihan.ts`: orphaned.
- `src/styles/global.css`: Tailwind `@theme` primitives (`studio-*` colours, `font-studio-*`, `text-studio-*` type scale), the `.studio-document` semantic layer, and `studio-*` component classes. It still holds the orphaned `amihan-*` tokens. Studio fonts (Newsreader, Hanken Grotesk via `@fontsource-variable`) are imported in `StudioLayout` only. `src/styles/noir.css`: NOIR tokens and styles; NOIR fonts (Instrument Serif, Instrument Sans) are imported in `NoirLayout`.
- `src/assets/`: Unsplash photos, all recorded in `docs/ASSET_REGISTER.md`.
- `docs/`: planning docs. `artifacts/`: Codex screenshot and validation evidence per batch (not part of the build).
- `.claude/skills/new-sample-site/`: the process for building (or running a design lab for) a sample site. Use it for every later site. Its "Quality bar: Tide House" section is the owner's standard for all future sites (2026-12-15).
- `.agents/skills/`: Codex design skills. Per AGENTS.md, do not run their scripts unless asked.
- `StaycationStudio-Planning.zip`: an older snapshot of 5 docs plus AGENTS.md. `docs/` supersedes it. It is gitignored.

## Design direction
Studio homepage uses **Direction A, "refined editorial"** (adopted 2026-12-12; spec in `docs/DESIGN_SYSTEM.md`, "Studio homepage design system"): Newsreader serif + Hanken Grotesk, paper/ink/pine palette with a single brass accent, 2px radius, no pill action buttons (pill tags and the hero selector allowed since 2026-12-21), sentence-case labels, no fake social proof. Use the semantic `--studio-*` tokens in components, never raw hex. Plus Jakarta Sans was not adopted. There are three samples, each a standalone branded site: Condo & Apartment → NOIR Residence (`/designs/condo-apartment/`), Resort & Villa → Tide House (`/designs/resort-villa/`), Staycation House → Weekend Home (`/designs/staycation-house/`). Older planning docs call the directions Urban Modern, Coastal Luxury, and Cozy Escape. NOIR uses "After dark" (chosen 2026-12-14 via the NOIR lab; spec in `docs/DESIGN_SYSTEM.md`, "NOIR Residence design system"): Instrument Serif + Instrument Sans, night/charcoal/smoke surfaces, mist text, one champagne accent, `--noir-*` tokens scoped to `.noir-document`. Tide House uses "Immersive" (chosen 2026-12-14 via the Tide House lab; spec in `docs/DESIGN_SYSTEM.md`, "Tide House design system"): Cormorant + Karla, limestone cards over full-screen photos, bark and lagoon; rich but slow motion. Its six-page site is built (2026-12-14), with `--tide-*` tokens scoped to `.tide-document`; reference screenshots in `artifacts/tide-house/`. Weekend Home uses "Who's Coming" (chosen 2026-12-15 via the Weekend Home lab; spec in `docs/DESIGN_SYSTEM.md`, "Weekend Home design system"): Caprasimo + DM Sans, butter and navy with one cobalt accent, pill buttons, a guest counter on Home and a drawn cutaway house as the room explorer; `--wh-*` tokens scoped to `.weekend-document`. It must read as a house, never a pool villa, and the photographed property is never named or located. Every demo must carry a fictional-sample disclosure.

## Current status (as of 2026-12-20)
- The homepage is the showroom (gallery since 2026-12-21, replacing the 2026-12-20 device showcase because device frames read as app marketing; record in `docs/DESIGN_SYSTEM.md`): a word-swap hero ("Your condo / resort / house deserves its own website.": every 4 s the word, the sample's photo and palette and a floating screenshot change; a Condo / Resort / House selector stops it, plus a pause control; chosen 2026-12-21 via the hero lab); a gallery of full-page screenshots on tinted stages (a soft wash of each sample's colour, chosen via the card lab; Tide House full width, then NOIR and Weekend Home); on hover or focus the window lifts, holds on the hero for 0.8 s, then scrolls through; it peeks once on touch; pill tags instead of descriptions; a six-item "What every site includes" grid; the pine developer band shows the owner's photo and keeps a marked proof-line placeholder. Numbered process and pricing panel unchanged. Reference screenshots: `artifacts/homepage-a/`. Re-capture the full-page `SS-SC-*` screenshots (1440 wide, reduced motion, after images decode) when a sample's home page changes. Pricing, the contact destination, and social URLs are deliberately empty until the owner approves them.
- NOIR Residence is built as six pages with owner-approved fictional content (approval recorded 2026-12-12 in `docs/CONDO_CONTENT_CHECKLIST.md`). It uses the "After dark" design; reference screenshots in `artifacts/noir-c/`.
- All three samples are live on the homepage: each gallery card links to its site (the site name is the link; the whole card is clickable).
- Tide House is built as six pages with owner-approved fictional content (approval recorded 2026-12-14 in `docs/TIDE_HOUSE_CONTENT_CHECKLIST.md`); "Immersive" design, photos assigned through `tidePhotoSlots`.
- Weekend Home is built as six pages with owner-approved fictional content, including the pet policy (approval recorded 2026-12-15 in `docs/WEEKEND_HOME_CONTENT_CHECKLIST.md`); interim photos assigned through `weekendPhotoSlots`; reference screenshots in `artifacts/weekend-home/`.
- Not started: `/designs/` index, Services/Process/About/FAQs/Contact pages, and the React configurator (`/customize/`).
- `npm run build` passes (19 pages); `npm run check` reports 0 errors, 0 warnings, 0 hints (80 files).

## Known issues
- `/designs/` returns 404 (no index page yet).
- NOIR's "Talk to Staycation Studio" CTA goes to `/#contact`, which has no real contact channel yet.
- The asset IDs `NOIR-PH-00x` mean different things in `CONDO_PHOTOGRAPHY_PLAN.md` (shot list) and `ASSET_REGISTER.md` (actual files).
- Casa Amihan code (`PrototypeLayout`, `property/prototype/*`, `casa-amihan.ts`, `amihan-*` tokens) is orphaned. Per the pivot doc it is kept on purpose until the owner decides.
- `noindex` on `StudioLayout` must be removed before launch.
- Browser 404s and a `FailedToLoadModuleSSR` error were reported but could not be reproduced on a clean dev start. Suspected cause: a stale tab or HMR referencing modules that were renamed or deleted during Codex sessions.
