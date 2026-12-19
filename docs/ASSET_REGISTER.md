# Casa Amihan — Asset Register

Status: Gate A working register
Content class: `internal-draft`
Register date: 2026-11-11

## 1. Register rules

- Casa Amihan is fictional and is not a real or bookable property.
- No asset is approved merely because it appears in this register.
- No property photograph has been downloaded, generated, fabricated, or selected for this task.
- Every photographic entry is `pending-source` until a candidate and its provenance exist.
- An asset may be used internally only after source, license, restrictions, and required releases are reviewed.
- Public portfolio use requires a separate `portfolio-use-approved` decision; internal approval is not enough.
- Airbnb, Facebook, booking-platform, competitor, and search-result images are prohibited without explicit documented rights.
- Photorealistic AI-generated property imagery is not approved for this Gate A prototype.
- Missing source or license evidence means the asset remains pending and must not enter the implementation.

## 2. Approval statuses

| Status | Meaning | Permitted use |
|---|---|---|
| `pending-source` | No candidate file/source has been selected | CSS/text placeholder only |
| `pending-license-review` | Candidate identified; rights evidence incomplete or unreviewed | No implementation use |
| `pending-owner-approval` | Project-authored text/token choice exists but the owner has not approved it | Internal review only; not a public claim/asset |
| `internal-use-approved` | Provenance and terms reviewed for controlled local prototype use | Internal visual prototype only |
| `portfolio-use-approved` | Public web/portfolio use, attribution, releases, crop, and context approved | Approved fictional portfolio build |
| `rejected` | Rights, quality, context, or brand requirements failed | No use; retain record of rejection |
| `not-required` | Requirement intentionally fulfilled without an external file | Use the documented CSS/text/system alternative |

Status promotion requires a named reviewer, date, and evidence link/path. Do not overwrite the history of a prior decision.

## 3. Required asset inventory

### 3.1 Photography and raster media

All entries in this section are pending. Descriptions define the visual job, not an existing property fact.

| Asset ID | Category | Intended placement | Required crops/aspect ratios | Recommended source master | Status | Can layout proceed while pending? |
|---|---|---|---|---|---|---|
| `CA-PH-001` | Hero architectural/context image | Hero media; likely LCP image | Mobile `4:5`; desktop `3:2` or `16:9`; dedicated focal point per crop | Coherent rights-cleared master, ≥3000 px long edge; alternate crop/source allowed when one image cannot serve both | `pending-source` | Yes — labeled Ivory/Sand CSS field |
| `CA-PH-002` | Primary editorial interior/architectural view | First large editorial image after concept copy | `3:2` landscape | ≥2400×1600 px | `pending-source` | Yes — aspect-ratio block |
| `CA-PH-003` | Secondary vertical architectural/detail view | Offset editorial composition | `4:5` portrait | ≥1600×2000 px | `pending-source` | Yes — aspect-ratio block |
| `CA-PH-004` | Material/detail image | Transitional detail between information sections | `4:3` or `1:1`, chosen after candidate review | ≥1800 px long edge | `pending-source` | Yes — CSS surface/divider can substitute internally |
| `CA-PH-005` | Gallery supporting image A | Gallery grid | `3:2` | ≥2400×1600 px | `pending-source` | Yes — labeled gallery placeholder |
| `CA-PH-006` | Gallery supporting image B | Gallery grid | `4:3` | ≥2000×1500 px | `pending-source` | Yes — labeled gallery placeholder |
| `CA-PH-007` | Gallery supporting image C | Gallery grid | `4:5` | ≥1600×2000 px | `pending-source` | Yes — labeled gallery placeholder |
| `CA-PH-008` | Social preview crop | Future Open Graph/social preview | `1.91:1`; final output 1200×630 px | Derived from a `portfolio-use-approved` image or separately licensed artwork | `pending-source` | No public metadata image; use no unapproved preview |

### 3.2 Brand, typography, and interface assets

| Asset ID | Category | Intended placement | Format/aspect | Source | License | Status | Notes |
|---|---|---|---|---|---|---|---|
| `CA-BR-001` | Casa Amihan text wordmark | Header, hero, footer | Live HTML text; no raster aspect | Project-authored name rendered with system CSS | No third-party asset | `pending-owner-approval` | Owner must approve name/public context; no logo file is needed for prototype |
| `CA-BR-002` | Fictional-demo disclosure copy | Notice bar, hero eyebrow, footer, metadata | Live HTML text | Project-authored copy | No third-party asset | `pending-owner-approval` | Exact wording requires owner approval |
| `CA-DS-001` | Coastal Luxury palette | Global prototype tokens | Ivory `#F5F0E8`; Sand `#D8C6A5`; Sage `#6C806C`; Charcoal `#292F2A` | Owner-proposed palette | No third-party asset | `pending-owner-approval` | Role-constrained contrast documented in flagship brief |
| `CA-TY-001` | Display typography | Wordmark, H1, section headings | System serif stack | User agent/system fonts | Subject to operating-system font licenses | `not-required` | No font download; visual metrics vary by OS |
| `CA-TY-002` | Body typography | Body, navigation, labels, controls | System sans stack | User agent/system fonts | Subject to operating-system font licenses | `not-required` | No font download |
| `CA-IC-001` | Interface icon set, if required | Menu/arrow/external-link controls | Project-local SVG, consistent 1.5–2 px stroke | Not selected | Pending source/license evidence | `pending-source` | Prefer visible text and native disclosure markers; do not add a package for prototype |
| `CA-FV-001` | Prototype favicon/mark | Browser tab only | SVG/ICO as approved | Not designed | Pending | `pending-source` | Existing project favicon may remain during internal review; must not imply a final Casa Amihan logo |

### 3.3 Explicitly excluded assets

| Category | Status | Reason |
|---|---|---|
| Review portraits, review cards, star-rating graphics | `rejected` | No real guests or reviews exist |
| Address, map screenshot, map pin, or directions graphic | `rejected` | Casa Amihan has no real location/address |
| Price cards, rate badges, availability calendar | `rejected` | No approved rates or availability exist |
| Booking-platform badges or “Book now” graphics | `rejected` | The demonstration is not bookable |
| Real-client logo or partner logo | `rejected` | Casa Amihan is not a client or partner |
| Property contact/social account graphics | `rejected` | No real property contact channels exist |
| Photorealistic AI property renders | `rejected` for Gate A | The task prohibits fabricated property photographs |

## 4. Photography sourcing requirements

### Acceptable candidate routes

- Owner-supplied or commissioned photography with written commercial-web and fictional-demo permission.
- A cohesive stock-photo collection whose license explicitly permits commercial web/portfolio use and the intended fictional concept context.
- Editorial architectural/detail imagery used as mood imagery only, when captions and layout do not imply all images depict one real Casa Amihan property.

### Candidate review questions

1. Does the license permit commercial portfolio use, derivative crops, responsive resizing, and indefinite web display?
2. Does it permit use in a fictional property concept without implying endorsement by the photographer, owner, architect, or depicted property?
3. Are property, artwork, trademark, and model releases required and available?
4. Does attribution have to appear near the image or in a credits section?
5. Can one coherent collection serve the page without assembling unrelated properties into a deceptive whole?
6. Are the resolution, crop flexibility, and color grade suitable for both 375 px and 1440 px compositions?
7. Does the image avoid inventing or implying an unapproved amenity, location, view, capacity, or accommodation type?

If any answer is unknown, status remains `pending-license-review`.

## 5. Required metadata fields per acquired asset

Every candidate asset must add a record using all applicable fields below.

```text
Asset ID:
Descriptive name:
Category:
Local file path:
Original source URL or owner-supplied provenance:
Creator/photographer:
Rights owner:
License name/version:
License evidence URL or stored document path:
Commercial web use permitted: yes/no/unknown
Portfolio use permitted: yes/no/unknown
Derivative crops/resizing permitted: yes/no/unknown
Fictional-concept context permitted: yes/no/unknown
Property release required/status:
Model release required/status:
Trademark/artwork restrictions:
Attribution text and placement:
Acquisition/download date:
Original pixel dimensions:
File format and size:
Approved placements:
Approved focal point/crops:
Alt-text intent:
Restrictions/expiry:
Approval status:
Reviewed by:
Reviewed on:
Notes/version:
```

Blank rights fields are not treated as “no restriction.” They mean approval is incomplete.

## 6. Placement and crop requirements

### Hero

- Prefer separate reviewed mobile and desktop crops when one crop weakens the subject or leaves poor text balance.
- Reserve intrinsic dimensions/aspect ratio before the image loads.
- The hero image is not lazy-loaded when it is the LCP candidate.
- Do not place essential disclosure text inside the image.
- If text overlays a future image, measure the composed contrast over the actual crop; a generic overlay assumption is insufficient.

### Editorial and gallery media

- Below-fold images may use lazy loading.
- Use Astro’s imported-asset pipeline where implementation later permits.
- Preserve focal points at all required widths; do not stretch.
- Prefer AVIF/WebP output with an appropriate fallback when generated by the project pipeline.
- A static grid/sequence is the default; no carousel asset set is required.

### Social preview

- Derive only from a `portfolio-use-approved` asset.
- Include a visible “Fictional Demo” treatment in the composed preview if owner approves public sharing.
- Do not add address, rating, price, booking language, or platform badge.

## 7. CSS/text substitutions while photography is pending

The first internal layout can use the following without creating false media:

| Missing asset | Temporary implementation | Accessibility treatment |
|---|---|---|
| Hero photo | Ivory/Sand CSS field with thin Sage/Charcoal geometry and visible “Licensed hero photograph pending” label | Treat geometry as decorative; keep label as normal text |
| Editorial photo | Fixed aspect-ratio Sand block with asset ID label | No empty/fake `<img>`; text identifies internal state |
| Gallery images | CSS grid of labeled ratio blocks (`CA-PH-005`–`007`) | Reading order matches visual order; blocks are not interactive |
| Social preview | Omit custom preview image during internal prototype | No false metadata image |
| Final logo | Live text wordmark “Casa Amihan” | Real text, no image alt required |
| Icons | Visible text labels and native HTML markers | Avoid icon-only controls |

These substitutions support review of spacing, grid, hierarchy, responsive behavior, contrast, and focus. They do not satisfy final photography, alt-text, focal-point, social-preview, or image-performance acceptance.

## 8. Studio homepage preview assets

### Batch B.1 miniature-preview photography

The Studio homepage's Condo & Apartment, Resort & Villa, and Staycation House miniature previews use three locally stored photographs from individual Unsplash photo pages. Each source page identified the contributor and explicitly marked the file free to use under the Unsplash License when reviewed on 2026-11-11.

The [Unsplash License](https://unsplash.com/license) permits downloading, copying, modifying, distributing, and commercial use without permission or required attribution. It prohibits selling an image without significant modification and compiling images to reproduce a competing image service. Attribution is appreciated but not required. The license does not independently clear recognizable people, trademarks/logos, or copyrighted artwork; the selected pixels were reviewed and contain no recognizable people or visible brand marks. These records document licensing review, not a claim that the depicted locations are Staycation Studio clients or a single real property.

| Asset ID | Category | Intended placement | Required crops/aspect ratios | Source / license | Status |
|---|---|---|---|---|---|
| `SS-PH-001` | Modern apartment interior | Retired 2026-12-12: the Condo & Apartment card now previews NOIR Residence using `NOIR-PH-004`; file deleted | n/a | [The Prototype on Unsplash](https://unsplash.com/photos/a-modern-minimalist-apartment-with-dark-interior-raMejfP1E4o); Unsplash License; attribution optional | `retired` |
| `SS-PH-002` | Tropical private villa | Resort & Villa card miniature, homepage pricing background, and (since 2026-12-14) the Tide House hero slot `tide-01` | Responsive landscape and editorial crop | [Marc Wieland on Unsplash](https://unsplash.com/photos/tropical-villa-with-a-private-pool-and-outdoor-seating-DcRVVXSs_5w); Unsplash License; attribution optional; re-verified 2026-12-14 | `internal-use-approved` |
| `SS-PH-003` | Cozy residential detail | Unused since 2026-12-20: the homepage hero now shows device mockups (`SS-SC-*`). Previously the homepage hero photograph; the file is kept until the owner decides whether to delete it | Responsive portrait/residential and compact crops | [Taylor Friehl on Unsplash](https://unsplash.com/photos/cozy-living-room-with-plush-sofa-and-blankets-WQnYTGw_xtQ); Unsplash License; attribution optional | `internal-use-approved` |
| `SS-CSS-001` | Miniature preview compositions | Unused since 2026-12-20 (replaced by the showcase blocks); components kept until the owner decides. Previously the Studio carousel and sample-design cards | Responsive HTML/CSS compositions | Project-authored; no third-party asset | `not-required` |

#### File and usage records

| Asset ID | Creator | Local filename | Acquired | Intended use | Attribution requirement |
|---|---|---|---|---|---|
| `SS-PH-001` | The Prototype (`@theprototype`) | Deleted 2026-12-12 (was `src/assets/studio/previews/condo-apartment-the-prototype-unsplash.jpg`) | 2026-11-11 | Retired; previously the fictional Urban Stay preview | Not required; source retained in this register |
| `SS-PH-002` | Marc Wieland (`@mawiswiss`) | `src/assets/demo/tide-house/tide-pool-cabana.webp` (2400x1600 WebP master; replaced the 1800x1200 `src/assets/studio/previews/resort-villa-marc-wieland-unsplash.jpg` on 2026-12-14 so Studio and Tide House share one file) | 2026-11-11; full-size original re-downloaded 2026-12-14 | Studio Resort & Villa preview and Tide House hero; fictional sample; does not represent a client property | Not required; source retained in this register |
| `SS-PH-003` | Taylor Friehl (`@taylor_friehl`) | `src/assets/studio/previews/staycation-house-taylor-friehl-unsplash.jpg` | 2026-11-11 | Cropped visual concept for the fictional Weekend Home sample; does not represent a client property | Not required; source retained in this register |

Implementation uses Astro's local asset pipeline to create responsive WebP variants with intrinsic dimensions. The `SAMPLE DESIGN` disclosure remains visible. Promotion beyond controlled Studio portfolio presentation still requires owner visual approval.

### Homepage showroom screenshots (added 2026-12-20)

Screenshots of this project's own fictional sample sites, captured with Playwright from the local build on 2026-12-17 and converted to WebP masters. They contain the samples' own registered photographs (`NOIR-PH-*`, `TIDE-PH-*`, `WEEKEND-PH-*`; see those sections for sources and licences) and the visible "Fictional sample by Staycation Studio" bar. Re-capture them whenever a sample's home page changes. No new third-party asset.

| Asset ID | File (`src/assets/studio/showroom/`) | Shows | Use | Status |
|---|---|---|---|---|
| `SS-SC-001` | `noir-desktop.webp` (1440x900) | NOIR Residence home, first screen | Hero laptop | `project-authored` |
| `SS-SC-002` | `noir-phone.webp` (390x844) | NOIR Residence home at phone width | Hero phone, NOIR showcase block | `project-authored` |
| `SS-SC-003` | `noir-residence.webp` (1440x900) | NOIR Residence "The Residence" page | NOIR showcase block (signature feature) | `project-authored` |
| `SS-SC-004` | `tide-desktop.webp` (1440x900) | Tide House home: pool photo and limestone card | Hero laptop, Tide House showcase block | `project-authored` |
| `SS-SC-005` | `tide-phone.webp` (390x844) | Tide House home at phone width | Hero phone, Tide House showcase block | `project-authored` |
| `SS-SC-006` | `weekend-desktop.webp` (1440x900) | Weekend Home home, first screen | Hero laptop | `project-authored` |
| `SS-SC-007` | `weekend-phone.webp` (390x844) | Weekend Home home at phone width | Hero phone, Weekend Home showcase block | `project-authored` |
| `SS-SC-008` | `weekend-rooms-dusk.webp` (1326x695) | Weekend Home room explorer at dusk, family room lit | Weekend Home showcase block (signature feature) | `project-authored` |

### NOIR Residence photography

Updated 2026-12-12: NOIR is now a public `portfolio-fictional` sample (still `noindex` before launch), so these photographs are shown publicly inside that disclosed fictional sample. Usage: hero slideshow (`-004`, `-001`, `-005`), Home page links (`-004`, `-002`, `-003`, `-001`), The Residence page (`-004`), Gallery page (all eight). Credits with source links are listed under "Photo credits" on the Gallery page. `NOIR-PH-004` is also used in the Studio homepage's Condo & Apartment card, which previews the NOIR sample.

The controlled NOIR Residence sample uses eight stock photographs: four selected in the owner-supplied `NOIR_Residence_Photography_Brief.zip` and four additional views approved through `NOIR_photo_shortlist_2026-11-12.md`. The official source pages and [Unsplash License](https://unsplash.com/license) were reviewed on 2026-11-12. The license permits commercial and non-commercial use, copying, modification, and distribution without required attribution; it prohibits selling images without significant modification and compiling them to reproduce a competing image service. The files were obtained through image-delivery URLs exposed by Unsplash's official **Download free** controls. No scraping, access-control bypass, or substitute imagery was used.

The photographs must remain identified as illustrative stock imagery, not as one verified property. Shared photographer/designer credits do not establish that every image depicts the same apartment. The selected files contain no recognizable people and form a cohesive visual set through repeated charcoal cabinetry, white marble, grey upholstery, glass partitions, and controlled daylight. Incidental artwork, product design, appliance branding, toiletries, and other depicted objects remain subject to third-party rights and should not be emphasized in crops. Use does not assert ownership of, access to, endorsement by, or a client relationship with the depicted interiors, products, photographer, or designer.

| Asset ID | Category | Intended placement | Required crops/aspect ratios | Source / license | Status |
|---|---|---|---|---|---|
| `NOIR-PH-001` | Modern open-plan living room | Hero slide 2 and gallery | Responsive desktop landscape and mobile focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-living-room-with-sleek-kitchen-and-glass-partition-vKf3kLspUVI); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-002` | Architectural hallway and glass partitions | Gallery | Responsive 4:3 presentation with focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-interior-with-glass-walls-and-marble-floor-bJu7kQ7z-xw); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-003` | Alternate dark kitchen | Gallery | Responsive 4:3 presentation with focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-dark-kitchen-with-marble-floor-and-countertops-bhV15497Nr8); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-004` | Modern bedroom | Hero slide 1 and gallery | Responsive desktop landscape and mobile focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-bedroom-with-a-large-bed-and-dark-wood-floor-pk7kmIPcJ1E); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-005` | Modern kitchen interior | Hero slide 3 and gallery | Responsive desktop landscape and mobile focal crop | [Irena Oze on Unsplash](https://unsplash.com/photos/modern-kitchen-with-dark-cabinets-stone-countertops-and-breakfast-bar-Tf5QDU9xxMU); Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-006` | Bathroom vanity detail | Gallery | Responsive 4:3 presentation with focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-bathroom-with-marble-and-black-vanity-BiEp9l59r2U); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-007` | Modern bathroom | Gallery | Responsive 4:3 presentation with mobile focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-bathroom-with-marble-and-dark-stone-shower-9p1KnNWleZU); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |
| `NOIR-PH-008` | Bedroom bedside detail | Gallery | Responsive 4:3 presentation with focal crop | [Marina Nazina on Unsplash](https://unsplash.com/photos/modern-nightstand-with-glass-and-speaker--NwG8OTw0t4); interior design credited to Alisa Katunina; Unsplash License; attribution optional | `internal-use-approved` |

| Asset ID | Creator | Local filename | Acquired | Intended use | Attribution requirement |
|---|---|---|---|---|---|
| `NOIR-PH-001` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-living-room.jpg` | 2026-11-12 | Hero slide 2 and gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-002` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-hallway.jpg` | 2026-11-12 | Gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-003` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-kitchen-dark.jpg` | 2026-11-12 | Gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-004` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-bedroom.jpg` | 2026-11-12 | Hero slide 1 and gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-005` | Irena Oze (`@iistyle`) | `src/assets/demo/noir/noir-kitchen-irena-oze-unsplash.jpg` | 2026-11-12 | Hero slide 3 and gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-006` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-bathroom-vanity.jpg` | 2026-11-12 | Gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-007` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-bathroom.jpg` | 2026-11-12 | Gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |
| `NOIR-PH-008` | Marina Nazina; interior design by Alisa Katunina | `src/assets/demo/noir/noir-bedroom-detail.jpg` | 2026-11-12 | Gallery image for the fictional, non-bookable sample; not a verified property image | Not required; voluntary credit and source link retained in the sample and this register |

#### NOIR-PH-009: Location page header (added 2026-12-14)

| Asset ID | Category | Placement | Source / license | Creator | Local filename | Acquired | Status |
|---|---|---|---|---|---|---|---|
| `NOIR-PH-009` | City skyline at night | Location page header | [Sean Yoro on Unsplash](https://unsplash.com/photos/7PFVpaUb8UY), tagged Makati; Unsplash License (not Unsplash+); attribution optional | Sean Yoro (`@seanyoro`) | `src/assets/demo/noir/noir-makati-skyline-night.webp` (2400x1350 WebP, metadata stripped) | 2026-12-14 | `internal-use-approved` |

Review notes: no people. Lit towers carry small illuminated signs that are illegible at display size; do not crop in on them. The alt text stays generic ("City towers lit up at night") and the page does not name the skyline, so the photo makes no location claim for the fictional unit.

### Tide House photography

Downloaded by the owner on 2026-12-14 into a temporary, gitignored `_incoming-photos/` folder, then verified, optimised and imported the same day. Source pages were reviewed on 2026-12-14: every Unsplash page showed "Free to use under the Unsplash License" with no Unsplash+ or sponsored marking; every Pexels page showed "Free" under the [Pexels License](https://www.pexels.com/license/), which allows commercial use and modification, requires no attribution, and forbids implying endorsement by people or brands shown, reselling unaltered copies, redistributing on stock platforms, and using the image as a trademark or business name.

Processing: EXIF-rotated, resized to a 2400 px long edge, saved as WebP (quality 86) with all metadata stripped. Astro generates the responsive derivatives. Originals were deleted with `_incoming-photos/`.

The set is illustrative stock for a fictional sample, shot at several real resorts (some tagged Bali or Bahia). Alt text describes only what is visible and never names a place. The hero slot (`tide-01`) reuses `SS-PH-002` above, so it has no TIDE ID.

| Asset ID | Slot | Subject | Source / license | Creator | Local filename | Status |
|---|---|---|---|---|---|---|
| `TIDE-PH-002` | tide-02 | Pool with palms and hotel building | [Pexels 14024947](https://www.pexels.com/photo/14024947/); Pexels License | Quang Nguyen Vinh | Not imported | `rejected`: an emblem/logo is visible on the building gable, and the large hotel block is off-brief |
| `TIDE-PH-003` | tide-03 | Pool loungers, palms, villas | [Pexels 14024795](https://www.pexels.com/photo/14024795/); Pexels License | Quang Nguyen Vinh | `src/assets/demo/tide-house/tide-pool-loungers.webp` (2400x1601) | `internal-use-approved` (secondary use only: same hotel complex as `-002`, red roofs and a children's fountain in frame; no readable branding) |
| `TIDE-PH-004` | tide-04 | Garden path under palms | [Pexels 14024990](https://www.pexels.com/photo/14024990/); Pexels License | Quang Nguyen Vinh | `src/assets/demo/tide-house/tide-garden-path.webp` (2400x1601) | `internal-use-approved` |
| `TIDE-PH-005` | tide-05 | Thatched villas by a pool | [Pexels 36394720](https://www.pexels.com/photo/36394720/); Pexels License | Jonathan Borba | `src/assets/demo/tide-house/tide-thatched-villas.webp` (2400x1601) | `internal-use-approved` |
| `TIDE-PH-006` | tide-06 | Outdoor wooden shower | [Unsplash wXdueSVNNak](https://unsplash.com/photos/wXdueSVNNak); Unsplash License | Jonathan Borba (`@jonathanborba`) | `src/assets/demo/tide-house/tide-outdoor-shower.webp` (1601x2400) | `internal-use-approved` |
| `TIDE-PH-007` | tide-07 | Water from a wooden spout | [Unsplash Nu9un4Bznns](https://unsplash.com/photos/Nu9un4Bznns); Unsplash License | Jonathan Borba (`@jonathanborba`) | Deleted 2026-12-14 (was `src/assets/demo/tide-house/tide-water-spout.webp`) | `retired`: removed by the owner 2026-12-14; a close-up that reads soft at full-screen size |
| `TIDE-PH-008` | tide-08 | Bedroom with glass doors to greenery | [Unsplash fBdlytm6Hp8](https://unsplash.com/photos/fBdlytm6Hp8); Unsplash License | Marvin Meyer (`@marvelous`) | `src/assets/demo/tide-house/tide-bedroom.webp` (2400x1600) | `internal-use-approved` (a TV is in frame; avoid crops that feature it) |
| `TIDE-PH-009` | tide-09 | Unmade bed, white linen | [Unsplash FOd_Ay1hJYQ](https://unsplash.com/photos/FOd_Ay1hJYQ); Unsplash License | Polina Kuzovkova (`@p_kuzovkova`) | `src/assets/demo/tide-house/tide-linen.webp` (1600x2400) | `internal-use-approved` |

None of the imported photos shows a person. All seven photos appear on the Tide House Gallery page, which lists credits with source links, as on NOIR.

Where each photo is used is set in `tidePhotoSlots` in `src/data/demo/tide-house.ts` (2026-12-14): hero slides pool-cabana, garden-path, bedroom; scenes bedroom (rooms) and garden-path (guests); villa photos pool-loungers (Pool Villa), thatched-villas (Garden Villa), linen (Family Villa); closing CTA pool-cabana; page headers bedroom (The Villas), thatched-villas (Gallery), pool-cabana (Amenities & Rates), garden-path (Location), pool-loungers (Inquire); Location scene thatched-villas. The villa photos are stand-ins from different properties until a single-shoot set replaces them.

### Weekend Home photography (interim)

Owner approved as interim stock on 2026-12-15. Downloaded by the owner 2026-12-15. Creator of every photo: Alexander Davies (`@adelahaye2020`), Unsplash License. Files are in `src/assets/demo/weekend-home/`, resized to 2400 px on the long edge with embedded metadata removed.

Owner rules: the photographed property is never named or located anywhere in this project. Weekend Home leads with the exterior, living room and kitchen; the pool is a supporting scene and never the hero. Source links stay in this register only: the Weekend Home gallery credits the photographer as plain text, because the Unsplash pages can name the property.

| Asset ID | File | Description | Source | Use | Status |
|---|---|---|---|---|---|
| `WEEKEND-PH-001` | `weekend-exterior.webp` | House exterior: timber doors, steps, bougainvillea | [Unsplash JRoeGaBLiIk](https://unsplash.com/photos/JRoeGaBLiIk) | Home hero, Location header, showroom miniature, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-002` | `weekend-living-room.webp` | Open-air living room | [Unsplash iS1TleKIWlo](https://unsplash.com/photos/iS1TleKIWlo) | Home highlight, The House header and explorer, Gallery; small seated figurines stand on the sideboard | `internal-use-approved` (interim) |
| `WEEKEND-PH-003` | `weekend-kitchen.webp` | Kitchen counter and shelves | [Unsplash f5_9MxHnsVg](https://unsplash.com/photos/f5_9MxHnsVg) | Home highlight, Amenities & Rates header, explorer, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-004` | `weekend-bedroom.webp` | Four-poster bed under a timber roof | [Unsplash 3jZd5h4nJDE](https://unsplash.com/photos/3jZd5h4nJDE) | Home highlight, Gallery header, explorer, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-005` | `weekend-bedroom-view.webp` | View from the bed | [Unsplash bZiEqGxDtAw](https://unsplash.com/photos/bZiEqGxDtAw) | Gallery only | `internal-use-approved` (interim) |
| `WEEKEND-PH-006` | `weekend-garden-shower.webp` | Outdoor shower | [Unsplash EL2cArqkB_Y](https://unsplash.com/photos/EL2cArqkB_Y) | Home garden section, explorer, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-007` | `weekend-timber-doors.webp` | Timber and glass doors | [Unsplash YRxBqJ7ePd8](https://unsplash.com/photos/YRxBqJ7ePd8) | Inquire header, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-008` | `weekend-bougainvillea.webp` | Bougainvillea detail | [Unsplash 6AISWTvHLcU](https://unsplash.com/photos/6AISWTvHLcU) | Location arrival photo, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-009` | `weekend-pool.webp` | Garden pool, landscape | [Unsplash NY9w7XgwZbQ](https://unsplash.com/photos/NY9w7XgwZbQ) | Supporting scene only: Home garden inset, explorer, Gallery | `internal-use-approved` (interim) |
| `WEEKEND-PH-010` | `weekend-pool-garden.webp` | Garden pool, portrait | [Unsplash bMRdb75bb2Q](https://unsplash.com/photos/bMRdb75bb2Q) | Not imported (second pool photo, not needed) | `not-imported` |

Places are assigned in `weekendPhotoSlots` in `src/data/demo/weekend-home.ts`. None of these photos shows a person. The Unsplash License is not a property release, so replace the set before it represents any real business.

### Weekend Home fonts

Self-hosted, version 5.3.1, OFL-1.1, owner-approved 2026-12-15: `@fontsource/caprasimo` (headings) and `@fontsource-variable/dm-sans` (everything else). Four fonts trialled in the lab (Gabarito, Literata, Young Serif, Schibsted Grotesk) were uninstalled the same day.

### Studio homepage typefaces

Adopted 2026-12-12 with homepage Direction A (see `docs/DESIGN_SYSTEM.md`). Self-hosted through `@fontsource-variable` packages and bundled into the site build, so there is no font CDN or other external request. Imported only in `StudioLayout`; the NOIR sample does not load them. The other typefaces trialled in the design lab (Bodoni Moda, Jost, Archivo) were uninstalled the same day.

| ID | Typeface | Package | Version | License | Used for | Status |
|---|---|---|---|---|---|---|
| `SS-FT-001` | Newsreader (Production Type) | `@fontsource-variable/newsreader` (`opsz.css`, `opsz-italic.css`) | 5.3.1 | SIL OFL 1.1 | Studio display, headings, lead, titles | `internal-use-approved` (Studio pages) |
| `SS-FT-002` | Hanken Grotesk (Alfredo Marco Pradil) | `@fontsource-variable/hanken-grotesk` | 5.3.1 | SIL OFL 1.1 | Studio body, labels, navigation, buttons | `internal-use-approved` (Studio pages) |

The SIL OFL 1.1 permits bundling and self-hosting in a commercial site; no attribution is required on the page. The license text ships inside each npm package.

### NOIR Residence typefaces

Chosen 2026-12-14 with NOIR's "After dark" direction (see "NOIR Residence design system" in `docs/DESIGN_SYSTEM.md`). Self-hosted through Fontsource packages and bundled into the build; no font CDN. Imported in `NoirLayout`. The homepage Condo card miniature (`CondoPreview.astro`) also loads the Latin Instrument Serif files (400 and italic) so the wordmark and headline match; Instrument Sans is not loaded on Studio pages.

| ID | Typeface | Package | Version | License | Used for | Status |
|---|---|---|---|---|---|---|
| `NOIR-FT-001` | Instrument Serif (Instrument) | `@fontsource/instrument-serif` (400, 400 italic) | 5.3.1 | SIL OFL 1.1 | NOIR wordmark, headings, fact values; homepage Condo card miniature | `internal-use-approved` (NOIR sample) |
| `NOIR-FT-002` | Instrument Sans (Instrument) | `@fontsource-variable/instrument-sans` | 5.3.1 | SIL OFL 1.1 | NOIR body, navigation, labels, buttons | `internal-use-approved` (NOIR sample) |

Lab-only typefaces installed 2026-12-12 for the NOIR lab and uninstalled 2026-12-14 after the decision: Bodoni Moda (`@fontsource-variable/bodoni-moda`), Albert Sans (`@fontsource-variable/albert-sans`) and Archivo (`@fontsource-variable/archivo`), all 5.3.1, SIL OFL 1.1.

### Tide House typefaces

Chosen 2026-12-14 with Tide House's "Immersive" direction (see "Tide House design system" in `docs/DESIGN_SYSTEM.md`). Self-hosted through Fontsource packages and bundled into the build; no font CDN. Used by `TideLayout` (all six Tide House pages) and the homepage Resort & Villa miniature (`ResortPreview.astro`).

| ID | Typeface | Package | Version | License | Used for | Status |
|---|---|---|---|---|---|---|
| `TIDE-FT-001` | Cormorant (Christian Thalmann) | `@fontsource-variable/cormorant` (`wght.css`, `wght-italic.css`) | 5.3.1 | SIL OFL 1.1 | Wordmark, headings, fact values | `internal-use-approved` (Tide House sample) |
| `TIDE-FT-002` | Karla (Jonny Pinhorn) | `@fontsource-variable/karla` (`wght.css`) | 5.3.1 | SIL OFL 1.1 | Body, navigation, labels, buttons | `internal-use-approved` (Tide House sample) |

Lab-only typefaces installed 2026-12-14 for the Tide House lab and uninstalled the same day after the decision: Bricolage Grotesque (`@fontsource-variable/bricolage-grotesque` 5.3.2), Fraunces (`@fontsource-variable/fraunces` 5.3.2) and Figtree (`@fontsource-variable/figtree` 5.3.1), all SIL OFL 1.1.

### Large homepage use of Studio preview photographs

Since 2026-12-12 the homepage also shows two section 8 photographs at full size, not only inside the miniature previews:

| ID | Homepage use | Alt text |
|---|---|---|
| `SS-PH-003` | Hero photograph, captioned with the "Staycation House" sample name | "Sofa with cushions and a knitted throw in a softly lit living room" |
| `SS-PH-002` | Decorative background behind the pricing panel | Empty (`alt=""`); decorative |

This remains Studio marketing use of Unsplash-licensed stock and does not depict a client property. No NOIR photography is used outside the NOIR sample.

## 9. Current approval ledger

No Casa Amihan photographic asset is currently approved. The separate Studio miniature-preview assets in section 8 are internally cleared for the documented use.

| Review item | Reviewer | Date | Status | Notes |
|---|---|---|---|---|
| Casa Amihan name/concept | — | — | Pending owner review | Fictional premium private-villa concept |
| `internal-draft` classification | — | — | Pending owner review | Required before implementation |
| Coastal Luxury direction | — | — | Pending owner review | Proposed first representative rendering |
| Palette values and role restrictions | — | — | Pending owner review | Sage is not approved for normal text |
| System typography | — | — | Pending owner review | No downloaded font |
| Hero/supporting/disclosure copy | — | — | Pending owner review | See flagship brief |
| Photography source set | — | — | `pending-source` | No files selected/downloaded |
| Public portfolio promotion | — | — | Not requested/not approved | Requires Gate C after visual review |

## 10. Gate A asset decision

The owner must choose one path:

1. **Wait for internally cleared photography:** Batch 1.2 begins after at least the hero and representative supporting images reach `internal-use-approved`.
2. **Authorize a text/CSS-only first rendering:** Layout, tokens, typography, disclosure, and component geometry may proceed using the documented substitutions; photography-dependent visual acceptance remains explicitly open and must be repeated after assets are approved.

Neither path authorizes public deployment or promotion to approved fictional portfolio content.
