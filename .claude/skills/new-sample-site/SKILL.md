---
name: new-sample-site
description: Build (or rebuild the look of) one of Staycation Studio's fictional sample websites, such as Tide House (/designs/resort-villa/) or Weekend Home (/designs/staycation-house/), or run a design lab for an existing one like NOIR Residence. Use when the owner asks to start, design, lab, restyle, or finish a sample site, or to wire a sample into the homepage showroom.
---

# New sample site

Each sample is a complete standalone website for a fictional property, with its own brand, header, nav, footer and six pages. The Studio homepage is the showroom that links into them. NOIR Residence (`/designs/condo-apartment/`) is the reference implementation: copy its structure, never its look.

Binding rules live in `AGENTS.md`; read it first. This skill only adds the sample-site process. Key gates from AGENTS.md that apply here: no new dependencies (including font packages) without explicit approval, no invented facts without an approved fictional fact sheet, no commits unless asked, and verify at 375, 768, 1024 and 1440.

## Sites and routes

| Showroom card | Site | Route family | Data | Components | Styles | Layout |
|---|---|---|---|---|---|---|
| Condo & Apartment | NOIR Residence | `/designs/condo-apartment/` | `src/data/demo/noir-residence.ts` | `src/components/property/noir/` | `src/styles/noir.css` | `src/layouts/NoirLayout.astro` |
| Resort & Villa | Tide House | `/designs/resort-villa/` | `src/data/demo/tide-house.ts` | `src/components/property/tide/` | `src/styles/tide.css` | `src/layouts/TideLayout.astro` |
| Staycation House | Weekend Home | `/designs/staycation-house/` | `src/data/demo/weekend-home.ts` | `src/components/property/weekend/` | `src/styles/weekend.css` | `src/layouts/WeekendLayout.astro` |

Shared by all samples (do not fork): `src/data/demo/sample-site.ts` (page ids, `SampleSitePage` type, sample frame copy) and `src/components/property/sample-site/SampleSiteBar.astro`.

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
- Photo records live in the site's data file using the NOIR `NoirPhotoAsset` shape (id, src, alt, caption, credit, sourceUrl, focalPoint, contentStatus). Alt text describes what is visible, not marketing claims.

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
- Motion: one considered moment at most, reveals of 320 ms or less, everything off under `prefers-reduced-motion`. Carousels need pause controls and never auto-advance faster than every 8 s. (Tide House is a recorded owner exception with rich, slow motion; see `docs/DESIGN_SYSTEM.md`.)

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
- Rebuild the card's miniature in `src/components/studio/previews/` so it matches the real site's home page (palette, wordmark, hero, one photo), using container-relative sizes like `CondoPreview.astro`. Update the `preview` copy in `home.ts`.

### 8. QA

- `npm run build` passes and lists all six routes.
- Screenshots of every page at 360 and 1440 (disable smooth scroll and force instant scrolling first, or lazy images render blank). Check 375, 768 and 1024 as well.
- No horizontal overflow, no clipped text, no text under 14 px outside miniature previews, AA contrast measured, keyboard path through header, menu, gallery, testimonials carousel and FAQ, reduced motion respected, no console errors.
- Grep the built HTML in `dist/designs/<slug>/` for spec language and placeholder copy (the labelled testimonial template is the only allowed placeholder).

### 9. Docs and commits

Update in the same batch: `ASSET_REGISTER.md`, the site's content checklist, `DESIGN_SYSTEM.md` (the sample's section), `SITEMAP_AND_USER_FLOWS.md` if routes changed, and the project `CLAUDE.md` status. Only commit when the owner asks; suggested sequence: frame and structure, content, showroom wiring, docs.
