# NOIR Residence — Photography Plan

Status: acquisition plan; no download authorized  
Current approved full-demo set: incomplete

## 1. Existing licensed condo image review

| Asset | Existing record | Suitable use | Limitations / unresolved approval |
|---|---|---|---|
| `SS-PH-001` (retired 2026-12-12, file deleted) | `src/assets/studio/previews/condo-apartment-the-prototype-unsplash.jpg`; The Prototype on Unsplash; Unsplash License; acquired 2026-11-11; `internal-use-approved` for the Studio’s fictional Urban Stay preview | Strong dark architectural mood; possible internal hero/living-area crop; usable wide and compact crops | Registered use is the Studio preview, not the full NOIR demo. It depicts one combined living/work area only and proves no property fact, amenity, location, capacity, or client relationship. Public portfolio reuse and NOIR-specific crops need owner approval. Avoid crops that foreground readable publication artwork or imply the visible laptop/workspace is supplied. |

The image aligns with Quiet Luxury Minimalism through charcoal surfaces, concrete texture, warm timber, controlled daylight, and precise geometry. It cannot provide a coherent full-property gallery by itself.

## 2. Required acquisition checklist

Use one coherent property or one transparently presented mood collection. Do not assemble unrelated spaces in a way that implies they belong to one real accommodation.

| ID | Space/category | Required shots | Preferred crops | Status |
|---|---|---|---|---|
| `NOIR-PH-001` | Hero / main living area | Clean architectural establishing view with useful negative space | Desktop `3:2` or `16:9`; mobile `4:5` focal crop | Candidate: `SS-PH-001`, reuse approval pending |
| `NOIR-PH-002` | Entry and circulation | Entry door, hall, access route, storage | `4:5` and `3:2` | `missing` |
| `NOIR-PH-003` | Living area | Wide view and seating/detail context | `3:2`; optional `1:1` detail | `missing` |
| `NOIR-PH-004` | Sleeping area | Full bed composition, circulation, windows, storage | `3:2` and `4:5` | `missing` |
| `NOIR-PH-005` | Kitchen | Full counter/equipment view and usable workspace | `3:2` | `missing` |
| `NOIR-PH-006` | Dining/work area | Table/workstation shown honestly | `4:3` or `4:5` | `missing` |
| `NOIR-PH-007` | Bathroom | Full room plus shower/fixtures; no misleading wide-angle distortion | `4:5` | `missing` |
| `NOIR-PH-008` | Balcony/view | Only if approved as part of the concept/property | `3:2` | `missing` |
| `NOIR-PH-009` | Building arrival/exterior | Building entrance and guest arrival context | `3:2` | `missing` |
| `NOIR-PH-010` | Building facilities | Pool, gym, lounge, lift, or parking only when guest access is approved | `3:2` and `4:3` | `missing` |
| `NOIR-PH-011` | Accessibility/safety | Step-free route, lift, doorway/access details, safety equipment | Documentary `4:3` | `missing` |
| `NOIR-PH-012` | Material details | Lighting, stone, timber, textiles; one or two supporting frames | `1:1` or `4:5` | `missing` |
| `NOIR-PH-013` | Neighborhood context | Approved streetscape/landmark without implying an address | `3:2` | `missing` |
| `NOIR-PH-014` | Social preview | Rights-cleared composition with visible fictional-demo context | Final `1200×630` | `missing` |

## 3. Coverage requirements

The final set should let a guest answer these questions visually:

- What does the complete unit look like, and how do spaces connect?
- Where will guests sleep, prepare food, dine, work, bathe, and store belongings?
- What daylight, privacy, view, and circulation conditions are visible?
- Which building facilities are actually available to guests?
- Are arrival, lift/stair access, parking, and accessibility limitations clear?
- Do photographs and written facts agree?

Do not rely on decorative close-ups in place of complete room coverage.

## 4. Art direction and capture standard

- Architectural, natural perspective; avoid extreme wide-angle distortion and heavy HDR.
- Controlled neutral grade: preserve charcoal detail, warm whites, stone, and timber without crushed shadows.
- Consistent daylight/white balance across the set. Use practical lighting only when it reflects normal guest conditions.
- Prepare spaces accurately; do not digitally add furniture, views, amenities, or dimensions.
- No recognizable guests, personal documents, vehicle plates, access codes, brand marks, artwork close-ups, or private screens without clearance.
- Favor horizontal establishing views plus selected portrait details. Reserve negative space intentionally; do not overlay essential text onto busy photography.
- Minimum source target: 3000px long edge for hero; 2400px for major gallery images; 1800px for supporting details.

## 5. Responsive delivery plan

- Approve focal points and separate mobile/desktop crops where one crop cannot serve both.
- Use Astro’s imported-image pipeline for responsive AVIF/WebP with appropriate fallback and intrinsic dimensions.
- Hero is not lazy-loaded when it is the LCP candidate; below-fold gallery images are lazy-loaded.
- Default gallery is a static CSS grid with logical source order. A lightbox or carousel requires a demonstrated need and separate accessibility review.
- Alt text states the visible room/content and relevant orientation; captions identify context without inventing amenities or property facts.

## 6. Rights and approval record for every asset

Record before import:

1. Asset ID and local filename.
2. Original source URL or owner-supplied provenance.
3. Creator and rights owner.
4. License/version and stored evidence.
5. Commercial web, portfolio, derivative crop, and fictional-concept permissions.
6. Property/model/artwork/trademark release requirements.
7. Attribution text and placement.
8. Acquisition date, dimensions, format, and file size.
9. Approved placement, crop, focal point, and alt-text intent.
10. Restrictions, expiry, reviewer, review date, and status.

Unknown rights fields keep an asset at `pending-license-review`. Public availability is not permission.

Suggested filenames: `noir-residence_{space}_{view}_{source}_{yyyymmdd}.{ext}` using lowercase kebab-case values within each segment.

## 7. Minimum set before the first visual build

For a photography-led representative page, approve at least:

- One hero/main living image with mobile and desktop crops.
- One sleeping-area image.
- One kitchen/dining image.
- One bathroom image.
- One arrival/building-context image.
- Two supporting detail/space images.

If only `SS-PH-001` is approved, the first build must remain a limited internal art-direction prototype. It must not present a complete gallery or imply that unseen spaces and facilities exist.
