---
name: new-sample-site
description: Build (or rebuild the look of) one of Staycation Studio's fictional sample websites, such as Tide House (/designs/resort-villa/) or Weekend Home (/designs/staycation-house/), or run a design lab for an existing one like NOIR Residence. Use when the owner asks to start, design, lab, restyle, or finish a sample site, or to wire a sample into the homepage showroom.
---

# New sample site

Each sample is a complete standalone website for a fictional property, with its own brand, header, nav, footer and six pages. The Studio homepage is the showroom that links into them. Tide House (`/designs/resort-villa/`) is the quality standard and the reference implementation: copy its structure and finish, never its look (see "Quality bar").

Binding rules live in `AGENTS.md`; read it first. This skill only adds the sample-site process. Key gates from AGENTS.md that apply here: no new dependencies (including font packages) without explicit approval, no invented facts without an approved fictional fact sheet, no commits unless asked, and verify at 375, 768, 1024 and 1440.

## Sites and routes

| Showroom card | Site | Route family | Data | Components | Styles | Layout |
|---|---|---|---|---|---|---|
| Condo & Apartment | NOIR Residence | `/designs/condo-apartment/` | `src/data/demo/noir-residence.ts` | `src/components/property/noir/` | `src/styles/noir.css` | `src/layouts/NoirLayout.astro` |
| Resort & Villa | Tide House | `/designs/resort-villa/` | `src/data/demo/tide-house.ts` | `src/components/property/tide/` | `src/styles/tide.css` | `src/layouts/TideLayout.astro` |
| Staycation House | Weekend Home | `/designs/staycation-house/` | `src/data/demo/weekend-home.ts` | `src/components/property/weekend/` | `src/styles/weekend.css` | `src/layouts/WeekendLayout.astro` |

Shared by all samples (do not fork): `src/data/demo/sample-site.ts` (page ids, `SampleSitePage` type, sample frame copy) and `src/components/property/sample-site/SampleSiteBar.astro`.

## Quality bar: Tide House

Owner decision, 2026-12-15: Tide House (`/designs/resort-villa/`) is the quality standard for every future site, sample or client. Match its **principles and finish, never its look**: each site still needs its own typefaces, palette, voice and section rhythm. A site is not done until every line below is true, or the owner has approved the exception.

1. **Photo first, text on solid.** Home opens with a full-screen photo and a solid card holding the `h1`, one line of plain facts, one primary action and one quiet link. Text never sits on a raw photo, anywhere; a header floating over a photo gets a scrim measured against a white pixel (4.5:1 or better).
2. **Photo and solid sections alternate.** Never two full-bleed photos back to back. Before adding a section, check what sits above and below it.
3. **The basics come early.** Full-screen photo hero with a peek of the facts band at the bottom of the first screen; property types with "from" prices as the first solid section after it.
4. **Slow, deliberate motion that fails open.** Few effects, long and calm, no bounce. Set the pace in the brief: Tide House uses 0.9 to 1.4 s reveals and a 1.6 to 2.6 s crossfade; NOIR stays at 320 ms. Content is visible by default and hidden only under a class the head script adds; anything on screen at load, scrolled past or focused is revealed; a failsafe removes the class if the script never finishes. Under `prefers-reduced-motion` everything shows its final state at once. Anything that auto-advances has a pause control.
5. **Honest testimonials.** The labelled template in "Testimonials" below; real, permitted reviews on client sites.
6. **Photos live in the data file.** Records plus named slots (`tidePhotos`, `tidePhotoSlots`), so a new photo set is a data-only change. No photo appears more than twice on a page, and full-screen slots take wide or room photos, not close-ups.
7. **The review loop.** Build, run `/design-critique` on Home at 360 and 1440, fix, then re-critique. Repeat until only issues that need the owner (usually photography) are left, and report those plainly.

### Lessons learned (NOIR and Tide House)

Design:
- One accent colour, used for actions only. Labels, prices and decoration use the neutrals.
- No text-only inner headers. Every inner page opens with a relevant photo; NOIR's had to be added afterwards.
- Use a single-shoot photo set. Stock from several properties makes one resort look like three, and no layout hides it. Brief: 3 unit exteriors, 2 wide views, 1 bedroom, 2 details.
- Look at the photo, not its filename: "thatched-villas" is mostly a modern white villa.
- Placeholder or secondary content must weigh less than the page's one real action.
- A control looks the same everywhere on a site (one pause button style, one position).
- Don't underline what isn't a link; use a tag for labels such as "sample".
- Count grid items against columns at every breakpoint so no row ends with an orphan.

Build:
- Never put `clip-path` on the element an IntersectionObserver watches: fully clipped, it never counts as intersecting and stays hidden. Clip the `img` inside it.
- Test reveals in real time with real scrolling. Screenshots that force the final state hide this kind of bug.
- Wrap reset selectors in `:where()`, or they override component styles.
- Subtract the sample bar's height from a full-screen hero, or its card falls below the fold on phones.
- Stack crossfading slides in one grid cell so the height never jumps, and make inactive slides `inert`.
- In a lightbox, load the current photo and its neighbours eagerly, or it opens blank.
- Delete superseded screenshots before committing.

## Process

Work in this order and stop at each **owner gate** for an answer.

### 1. Brief and brand

Write a short brief in chat: property type, guest audience, the feeling the site should give, and what makes it different from the other samples (they must not look alike, and none may look like the Studio's own Direction A).

Propose: site name, wordmark idea (typographic, no invented logo), voice in two or three adjectives.

**Owner gate:** confirm the name and brief.

### 2. Design lab (three directions)

1. Build three directions at `/lab/<slug>/a/`, `/b/`, `/c/` with a throwaway `LabLayout`, all using the same draft content and photos. Each direction needs a real typeface pairing (max two families, open licence, self-hosted via `@fontsource-variable`), a palette of 4 to 6 named colours with one accent, its own section rhythm, and the square or 2 to 4 px radius rule unless the brief says otherwise.
2. **Owner gate before installing fonts:** list the font packages, licences and versions, and ask. Record them in `docs/ASSET_REGISTER.md` as lab-only.
3. Check every text colour pair against WCAG AA with real numbers; fix failures before showing.
4. Screenshot each direction at 1440 and 360 into `artifacts/lab-<slug>/`. Show the owner one line per direction plus fonts and colours.
5. **Owner gate:** the owner picks a direction.
6. Delete the lab pages and `LabLayout`, uninstall the unchosen fonts, delete `artifacts/lab-<slug>/` unless told to keep it, and record the decision as text (three directions, fonts, palettes, what was chosen, and the rationale labelled as either the owner's words or your assessment) in `docs/DESIGN_SYSTEM.md` under a section for that sample.

### 3. Photography

- Source licensed photos only (Unsplash or owner-supplied). Never scrape booking platforms or competitor listings.
- Register every photo in `docs/ASSET_REGISTER.md` before use: ID (`TIDE-PH-001` style), source URL, creator, licence, download date, usage, and focal point.
- Photo records live in the site's data file using the `TidePhotoAsset` shape (id, slug, src, alt, caption, credit, sourceUrl, focalPoint, contentStatus), and a slots object assigns them to places on the site. Alt text describes what is visible, not marketing claims.

### 4. Fact sheet and data

1. Draft a fictional fact sheet as a table: unit or property, guests and beds, rates (PHP, per night, occupancy covered, extras), deposit and payment, check-in and check-out, cancellation, amenities, house rules, generic location wording.
2. **Owner gate:** the owner approves or edits it. Record the approval with the date in a content checklist for the site (see `docs/CONDO_CONTENT_CHECKLIST.md`), with content class `portfolio-fictional` and item status `approved-fictional`.
3. Put all copy in the typed data file: a `pages` array that `satisfies readonly SampleSitePage[]`, a `get<Site>Page(id)` helper, page headers, and per-page content. Components render data; they do not hold copy.

Content rules (from AGENTS.md and the NOIR checklist):
- Use only facts in the approved sheet. No real-looking reviews or ratings (see Testimonials below), no awards, superlatives, named nearby places, travel times, maps or addresses. Say the exact address is shared after booking.
- Show "Sample rates for illustration." under any rates.
- No internal or spec language ("pending", "unpublished", "this structure can hold", "not verified"). The one exception is the labelled testimonial template below.
- No working booking or chat. Inquiry pages show clearly labelled, non-clickable example channels and one real action: "Talk to Staycation Studio" (`/#contact`).

Testimonials (owner rule, 2026-12-15):
- **Every sample gets a testimonials section**, designed in that site's own style, on Home (before the inner-page links) and optionally a smaller version on the property page.
- **Fictional samples use labelled template content only.** Three slides showing three layouts: a short quote, a longer quote, and a quote with a star rating. The quote text describes the slot (e.g. "Your guests' best review appears here, pulled from Google or Facebook with their permission."), the credit is a placeholder ("— Guest name · Google review"), and a visible "Review layout · sample" label sits on the section. Never write a realistic review, invent a reviewer name, show an aggregate score, or use a platform logo. The star slide shows five outline (empty) stars and the visible text "Star rating from the source review"; never a filled star row or a numeric rating, because that would assert a rating the property never received.
- **Client sites use real reviews only**: the exact wording, posted by the guest, published with their permission, credited by first name and source only (e.g. "Ana · Google review"). Record provenance and permission in the content checklist. No permitted reviews means no section.
- Content lives in the site's data file as a `SampleReviewSet` (`src/data/demo/sample-site.ts`). Behaviour comes from the shared `src/components/property/sample-site/review-carousel.ts`. Don't fork it: it handles pause, arrows, dots, arrow keys, inert inactive slides, polite announcements, an 8 s minimum autoplay, and no autoplay under reduced motion. Each site supplies only its markup and styles.
- Record the section in the site's content checklist.

### 5. Layout and components

- One layout per site that renders, in order: skip link, `<SampleSiteBar />`, site header, `<main id="main-content">`, site footer. It takes a `page` id and reads title and description from the pages array. Keep `noindex`.
- Header: wordmark links to the site's home; nav lists the inner pages with `aria-current="page"` and a visible current-page marker; the mobile menu closes on Escape and returns focus.
- Footer: wordmark, the fictional notice from `sampleSiteFrame`, links to all six pages, and the "Back to showroom" link.
- Site tokens are scoped to the site's root class (like `.noir-document`) so they never leak into the Studio or other samples. Focus rings must be visible on both light and dark sections (do not rely on `currentColor` next to filled buttons).
- Motion: follow quality bar item 4, at the pace agreed in the brief. Animate `transform` and `opacity` (plus `clip-path` for image wipes), native CSS and browser APIs first. Carousels need pause controls and never auto-advance faster than every 8 s.

### 6. Pages

Create six route files under `src/pages/designs/<slug>/`, adapting labels to the property type:

| Page id | File | Typical label | Content |
|---|---|---|---|
| `home` | `index.astro` | Home | Hero with photography, short overview with key facts, testimonials section, links to the inner pages |
| `property` | `residence.astro` / `villa.astro` / `home.astro` | The Residence, The Villa, Our Home | Facts list, spaces, photos |
| `gallery` | `gallery.astro` | Gallery | All photos in a filled grid, lightbox, photo credits |
| `amenities-rates` | `amenities-rates.astro` | Amenities & Rates | Amenity groups, rates with the sample note, house rules, booking terms |
| `location` | `location.astro` | Location | Generic area wording and arrival steps |
| `inquire` | `inquire.astro` | Inquire | FAQ, what to include, example channels, Studio CTA |

Every inner page starts with a page header containing the page's single `h1`.

### 7. Showroom wiring

- In `src/data/studio/home.ts`, set the design's `availability` to `{ status: 'live', href: '/designs/<slug>/', siteName: '<Site name>' }`. Until the site exists it stays `{ status: 'coming-soon' }`, which cannot link anywhere.
- Add the site to `showroomSamples` in `src/data/studio/showroom.ts`, which feeds the homepage gallery: capture a full-page screenshot of its home page at 1440 px wide with `prefers-reduced-motion: reduce` (so reveals show their final state), wait for every `img.decode()` first, downscale to 1280 px wide WebP in `src/assets/studio/showroom/`, and register it as the next `SS-SC-*` in `docs/ASSET_REGISTER.md`. Give it three short tags (category, signature idea, page count), a `layout` (`wide` or `half`; keep the grid free of orphans), a colour token `--studio-mat-<key>` in `global.css`, and a `.work--<key>` rule in `ShowroomGallery.astro` setting `--mat` and its `--wash` strength (light colours need more). Tags are `draft` until the owner approves. The homepage hero (`showroomHeroSamples`) also needs a first-screen capture of the sample's Home (1440x900, reduced motion, 1200 px wide WebP, next `SS-SC-*`), its property-type word, its hero photo and a `--studio-sample-<key>` accent token; check the selector and the headline word still fit at 360 px.

### 8. QA

- Every item in "Quality bar: Tide House" is met, and the review loop has been run; list what is still failing.
- `npm run check` (astro check) reports 0 errors and 0 warnings. Never run bare `npx tsc` in this project: it skips `.astro` files, and before TypeScript was installed locally it fetched an unrelated npm package named `tsc`.
- `npm run build` passes and lists all six routes.
- Screenshots of every page at 360 and 1440 (disable smooth scroll and force instant scrolling first, or lazy images render blank). Check 375, 768 and 1024 as well.
- No horizontal overflow, no clipped text, no text under 14 px outside miniature previews, AA contrast measured, keyboard path through header, menu, gallery, testimonials carousel and FAQ, reduced motion respected, no console errors.
- Grep the built HTML in `dist/designs/<slug>/` for spec language and placeholder copy (the labelled testimonial template is the only allowed placeholder).

### 9. Docs and commits

Update in the same batch: `ASSET_REGISTER.md`, the site's content checklist, `DESIGN_SYSTEM.md` (the sample's section), `SITEMAP_AND_USER_FLOWS.md` if routes changed, and the project `CLAUDE.md` status. Only commit when the owner asks; suggested sequence: frame and structure, content, showroom wiring, docs.
