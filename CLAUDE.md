@AGENTS.md

# Staycation Studio: Claude context

AGENTS.md (imported above) holds the binding rules. This file only summarizes current state.

## Purpose
A web-design service for Philippine staycation, condo-rental, and private-resort owners, presented by "John 316". The site sells customized, fully static property websites. Fictional sample sites show each design direction. A planned browser-only React configurator will produce a brief that visitors copy into Messenger.

## Stack
Astro 7.4 (static output), React 19 via @astrojs/react (installed, **not used yet**), Tailwind CSS 4 via @tailwindcss/vite (CSS-first, no config file), strict TypeScript. Requires Node >= 22.23.4. Dev: `npm run dev` (or `npx astro dev --background` per AGENTS.md). Build: `npm run build`. No test or lint tooling is configured.

## Structure
- `src/pages/index.astro`: Studio homepage (hero carousel, developer, designs, process, pricing, FAQ, contact).
- `src/pages/designs/condo-apartment/index.astro`: NOIR Residence, the fictional condo demo.
- `src/layouts/`: `StudioLayout` (homepage), `NoirLayout` (NOIR demo, adds `noir.css`), `PrototypeLayout` (**orphaned**: the old Casa Amihan prototype; no page uses it). All three set `noindex`.
- `src/components/studio/`: Studio header/footer/mark/social links and `DesignPreview` → `MiniSitePreview` → `previews/{Condo,Resort,House}Preview`.
- `src/components/property/noir/`: NOIR header, hero slideshow, gallery + lightbox, and section parts.
- `src/components/property/prototype/`: **orphaned** Casa Amihan components.
- `src/data/studio/home.ts`: all homepage copy, typed. `src/data/demo/noir-residence.ts`: NOIR content and photo records. `src/data/demo/casa-amihan.ts`: orphaned.
- `src/styles/global.css`: Tailwind `@theme` primitives (`studio-*` colours, `font-studio-*`, `text-studio-*` type scale), the `.studio-document` semantic layer, and `studio-*` component classes. It still holds the orphaned `amihan-*` tokens. Studio fonts (Newsreader, Hanken Grotesk via `@fontsource-variable`) are imported in `StudioLayout` only. `src/styles/noir.css`: NOIR styles.
- `src/assets/`: Unsplash photos, all recorded in `docs/ASSET_REGISTER.md`.
- `docs/`: planning docs. `artifacts/`: Codex screenshot and validation evidence per batch (not part of the build).
- `.agents/skills/`: Codex design skills. Per AGENTS.md, do not run their scripts unless asked.
- `StaycationStudio-Planning.zip`: an older snapshot of 5 docs plus AGENTS.md. `docs/` supersedes it. It is gitignored.

## Design direction
Studio homepage uses **Direction A, "refined editorial"** (adopted 2026-12-12; spec in `docs/DESIGN_SYSTEM.md`, "Studio homepage design system"): Newsreader serif + Hanken Grotesk, paper/ink/pine palette with a single brass accent, 2px radius, no pills, sentence-case labels, no fake social proof. Use the semantic `--studio-*` tokens in components, never raw hex. Plus Jakarta Sans was not adopted. There are three sample directions, currently named Condo & Apartment, Resort & Villa, and Staycation House. The planning docs call them Urban Modern, Coastal Luxury, and Cozy Escape. NOIR uses "Quiet Luxury Minimalism": ink and warm-white tokens (see `docs/CONDO_FOUNDATION.md`). Every demo must carry a fictional-sample disclosure.

## Current status (as of 2026-12-12)
- The homepage is built in Direction A (split photo hero, pine developer band, numbered process, pricing panel over a photo). The hero carousel was removed. Reference screenshots: `artifacts/homepage-a/`. Pricing, the contact destination, and social URLs are deliberately empty until the owner approves them.
- The NOIR condo demo is built: a full single page with a hero slideshow, gallery/lightbox, and placeholder sections for facts that are not yet approved.
- Not started: the Resort & Villa and Staycation House demos, `/designs/` index, Services/Process/About/FAQs/Contact pages, and the React configurator (`/customize/`).
- `npm run build` passes (2 pages). The dev server starts cleanly.

## Known issues
- The homepage design cards have no links, so the NOIR demo is unreachable except by typing the URL. `/designs/` returns 404.
- The NOIR "Plan a site like this" CTA goes to `/#contact`, which has no real contact channel yet.
- The docs lag behind the code. `CONDO_FOUNDATION.md` says "no route authorized" and proposes `/designs/urban-modern/`. The pivot doc uses the Coastal/Urban/Cozy names. The asset IDs `NOIR-PH-00x` mean different things in `CONDO_PHOTOGRAPHY_PLAN.md` and `ASSET_REGISTER.md`.
- `noir-residence.ts` says the publishing status is "Fictional portfolio sample for review", but the docs classify NOIR as `internal-draft`.
- Casa Amihan code (`PrototypeLayout`, `property/prototype/*`, `casa-amihan.ts`, `amihan-*` tokens) is orphaned. Per the pivot doc it is kept on purpose until the owner decides.
- `noindex` on `StudioLayout` must be removed before launch.
- Browser 404s and a `FailedToLoadModuleSSR` error were reported but could not be reproduced on a clean dev start. Suspected cause: a stale tab or HMR referencing modules that were renamed or deleted during Codex sessions.
