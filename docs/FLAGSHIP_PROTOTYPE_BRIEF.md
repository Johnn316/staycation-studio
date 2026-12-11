# Casa Amihan — Flagship Prototype Brief

Status: Gate A candidate for owner review
Content class: `internal-draft`
Direction: Coastal Luxury
Purpose: Controlled visual prototype for Staycation Studio

## 1. Gate A decision summary

Casa Amihan is an entirely fictional premium private-villa concept created only to demonstrate the quality, clarity, and visual range of a Staycation Studio website. It is not a real accommodation, client, address, business, or bookable offer.

This brief proposes the identity, copy direction, layout, typography, palette roles, asset requirements, disclosure treatment, and visual acceptance criteria for the first representative page. It does not promote Casa Amihan to approved fictional portfolio content. That later transition requires owner approval of the exact copy, asset rights, attribution, disclosure, and public-use context.

### Gate A status

| Requirement | Status | Decision needed |
|---|---|---|
| Representative fictional concept | Ready for owner review | Approve Casa Amihan and the private-villa concept |
| Content classification | Proposed as `internal-draft` | Approve; public use remains prohibited |
| Direction | Coastal Luxury | Approve as the first representative rendering |
| Palette | Proposed with constrained accessible roles | Approve role assignments; do not treat every pair as text-safe |
| Typography | Dependency-free system stacks proposed | Approve for prototype use |
| Hero/supporting copy | Proposed below | Approve exact wording |
| Photography | No assets selected or downloaded | Source and license verification pending |
| Public fictional-demo disclosure | Proposed below | Approve before any public portfolio promotion |

## 2. Fictional property identity

### Identity

- **Name:** Casa Amihan
- **Concept type:** Fictional premium private villa
- **Design direction:** Coastal Luxury
- **Content class during Gate A/B:** `internal-draft`
- **Public status:** Not published; not approved portfolio content
- **Location:** Intentionally unspecified
- **Address:** None
- **Rates, capacity, amenities, policies, availability, and booking details:** None approved and therefore omitted

### Name rationale

“Amihan” evokes a cool seasonal breeze familiar in the Philippines and supports a calm Coastal Luxury direction without asserting a real location, climate, view, or property feature. The name is a fictional creative device, not evidence of a registered business or client.

### Identity guardrails

- Never describe Casa Amihan as open, available, accepting guests, newly launched, award-winning, or located in a named destination.
- Never attach a fabricated owner, address, map pin, telephone number, social profile, review, rating, rate, availability calendar, or booking link.
- Never use a real property’s logo, photographs, listing copy, or contact details to represent Casa Amihan without explicit rights and context approval.
- Use the full disclosure “Fictional demonstration — not a real or bookable property” wherever a shorter label could be misunderstood.

## 3. Target audience and visual positioning

### Primary audience

Philippine staycation owners, private-resort operators, vacation-rental operators, and small hospitality businesses evaluating whether Staycation Studio can create a premium, mobile-first property website.

### Secondary audience

- Studio reviewers assessing the design system and responsive implementation.
- Prospective clients comparing Coastal Luxury with the future Urban Modern and Cozy Escape directions.
- Accessibility and content reviewers verifying that premium presentation does not obscure essential information.

### Not an audience

Travelers looking for an actual villa, available dates, prices, directions, or reservations. The page must immediately redirect that interpretation through prominent disclosure and Studio-oriented calls to action.

### Visual positioning

Casa Amihan should feel calm, editorial, spacious, natural, and assured. Premium quality comes from typography, proportion, rhythm, disciplined alignment, restrained surfaces, and eventually rights-cleared imagery—not glass effects, decorative gradients, oversized shadows, excessive rounding, or luxury clichés.

The prototype should communicate:

- Hospitality warmth without pretending to sell a stay.
- Coastal character without asserting a beach, sea view, or geographic location.
- Editorial confidence without sacrificing legibility or mobile usability.
- A reusable property-template system rather than a one-off art page.

## 4. Hero content

### Required disclosure eyebrow

**Fictional demonstration · Not a real or bookable property**

This appears before the hero heading in the visual and reading order. It cannot be hidden inside a tooltip, modal, footer, or image.

### Recommended hero headline

**Where quiet takes shape.**

### Supporting copy

**Casa Amihan is a fictional private-villa concept created by Staycation Studio to demonstrate a refined, mobile-first hospitality website.**

### Primary action

**Explore the design** — an in-page link to the concept/section overview.

### Secondary action

**Plan your own property website** — links to the Studio configurator only after that route and destination are approved. During the internal prototype, render this as non-production review copy or omit the link.

### Hero copy restrictions

- Do not mention sea views, beach access, room count, guest capacity, location, amenities, rates, availability, or reservations.
- Do not use “Book now,” “Check availability,” “Reserve,” or “Message the property.”
- Do not imply Casa Amihan is a Staycation Studio client.

## 5. Proposed representative page sections

The first prototype is one representative page, not the complete Studio or property-template page set.

| Order | Section | Gate A purpose | Content dependency |
|---:|---|---|---|
| 1 | Persistent fictional-demo notice | Prevent mistaken identity before navigation or hero interpretation | Approved disclosure text; no photo |
| 2 | Minimal header | Test wordmark, section anchors, focus states, and mobile navigation proportions | Text/CSS only |
| 3 | Hero | Establish Coastal Luxury typography, composition, primary action, and future image behavior | Text/CSS now; hero photo pending |
| 4 | Concept statement | Explain the fictional design study and its calm hospitality positioning | Approved draft copy; no property facts |
| 5 | Editorial image sequence | Test primary landscape crop, supporting portrait crop, spacing, captions, and responsive loading | All photography pending |
| 6 | Information architecture sample | Demonstrate how overview, capacity, amenities, rates, location, and rules would be organized without supplying fictional values | Text/CSS labels; clearly marked “content pending approval” internally |
| 7 | Gallery grid sample | Test `3:2`, `4:3`, and `4:5` crops and mobile stacking without a carousel | Photography pending; CSS placeholders permitted internally |
| 8 | Details and policies pattern | Test definition lists/disclosure styling while omitting values | Text/CSS structure only; no rates, address, policies, or availability |
| 9 | Staycation Studio CTA | Convert interest in the design service, not interest in booking Casa Amihan | Approved Studio route/copy pending |
| 10 | Footer disclosure | Repeat fictional status and Studio authorship | Text/CSS only |

### Internal placeholder language

Where a section needs geometry before content approval, use direct internal labels such as:

- “Licensed hero photograph pending”
- “Property fact pending fictional-content approval”
- “No rate or booking information is provided for this fictional demonstration”

These placeholders must never be promoted unchanged into approved portfolio content.

## 6. Composition

### Mobile composition — 375 px reference

- Disclosure bar appears first and wraps naturally; minimum 16 px text where practical.
- Header uses a text wordmark and one clearly labeled menu control only if the page has enough anchors to justify it.
- Hero uses a single-column reading order: disclosure eyebrow, headline, supporting copy, primary action, then media/placeholder.
- Use a `4:5` hero-media area when a licensed image exists; while pending, use an Ivory/Sand CSS field with a visible internal placeholder label.
- Body gutters: approximately 20 px; no element touches the viewport edge.
- Section spacing follows the spacious Coastal Luxury rhythm without forcing excessive first-screen scrolling: approximately 64–80 px between major sections.
- Gallery becomes a single-column sequence; do not require swipe.
- Details use stacked definition rows with values wrapping, never truncating.
- Calls to action are full-width or comfortably sized, with at least 44×44 CSS px targets.
- No sticky bottom action is required for the first prototype.

### Desktop composition — 1440 px reference

- Use a maximum content width around 80–90rem with 48 px outer gutters.
- Header and hero align to a 12-column conceptual grid.
- Recommended hero split: copy on 5 columns, image/placeholder on 7 columns; source order remains copy then media.
- Headline measure stays near 10–12 characters per visual line where natural wrapping allows; do not insert hard line breaks solely for one screenshot.
- Hero media uses `3:2` or `16:9`, selected after actual licensed imagery is reviewed.
- Alternate full-width editorial media with constrained 60–68ch text rather than placing every section inside cards.
- Gallery may use one dominant `3:2` image plus two supporting `4:5`/`4:3` images while maintaining coherent focal points.
- Information sections align on shared vertical rules and baselines; surface changes remain subtle.
- Footer disclosure remains visible in normal text, not reduced to legal fine print.

### Intermediate widths

At 768 and 1024 px, choose content-driven reflow instead of preserving the desktop split at all costs. The hero may stack when the copy or media becomes cramped. No horizontal scrolling, clipped headings, fixed card widths, or focus hidden behind sticky content is permitted.

## 7. Typography recommendations

Release prototype typography uses dependency-free system stacks. No font is downloaded or remotely requested.

### Display/editorial stack

`ui-serif, Georgia, Cambria, "Times New Roman", serif`

- Display/H1 weight: 500–600.
- H1 size: `clamp(2.75rem, 6.5vw, 5.5rem)`.
- H1 line height: 0.98–1.05.
- Tracking: approximately `-0.02em`, subject to browser review.
- Use for the Casa Amihan wordmark, H1, and major section headings only.

### Body/interface stack

`ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`

- Body size: minimum 1rem.
- Body line height: 1.6–1.7.
- Lead: `clamp(1.125rem, 1.5vw, 1.375rem)` at 1.5–1.6 line height.
- Labels/navigation: 0.875–1rem, weight 500–600, never ultra-light.
- Long copy measure: 60–68ch.

### Typography constraints

- Do not use a remote luxury serif merely to make the prototype feel premium.
- Do not use all caps for sentences or disclosure copy.
- Use `text-wrap: balance` only as progressive enhancement; natural wrapping must remain acceptable.
- Test actual system-font metrics on the canonical screenshot platform before accepting line breaks.

## 8. Approved palette usage

The existing planning baseline contains a different provisional Coastal Luxury palette. This Gate A brief does not silently replace it. Owner approval is required to adopt the Casa Amihan values for the controlled prototype; if approved, a later implementation/planning task must reconcile the shared design-system and configurator palette records before either becomes a source of truth in code.

### Primitive colors

| Name | Hex | Proposed role |
|---|---:|---|
| Ivory | `#F5F0E8` | Primary page background and on-Charcoal text |
| Sand | `#D8C6A5` | Alternate surface, dividers, quiet media placeholders |
| Sage | `#6C806C` | Restrained decorative accent and qualifying non-text boundary on Ivory |
| Charcoal | `#292F2A` | Primary text, dark surface, primary control background, focus indicator |

### Measured contrast and permitted use

| Pair | Ratio | Gate A decision |
|---|---:|---|
| Charcoal on Ivory | 12.07:1 | Approved for all text sizes and controls |
| Charcoal on Sand | 8.17:1 | Approved for all text sizes and controls |
| Ivory on Sage | 3.75:1 | Not approved for normal text; large text only by exception, preferably avoid |
| White on Sage | 4.25:1 | Not approved for normal text |
| Charcoal on Sage | 3.22:1 | Not approved for normal text; may meet qualifying large/non-text use |
| Sage on Ivory | 3.75:1 | Suitable for meaningful non-text boundaries; do not use as body text |
| Sage on Sand | 2.54:1 | Decorative only; not a meaningful boundary or text pair |

### Semantic assignments

- Page background: Ivory.
- Primary/heading/body text: Charcoal.
- Alternate section surface: Sand with Charcoal text.
- Primary CTA: Charcoal background with Ivory text.
- Secondary CTA: transparent/Ivory with Charcoal text and Charcoal border.
- Focus indicator: Charcoal with sufficient offset from the component; verify against the adjacent surface.
- Sage: sparse rule, large decorative block, selected-state supplement, or icon detail on Ivory. Selection must also use text/icon/border treatment.
- Sage must not be the normal-text button background at the supplied value.

No color is silently darkened. If the owner wants Sage for normal-text buttons, a separate darker Sage token must be proposed, measured, named, and approved.

## 9. Photography requirements

No photographs are selected, downloaded, generated, or approved by this brief. Every photographic requirement remains pending in the asset register.

### Required visual character

- Natural, bright but not overexposed light.
- Calm architecture and material detail consistent with Coastal Luxury.
- Restrained color grade compatible with Ivory, Sand, Sage, and Charcoal.
- Clear focal areas that support mobile `4:5` and desktop `3:2`/`16:9` crops.
- Honest perspective and editing; no compositing that invents a view, room, amenity, or landscape.
- A coherent set from one rights-cleared source/context whenever images are intended to imply one property concept.

### Prohibited sources and treatments

- Airbnb, Facebook, booking-platform, competitor, or search-result images without explicit rights.
- Photorealistic AI-generated “property photographs” for this Gate A prototype.
- A collage of unrelated stock properties presented as one villa.
- Images containing identifiable people without appropriate model releases.
- Visible brands, artwork, vehicles, or architecture with unresolved commercial-use restrictions.
- Crops that imply a pool, beach, room type, view, or amenity not explicitly approved as fictional content.

### Approval evidence required per photograph

- Source URL or owner-supplied provenance.
- Creator/photographer when required.
- License name and full commercial-web-use terms.
- Download/acquisition date.
- Usage restrictions and attribution requirement.
- Model/property release status where applicable.
- Approved intended placements and crops.
- Named approver and approval date.

## 10. Required fictional-demo disclosures

### Internal prototype

- Browser page title prefix: `[Internal Draft] Casa Amihan`.
- Persistent visible notice: “Internal fictional prototype — not public and not bookable.”
- No search indexing or public deployment.
- All incomplete fields visibly labeled; no realistic but unapproved filler data.

### Future approved portfolio version

Only after Gate C approval:

- Page title includes “Fictional Demo.”
- Visible notice before the main heading: “Fictional demonstration — Casa Amihan is not a real or bookable property.”
- Hero supporting copy states that Staycation Studio created the concept.
- Any service CTA says “Plan your own property website,” never “Book Casa Amihan.”
- Footer repeats the fictional status.
- Social metadata description includes “fictional website demonstration.”
- Do not emit lodging, offer, availability, rating, review, address, or price structured data.

Disclosures use text, not color alone, and remain visible at 200% zoom and on shared screenshots.

## 11. Elements implementable while photo rights are pending

The following can be implemented and reviewed using semantic HTML, CSS, and approved draft text without pretending a photograph exists:

- Global tokens, palette roles, spacing, radii, borders, shadows, and focus styles.
- Skip link, disclosure bar, text wordmark, header, section-anchor navigation, and footer.
- Hero copy composition with a CSS color field labeled “Licensed hero photograph pending.”
- Responsive containers, 12-column desktop grid, mobile stacking, and text measures.
- Buttons/links and all interaction states.
- Section headings, editorial copy blocks, dividers, definition-list structure, and disclosure patterns.
- Gallery geometry using CSS aspect-ratio placeholders with visible internal labels.
- Image caption and credit placement using placeholder text that cannot be mistaken for attribution.
- Reduced-motion behavior, zoom/reflow, keyboard order, focus visibility, and contrast checks.
- Fictional-demo disclosure placement and wording.

The following cannot pass visual acceptance until rights-cleared assets exist:

- Final hero crop, focal point, perceived contrast over imagery, and LCP media decision.
- Final gallery rhythm and color balance.
- Image alt text, because it must describe the actual approved image and purpose.
- Social-preview artwork.
- Any claim that the prototype demonstrates finished photography art direction.

## 12. Accessibility considerations

- Target WCAG 2.2 AA.
- Use Charcoal on Ivory/Sand for normal text; do not rely on Sage for text contrast.
- One `h1`; logical headings and landmark order; skip link targets `<main>`.
- Disclosure appears before the hero heading in source and visual order.
- All actionable targets are at least 44×44 CSS px with visible hover, active, and focus-visible states.
- No interaction depends on hover, swipe, drag, animation, or color alone.
- Gallery is a static grid/sequence; no auto-rotation.
- CSS media placeholders are text-labeled internally and are not exposed as fake images. Decorative color fields are hidden from assistive technology where adjacent text already explains them.
- Actual images require purpose-specific alt text; decorative images use empty alt text.
- Respect `prefers-reduced-motion`; the first prototype requires no nonessential entrance animation.
- Verify 200% zoom, enlarged text, 375 px reflow, keyboard order, and focus not obscured by header/navigation.
- Copy remains readable without imagery or CSS background decoration.

## 13. Visual acceptance criteria

Gate B can begin only after the owner approves this Gate A brief and either approves internally usable photography or explicitly authorizes a text/CSS-only first rendering with photographic acceptance deferred.

The representative page is visually acceptable when:

- Required 375 px and 1440 px full-page screenshots are captured from the actual browser implementation.
- Focused screenshots cover navigation, hero, a dense information pattern, gallery geometry, disclosure, and primary Studio CTA.
- Casa Amihan’s fictional/non-bookable status is unmissable above the fold and at the footer/CTA.
- The page reads as Coastal Luxury through editorial serif typography, spacious rhythm, calm surfaces, disciplined alignment, and image framing—not color alone.
- Charcoal/Ivory/Sand text assignments meet measured contrast; Sage stays within its permitted roles.
- Mobile has no horizontal overflow, clipped heading, compressed control, gesture-only content, or fixed element covering focus.
- Desktop alignment follows a coherent grid and text measures remain controlled.
- Typography has no forced screenshot-specific line breaks, illegible small text, or low-weight body copy.
- CSS placeholders are visibly internal and cannot be mistaken for licensed photos or finished property content.
- With photography present, crops preserve focal points, reserve dimensions, and use eager/lazy loading appropriate to their position.
- Keyboard, focus, heading, landmark, zoom, reduced-motion, and image-alternative checks are completed and recorded.
- No review, rating, address, price, availability, booking claim, real-property contact, or invented amenity is present.
- Owner records one decision: approved, approved with documented exceptions, or revise. Phase 2 does not begin without approval.

## 14. Owner approvals required

1. Casa Amihan name and fictional premium private-villa positioning.
2. `internal-draft` classification for the first implementation.
3. Coastal Luxury as the initial representative direction.
4. Hero headline, supporting copy, and disclosure language.
5. Ivory/Sand/Sage/Charcoal palette with the documented Sage restrictions.
   Approval also authorizes a later reconciliation of the provisional Coastal Luxury palette in the shared design-system/configurator records; it does not perform that change in this task.
6. Dependency-free system typography for the controlled prototype.
7. Whether Batch 1.2 waits for internally cleared photography or begins as a text/CSS-only composition.
8. Each eventual photograph’s source, license, restrictions, attribution, placement, and crop.
9. Any later promotion from internal draft to approved fictional portfolio content.
