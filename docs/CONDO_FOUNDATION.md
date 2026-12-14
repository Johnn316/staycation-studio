# NOIR Residence — Condo Demo Foundation

Status: built as a six-page fictional sample (2026-12-12)  
Content class: `portfolio-fictional` (fact sheet approved 2026-12-12; see `CONDO_CONTENT_CHECKLIST.md`)  
Design direction: "After dark" (chosen 2026-12-14; spec in `DESIGN_SYSTEM.md`, "NOIR Residence design system"). The original Quiet Luxury Minimalism direction below is superseded.  
Implementation status: built at `/designs/condo-apartment/` (Home, The Residence, Gallery, Amenities & Rates, Location, Inquire). The notes below on routes and status are the original plan and are superseded where they conflict.

## 1. Purpose and boundaries

NOIR Residence is the working fictional identity for the Condo & Apartment sample. It demonstrates how Staycation Studio could present an urban rental; it is not a real property, client project, address, or bookable offer.

- Keep the future demo structurally and visually separate from the Studio homepage.
- Route (decided 2026-12-12): `/designs/condo-apartment/`, a six-page site. See `docs/SITEMAP_AND_USER_FLOWS.md`, "Sample websites".
- Future data belongs in a typed demo module with `siteKind: 'demo'` and a mandatory disclosure. Studio marketing content must not be imported into the property experience.
- The initial build remains fully static Astro. Use `.astro` components and native HTML; add client JavaScript only for behavior that cannot be delivered accessibly with HTML/CSS.
- An internal build must use `noindex`. Public promotion requires explicit conversion to `portfolio-fictional`, approved content, asset rights, and visible/metadata disclosure.

Recommended disclosure: **“Fictional sample website created by Staycation Studio — not a real or bookable property.”** Exact wording requires owner approval.

## 2. Responsive visual system

> **Superseded 2026-12-14.** This section records the original system-font, warm-white direction. The live NOIR look is "After dark" (Instrument Serif + Instrument Sans, night/charcoal/smoke surfaces, mist text, champagne accent). See "NOIR Residence design system" in `DESIGN_SYSTEM.md`.

### Character

Architectural, controlled, and quiet. Dark interior photography carries atmosphere; warm-white editorial space carries information. Avoid black-on-black monotony, decorative luxury language, glass effects, gradients, large rounded cards, and oversized display type.

### Proposed tokens

Use primitive → semantic → component tokens. Values are proposals and require contrast verification in the implemented composition.

| Role | Proposed value | Intended use |
|---|---:|---|
| Ink | `#1B1D1C` | Primary text, dark controls |
| Graphite | `#2B2E2C` | Dark surfaces and navigation |
| Warm white | `#F4F1EA` | Main page background |
| Paper | `#FBFAF7` | Raised information surfaces |
| Stone | `#D8D0C4` | Quiet section distinction |
| Muted text | `#5B5E5A` | Secondary copy on light surfaces |
| Deep umber | `#5D4A35` | Restrained accent and focus treatment |
| Border | `#B8B1A5` | Dividers and meaningful boundaries |
| On-dark | `#FFFFFF` | Text on Ink/Graphite after contrast check |

Rules:

- Use Warm white/Paper for most reading surfaces; reserve dark surfaces for the header, hero framing, or one purposeful section.
- Primary buttons use Ink with On-dark. Secondary actions use a visible border, not a low-contrast tint.
- Stone is a surface color, not normal body text. Deep umber is an accent, not the sole signal for state.
- Target WCAG 2.2 AA: 4.5:1 normal text and 3:1 large text, controls, and focus boundaries.

### Typography

- System-font baseline only: `"Segoe UI Variable Text", "Segoe UI", Helvetica, Arial, system-ui, sans-serif`.
- Weights: 400 body, 500 navigation/actions, 600 headings. Avoid thin “luxury” weights and artificial 700+ emphasis.
- Mobile H1: `2.25–2.75rem`; desktop H1: `3–3.5rem`; never scale merely to fill space.
- H2: `1.75–2.5rem`; H3: `1.25–1.5rem`; body: `1rem–1.125rem` at `1.55–1.7` line height.
- Heading tracking: `-0.02em` maximum; labels may use `0.08em` uppercase sparingly. Body measure: `60–70ch`.

### Grid, spacing, and surfaces

- Mobile-first container with 20px gutters; 32px at tablet; 48px at desktop; maximum content width about 1280px.
- Twelve-column desktop grid, six-column tablet grid, and single-column mobile flow.
- Section rhythm: 56–72px mobile and 88–112px desktop. Use an 8px spacing base.
- Media keeps declared aspect ratios. Prefer square corners or a restrained `2–4px` radius; no pill-shaped content cards.
- Use 1px dividers and one subtle shadow tier only where elevation communicates layering.

### Motion

- Motion supports orientation: header state, gallery state, disclosure, and focus feedback only.
- Durations: 120ms feedback, 200ms standard transition, 320ms short reveal maximum.
- Animate `opacity` and `transform`; never delay reading or interaction. No parallax or auto-rotating gallery.
- With `prefers-reduced-motion: reduce`, remove reveals and smooth movement; content appears in its final state.

## 3. Complete guest-facing structure

The representative build should be a single static page first. Navigation is generated only for enabled sections.

| Order | Section / anchor | Guest purpose | Foundation rule |
|---:|---|---|---|
| 1 | Demo context | Understand that this is a fictional sample | Persistent concise disclosure and “Back to Staycation Studio” link |
| 2 | Header | Reach overview, stay details, gallery, amenities, rates, location, rules, FAQ, inquiry | Mobile navigation remains keyboard/touch operable |
| 3 | Hero / `#overview` | Identify the property concept and next step | One licensed architectural image; no address, rating, price, availability, or booking claim |
| 4 | Key facts | Scan capacity, unit type, beds, baths, and stay model | Render only approved fictional facts; otherwise use internal placeholders or omit |
| 5 | The residence / `#stay` | Understand layout and accommodation | Concise zones/room summary; no invented measurements or building claims |
| 6 | Gallery / `#gallery` | Inspect important spaces | Static responsive grid first; captions and alt text describe only visible content |
| 7 | Amenities / `#amenities` | Confirm practical guest needs | Group by In-unit, Comfort, Connectivity, Building, and Accessibility; omit unapproved items |
| 8 | Rates / `#rates` | Understand pricing and qualifying conditions | Amount, currency, unit, occupancy, inclusions, fees, validity, and last confirmation must travel together |
| 9 | Rules and booking policies / `#rules` | Understand expectations before inquiry | Separate house rules, check-in/out, deposits, cancellation/refund, visitors, pets, smoking, and damage terms |
| 10 | Location / `#location` | Assess area and arrival | Approved area wording, map destination, transit/parking/access notes; no fabricated address or walking times |
| 11 | Guest reviews / `#reviews` | Read attributable experience evidence | Disabled for NOIR Residence; available only for approved real-client reviews with provenance and permission |
| 12 | FAQ / `#faq` | Resolve common factual questions | Answers derive from approved rates, policies, access, amenities, and inquiry procedure |
| 13 | Inquiry / `#contact` | Continue through an honest next step | Demo CTA returns to Studio: “Customize this design” or “Plan your property website”; never “Book now” |
| 14 | Footer | Reconfirm identity and context | Repeat fictional status, Studio attribution, and back-to-Studio link |

## 4. Content and truth model

| Class | Meaning | Demo behavior |
|---|---|---|
| `internal-draft` | Local planning/prototype material; incomplete facts permitted only when conspicuously marked | Current NOIR Residence state; excluded from public artifacts |
| `portfolio-fictional` | Owner-approved fictional narrative with cleared assets | May render publicly with persistent fictional disclosure; never implies real availability, address, reviews, or client work |
| `client-approved` | Traceable real-client facts and assets | Lives in that client’s isolated repository/deployment; never imports NOIR Residence fixtures |

Every factual field should carry a source/status boundary. Missing, draft, rejected, or expired rates/policies/contacts must not render as current information. A visually complete page is not evidence of content approval.

### Reviews

- NOIR Residence has no guest reviews, star rating, aggregate score, or review platform badge.
- A future reusable review component may accept only approved real-client records containing source, exact approved quotation, reviewer display permission, date/stay context where permitted, and approval record.
- If any required evidence is missing, omit the entire reviews section; do not substitute fictional testimony.

## 5. Static architecture plan

- Explicit static route; no dynamic runtime selection, SSR, API, database, authentication, or remote persistence.
- Typed demo configuration separate from Studio and client configuration.
- Reuse property-domain components only: hero, facts, gallery, amenity groups, rates, policies, location, FAQ, inquiry actions, and disclosure.
- Use imported local assets through Astro’s image pipeline with intrinsic sizes, responsive `srcset`, and reviewed focal points.
- Hero image is eager/LCP-aware; below-fold media is lazy-loaded. The gallery baseline works without JavaScript.
- Metadata omits address, ratings, price offers, availability, and structured data until semantically valid and approved.

## 6. Gate before implementation

Historical: this gate was passed on 2026-12-12 (name, `portfolio-fictional` status, `/designs/condo-apartment/` route, fact sheet; `SS-PH-001` retired, not reused). Typography and palette were then settled by the NOIR lab on 2026-12-14 (direction C, "After dark"). The original list:

1. NOIR Residence name and `internal-draft` status.
2. `/designs/urban-modern/` versus `/portfolio/…` route family.
3. Palette, system typography, and disclosure wording.
4. Which fictional facts may be drafted for the controlled prototype.
5. Reuse of `SS-PH-001` beyond its currently documented Studio-preview use.
6. The first representative-page section subset and screenshot review gate.

After approval, implement only one representative page, capture 375px and 1440px screenshots, and review imagery, crops, spacing, typography, alignment, accessibility, and reduced motion before expanding or publishing.
