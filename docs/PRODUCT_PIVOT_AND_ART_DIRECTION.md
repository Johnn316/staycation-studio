# Staycation Studio — Product Pivot and Art-Direction Framework

Status: Owner-directed planning update; visual references pending
Decision date: 2026-11-11
Scope: Product positioning, information architecture, demo/configurator relationship, and future visual-reference review
Implementation status: Planning only; no application changes authorized by this document

## 1. Decision summary

Staycation Studio is the primary product and primary homepage brand. It is a professional web-design business for Philippine staycation, rental-property, private-resort, and small hospitality operators. It sells customizable, fully static property websites; it is not itself a fictional accommodation and does not present the configurator as an instant website generator.

The product will demonstrate its range through three clearly differentiated sample website directions:

1. Coastal Luxury
2. Urban Modern
3. Cozy Escape

Each direction will eventually have a complete static demo route that behaves like a representative property website. Those routes are sales evidence and design-selection tools, not the Studio homepage. A visitor can inspect a direction, choose it as a starting point, customize supported brand and content choices in one browser-only React flow, copy a human-readable project brief, and manually continue the conversation in Messenger.

Casa Amihan remains preserved as an `internal-draft` Coastal Luxury prototype. It is not deleted, promoted to public portfolio work, or treated as the primary product. Its future role and route depend on reference approval, content approval, and asset rights.

This document does not finalize the Studio's typography, hero, layout composition, imagery style, template artwork, or final visual identity. Those decisions remain open until the owner supplies and reviews reference screenshots and URLs.

## 2. Corrected product positioning

### Product category

Staycation Studio is a specialist web-design service that plans, designs, and builds static hospitality websites. It helps property owners present approved information clearly and professionally, especially on mobile, then routes inquiries to channels the owner already operates.

It is not:

- A villa, resort, rental-property operator, or booking marketplace.
- A self-service page builder that publishes a finished website immediately.
- A reservation engine, availability system, payment processor, client portal, or CMS.
- A multi-client hosting platform in release 1.
- A claim that choosing a sample design produces a completed site without Studio review and client content approval.

### Primary audience

- Philippine staycation and vacation-rental owners who need a credible web presence outside social-media listings.
- Private-resort and small hospitality operators who need property information, policies, directions, and inquiry paths organized clearly.
- Operators comparing a focused static website with a larger custom or booking-platform project.

### Core value proposition

Staycation Studio gives hospitality owners a professionally designed starting point, then adapts it around the client's approved brand, property content, and business needs. The result is a fast, accessible static website with clear external inquiry paths—not an invented booking system.

### Message hierarchy

The final wording is an owner approval, but the homepage message order should communicate:

1. **What the business is:** a professional website-design service for staycation and rental-property owners.
2. **What the client receives:** a customized static property website based on a curated design direction.
3. **How choice works:** browse three sample designs, select a starting point, and prepare a project brief.
4. **Why the process is credible:** transparent scope, client-approved content, accessible implementation, and manual review.
5. **What happens next:** copy the brief and open Messenger for a human scope conversation.

No launch message may rely on fabricated testimonials, client logos, ratings, awards, booking results, or business-performance claims.

## 3. Brand and experience model

The platform contains connected but distinct experiences:

| Experience | Purpose | Primary audience | Brand owner | Conversion action |
|---|---|---|---|---|
| Staycation Studio website | Explain and sell the design service | Property owners/operators | Staycation Studio | Browse designs, start customization, or contact the Studio |
| Sample design index | Compare the three supported directions | Prospects choosing a starting point | Staycation Studio | Open a complete sample or select a direction |
| Fictional sample website | Demonstrate the experience and quality of one direction | Prospects evaluating design fit | A clearly fictional demo brand | Return to Studio or customize this design |
| Configurator | Turn a chosen direction and supported options into a clear brief | Qualified prospects | Staycation Studio | Copy brief and open Messenger |
| Future real-client website | Present one client's approved property and inquiry channels | That client's guests | The client | Use approved external inquiry/booking channels |

The Studio may link into a demo, and a demo may provide a restrained path back to the Studio, but neither should visually masquerade as the other.

## 4. Revised primary navigation

### Recommended Studio navigation

The Studio wordmark links to Home and avoids using a separate Home item when space is constrained.

1. **Designs** — index of Coastal Luxury, Urban Modern, and Cozy Escape.
2. **Services** — service fit, packages, inclusions, exclusions, and owner-approved pricing status.
3. **Process** — discovery, content approval, customization, design/build, review, and launch.
4. **About** — Studio principles and working approach without invented credentials.
5. **FAQs** — scope, content, ownership, revisions, hosting, and external inquiry limits.
6. **Start a project** — primary header action leading to the configurator introduction.

**Contact** remains directly accessible from the footer, Services, FAQs, and configurator. If the owner prefers direct contact as a global header action, that is an explicit later navigation decision; it should not compete visually with “Start a project.”

### Demo-site navigation

Each sample website uses property-oriented navigation appropriate to its content, not the Studio's sales navigation. A small, persistent disclosure/context link may say “Fictional sample website by Staycation Studio” and provide “Back to Staycation Studio.” The demo's main navigation should otherwise behave like a property website so prospects can evaluate the delivered experience.

### Mobile navigation requirements

- Preserve the same information hierarchy as desktop.
- Keep the menu trigger labeled and expose expanded state.
- Use at least 44×44 CSS pixel primary targets.
- Preserve visible focus, logical order, Escape/close behavior where a scripted panel is used, and focus restoration.
- Do not hide the primary project-start path behind ambiguous icon-only controls.

## 5. Revised Studio homepage content strategy

The homepage must sell the Studio before it presents any fictional property. The exact composition and visual treatment remain open pending references.

### Recommended content order

> **Implemented order (2026-12-12, owner decision):** hero → sample designs → "Meet the developer" → how it works → pricing → FAQ → contact. The developer section sits directly after the designs at the owner's request, earlier than the credibility position this plan recommends; the plan below is kept for reference.

1. **Studio value proposition**
   - State the business category, target customer, and deliverable in the first viewport.
   - Use one primary action toward the design-selection/customization journey and one subordinate action toward the sample designs or services.
   - Do not use Casa Amihan's name, property headline, or fictional brand as the page's primary identity.

2. **Three design directions**
   - Introduce Coastal Luxury, Urban Modern, and Cozy Escape as curated starting points.
   - Give each direction equal status and a consistent set of comparison information.
   - Link to the full static demo and offer a clearly labeled selection action.

3. **What the Studio designs**
   - Explain supported property information such as overview, galleries, amenities, rates, policies, directions, and external inquiry links.
   - Frame these as configurable capabilities, not facts about a fictional property or promises that every package contains every feature.

4. **Services and packages**
   - Show intended customer, deliverables, exclusions, and next step.
   - Omit numeric pricing until the owner approves amounts and terms; never publish planning placeholders.

5. **Working process**
   - A concise sequence: choose a direction, define needs, approve content, design/build, review, and launch.
   - Make the human design and approval work visible so the configurator is not mistaken for automatic site generation.

6. **Customization invitation**
   - Explain the lightweight client-side flow, the illustrative preview, the copyable brief, and the manual Messenger handoff.
   - State that nothing is saved remotely.

7. **Credibility without fabricated social proof**
   - Use process transparency, sample quality, accessibility/static principles, explicit scope, and content governance as evidence.
   - Do not add fake testimonials, reviews, customer counts, partner logos, awards, or outcome metrics.

8. **FAQ preview and final action**
   - Address the highest-friction questions and give one clear path to start a brief or contact the Studio.

### Content guardrails

- Use buyer language rather than internal terms such as “Gate A,” “fixture,” “prototype token,” or “implementation batch” on public Studio pages.
- Explain fictional status succinctly where a sample is introduced; do not make the entire Studio homepage read like a legal or technical warning.
- Keep benefits specific and supportable. Avoid vague agency slogans that could describe any digital service.
- Distinguish a curated starting design from a fixed, one-size-fits-all template.

## 6. Three-template browsing experience

### Design-index purpose

The Designs index should help a non-designer recognize which direction fits their business without forcing them to interpret abstract typography or color terminology. It is a guided comparison, not a theme marketplace or endless gallery.

### Comparable information for each direction

Each design entry should eventually include:

- Direction name and plain-language positioning.
- Best-fit property/business characteristics, stated as guidance rather than eligibility rules.
- A representative screenshot or approved visual preview.
- A concise description of typography character, layout rhythm, image treatment, and surface character.
- Approved palette choices available in the configurator.
- “View full sample” and “Customize this design” actions.
- A visible “Fictional sample” label when the preview depicts a fictional property.

### Required differentiation

The three directions must remain meaningfully distinct in all five dimensions already established by the baseline:

| Direction | Intended character | Differentiation obligation |
|---|---|---|
| Coastal Luxury | Calm, spacious, refined hospitality | Editorial typography, open rhythm, broad imagery, restrained surfaces, approved coastal palette |
| Urban Modern | Structured, architectural, confident | Stronger grid logic, tighter rhythm, controlled crops, crisp surfaces, approved urban palette |
| Cozy Escape | Warm, intimate, approachable | Human-scale typography, layered rhythm, tactile crops, softer surfaces, approved warm palette |

These are positioning boundaries, not finalized artwork. Reference review may refine them, but no direction may be reduced to a color swap over identical composition.

### Browsing behavior

- The full design card/entry is not made ambiguously clickable when it contains multiple actions.
- Selection state uses text and boundaries in addition to color.
- Visitors can return from a demo to the same design-index context using normal browser navigation.
- A visitor may enter the configurator directly; a selected demo simply provides a clearer preselection.
- No auto-advancing carousel is required. A static, responsive comparison is preferred unless references establish a stronger accessible pattern.

## 7. Fully static demo routing approach

### Proposed route model

```text
/
├── /designs/
│   ├── /designs/coastal-luxury/
│   ├── /designs/urban-modern/
│   └── /designs/cozy-escape/
├── /services/
├── /process/
├── /about/
├── /faqs/
├── /customize/
└── /contact/
```

The existing `/portfolio/` terminology may be retained instead of `/designs/` if the owner prefers it after reference and navigation review. One public label and route family should be chosen; do not maintain duplicate public indexes merely to preserve planning language.

### Rendering boundary

- Every Studio and demo route is generated as static HTML by Astro 7.
- Demo pages use `.astro` layouts/components and typed fictional data.
- No demo route needs SSR, an API, a database, authentication, remote persistence, or runtime client selection.
- Each design ID is an explicit allowlisted union: `coastal-luxury`, `urban-modern`, or `cozy-escape`.
- Studio and demo layouts, metadata, navigation, tokens, and content modules remain structurally separate.
- Shared code is limited to content-neutral primitives, accessibility behavior, asset handling, and stable domain types.

### Casa Amihan treatment

Casa Amihan remains the current internal Coastal Luxury study. After reference approval, the owner may choose one of three paths:

1. Refine it into the Coastal Luxury sample after Gate C content and asset approval.
2. Keep it as an internal historical prototype and create a new fictional Coastal Luxury sample.
3. Reuse only selected structure or content concepts while replacing its brand and artwork.

None of these choices authorizes deletion of the existing prototype or public use of pending assets/content.

## 8. Template selection and the React configurator

### Handoff contract

“Customize this design” links to the single `/customize/` route with an allowlisted public design identifier, for example `?design=coastal-luxury`. The identifier is a convenience, not trusted state.

On the client:

1. The React island parses the identifier.
2. A known value preselects the matching design and approved default palette.
3. An absent or invalid value falls back to the documented direct-entry state without error or unsafe interpolation.
4. The selected design is shown in the review and generated brief.
5. No business name, private note, full brief, or other client information is placed in the URL.

### Configurator scope

The existing five-stage model remains appropriate:

1. Essentials — business name and chosen direction.
2. Brand — approved palette/accent options for that direction.
3. Site needs — structure, sections, and supported static features.
4. Preview — illustrative representation, never a finished/saved website.
5. Brief — deterministic summary, clipboard action, manual-copy fallback, and Messenger handoff.

### Product-behavior requirements

- Entering from a demo should feel like continuing a decision, not restarting from zero.
- The user can change direction and understand any dependent palette reset before it happens.
- The preview demonstrates the selected system through typography, rhythm, imagery treatment, surfaces, and color—not a palette-only skin.
- The same validated state always yields the same brief.
- State remains in the active React session only; refresh clears it.
- Messenger remains a manual external handoff. The interface never claims the brief was saved, submitted, sent, or received.

The direct-entry default is still Coastal Luxury in the existing baseline. Reference review may confirm or change that default, but any change must be explicit across requirements, UI copy, reducer defaults, tests, and brief generation.

## 9. Studio brand versus fictional demo brands

### Studio brand responsibilities

- Express professional expertise, commercial clarity, and a reliable working process.
- Own service descriptions, package language, process, FAQs, configurator, and inquiry handoff.
- Use Studio metadata, navigation, footer, wordmark/logo, and approved contact channels.
- Speak to property owners as prospective clients.

### Demo-brand responsibilities

- Demonstrate one hospitality website direction through a coherent fictional property identity.
- Use its own property-oriented navigation, copy tone, theme tokens, and fictional content module.
- Speak as a sample property experience while clearly disclosing that it is fictional and not bookable.
- Never inherit Studio services, package pricing, internal status language, or contact details as if they belonged to the property.

### Disclosure pattern

The disclosure should be clear without making a public demo feel like technical documentation:

- At the design index: visible “Fictional sample website” status beside the sample name.
- On the demo route: concise text before or adjacent to the first heading, such as “Fictional sample website created by Staycation Studio — not a real or bookable property.”
- At inquiry-like conversion points: actions point back to the Studio and say “Customize this design” or “Plan your property website,” never “Book” or “Check availability.”
- In metadata/footer: repeat fictional status in plain language.

Internal labels such as “internal draft,” asset IDs, pending-photo notes, and Gate references remain restricted to local review builds and documentation.

## 10. Inspiration and reference evaluation framework

No final art direction should be inferred from generic trend recommendations before owner references arrive. Screenshots and URLs will be treated as evidence of preferences to analyze, not pages to copy.

### 10.1 Reference intake record

Create one record per screenshot or URL:

| Field | Required note |
|---|---|
| Reference ID | Stable short identifier |
| Source | URL or supplied screenshot filename |
| Captured/reviewed date | Date the reference was assessed |
| Viewport/context | Desktop, mobile, full page, section, interaction state |
| Owner reaction | What specifically feels successful or unsuccessful |
| Intended target | Studio brand, homepage, design index, one demo direction, or configurator |
| Rights/use | Inspiration-only, licensed candidate, owner-owned, or unknown |
| Volatility | Whether the live URL may change and whether a screenshot is needed for review history |

The owner should identify elements they like and dislike where possible. “Make it like this” is decomposed into observable characteristics before any design decision.

### 10.2 Analysis dimensions

For each reference, record observations under:

1. **Positioning clarity** — can the visitor identify the business, audience, offer, and next action quickly?
2. **Information architecture** — navigation depth, section order, content grouping, and route expectations.
3. **Composition** — grid, alignment, asymmetry, density, whitespace, section transitions, and mobile reflow.
4. **Typography** — role contrast, scale, weight, measure, rhythm, personality, and licensing implications.
5. **Imagery** — subject matter, art direction, crop logic, sequencing, overlays, caption/credit treatment, and asset requirements.
6. **Color and surfaces** — palette roles, contrast, borders, shadows, radii, texture, and whether effects support meaning.
7. **Navigation and interaction** — affordances, states, keyboard/touch viability, motion purpose, and reduced-motion equivalent.
8. **Conversion strategy** — primary/secondary actions, service evidence, package clarity, and path into customization or contact.
9. **Brand voice** — specificity, warmth, confidence, local relevance, and credibility of claims.
10. **Distinctiveness** — which choices feel authored and ownable versus interchangeable agency/AI patterns.

### 10.3 Fit and feasibility checks

Score or classify each relevant observation:

- **Adopt:** directly supports Staycation Studio's goals and can be expressed originally.
- **Adapt:** useful principle, but must change for the product, content, accessibility, or static architecture.
- **Reject:** conflicts with clarity, brand separation, accessibility, performance, licensing, honesty, or scope.
- **Investigate:** insufficient evidence; requires another viewport/state or owner clarification.

Every adopted/adapted idea must pass these questions:

- Does it help sell a professional web-design service rather than a fictional stay?
- Is it suitable for Philippine hospitality owners and the available content?
- Can it work at 375, 768, 1024, and 1440 CSS pixels without losing hierarchy?
- Can it meet WCAG 2.2 AA, keyboard/touch use, zoom/reflow, and reduced-motion requirements?
- Can Astro render its essential content statically with minimal JavaScript?
- Does it require unapproved fonts, photos, video, scripts, or third-party services?
- Is it sufficiently transformed to avoid copying a competitor's protected branding, artwork, copy, or distinctive trade dress?
- Can the Studio sustain it consistently across the homepage, design index, services, and configurator?

### 10.4 Synthesis deliverable after reference review

Before UI implementation resumes, produce an owner-reviewable art-direction decision containing:

- Three to five approved principles.
- Explicit anti-patterns and rejected reference traits.
- Studio-versus-demo visual separation rules.
- Homepage composition hypothesis at mobile and desktop.
- Typography candidates with license/loading implications, not a final font claim until approved.
- Imagery/artwork brief and asset-rights requirements.
- Palette/surface hypotheses with measured contrast assignments.
- One low-fidelity structural direction and, if necessary, one controlled alternative—not a broad set of arbitrary concepts.
- A reference matrix showing which observed principles informed each decision.

Do not download assets or reproduce reference-page artwork during analysis unless rights and task scope explicitly allow it.

## 11. Visual quality acceptance criteria

These criteria define the future review gate without prematurely choosing the artwork.

### Product and brand clarity

- The first viewport clearly identifies Staycation Studio as a web-design business for hospitality-property owners.
- The Studio wordmark, services, process, and project-start action cannot be mistaken for a property brand or booking interface.
- Demo routes feel like complete hospitality examples while retaining concise fictional disclosure and a clear return path to the Studio.
- Internal technical language is absent from public-facing copy.

### Authored visual quality

- The approved owner references are traceably interpreted rather than superficially imitated.
- Composition shows intentional hierarchy, alignment, proportion, and responsive transformation; it does not rely on a stock landing-page sequence alone.
- The three designs remain distinguishable in grayscale and without reading their labels, through typography, rhythm, imagery, and surfaces as well as color.
- Imagery has a documented subject/crop/sequence rationale and verified rights.
- Decorative treatments support the hospitality/service story and do not compete with content or conversion.

### Explicit generic-pattern rejection

Reject or substantially justify:

- Oversized vague slogans that do not explain the service.
- Interchangeable stock imagery presented without a content/art-direction rationale.
- Repeated rounded cards for every section regardless of content semantics.
- Gradient blobs, glow effects, glass panels, and decorative noise used as substitutes for composition.
- Generic bento layouts, floating dashboard metrics, or SaaS interface motifs unrelated to hospitality design services.
- Fabricated counters, testimonials, ratings, partner logos, and trust badges.
- Excessive pill labels, icon decoration, parallax, or reveal animation.
- Three “templates” that share identical layout and differ only in color.

### Usability and accessibility

- One primary action exists in each decision region; secondary actions are visibly subordinate.
- Body copy remains at least 16 px with readable measure and line height.
- Normal text reaches 4.5:1 contrast; large text and meaningful non-text boundaries reach 3:1.
- All primary controls reach at least 44×44 CSS pixels and work without hover.
- Focus is visible and unobscured; source order and visual order remain coherent.
- No horizontal overflow, clipped meaningful text, fixed-width mobile structure, or sticky overlap occurs at required review widths.
- Essential content and actions work without motion; reduced-motion users receive equivalent state and orientation.

### Technical and evidence gate

- Essential Studio and demo content is server-rendered to static HTML.
- Only the configurator and proven small interactions hydrate.
- Full-page screenshots are reviewed at 375 and 1440; responsive checks also cover 768, 1024, landscape where relevant, and 200% zoom.
- Review includes actual typography metrics, licensed imagery/crops, navigation states, focus, contrast measurements, and disclosure treatment.
- No page family expands until the representative Studio direction is approved or exceptions are recorded.

## 12. Small, controlled implementation sequence

Implementation remains blocked on reference/art-direction approval. Once approved, use this sequence:

1. **Reference synthesis and owner decision**
   - Analyze supplied screenshots/URLs with section 10.
   - Approve the Studio art-direction principles, anti-patterns, and representative homepage hypothesis.

2. **Planning-baseline reconciliation**
   - Update the seven affected planning documents in one documentation-only batch.
   - Resolve route terminology (`/designs/` versus `/portfolio/`), direct-entry configurator default, demo identities, and asset requirements.

3. **Content and route boundary preparation**
   - Define Studio copy/content modules and explicit demo records.
   - Preserve Casa Amihan; plan its future route/status without deleting or publicly promoting it.

4. **One representative Studio homepage slice**
   - Implement the Studio shell, first viewport, and three-design browsing section only far enough to judge the new business direction.
   - Do not build the full page set or configurator in the same batch.

5. **Controlled visual review gate**
   - Capture genuine 375 and 1440 screenshots plus focused navigation/design-browser states.
   - Review business clarity, originality, typography, composition, imagery, alignment, accessibility, and brand separation.
   - Resolve or explicitly accept findings before expansion.

6. **Complete the Studio homepage**
   - Add approved services, process, customization explanation, credibility content, FAQ preview, and final action.

7. **Build sample routes one direction at a time**
   - Start with the approved Coastal Luxury direction and decide Casa Amihan's role.
   - Review it before implementing Urban Modern, then Cozy Escape.
   - Confirm each direction changes all five required visual dimensions.

8. **Connect the React configurator**
   - Add allowlisted selection handoff, five-stage customization, deterministic brief, clipboard/manual-copy fallback, and manual Messenger action.

9. **Add remaining Studio routes and complete QA**
   - Services, Process, About, FAQs, Contact, metadata, route/link checks, accessibility review, and launch preparation.

No step adds a backend, database, authentication, payment processing, remote persistence, or multi-client deployment pipeline.

## 13. Existing documentation to update after reference approval

Do not partially edit these sections before the references and route terminology are approved; coordinated changes prevent contradictory sources of truth.

| Document | Sections requiring reconciliation |
|---|---|
| `PROJECT_REQUIREMENTS.md` | Product definition/outcomes; Studio homepage and portfolio scope; success measures; prospect stories; navigation/demo/configurator requirements; controlled visual gate; acceptance criteria; owner decisions |
| `SITEMAP_AND_USER_FLOWS.md` | Studio sitemap; primary navigation; homepage order; one-flagship route; discover/qualify flow; demo-to-configurator flow; navigation/cross-link matrix; demo owner decisions |
| `DESIGN_SYSTEM.md` | Studio visual direction and message hierarchy; Studio versus demo brand rules; three-direction definitions after references; generic-pattern exclusions; design-review gate; any approved typography, composition, imagery, or surface changes |
| `COMPONENT_ARCHITECTURE.md` | Page/component map; target route structure; separate Studio/demo shells; three explicit demo configurations; theme-selection handoff; data-directory examples; validation invariants |
| `IMPLEMENTATION_PLAN.md` | Delivery order; Gates A/B/C; representative-page target; Phase 1–3 sequence; three-demo rollout; screenshot evidence and completion definition |
| `FLAGSHIP_PROTOTYPE_BRIEF.md` | Status note explaining that Casa Amihan is a preserved internal Coastal Luxury study, no longer the primary homepage direction; any later approved role after reference review |
| `ASSET_REGISTER.md` | Preserve Casa Amihan records; add separate Studio identity/artwork records and separate asset groups for all three demos; update approval ledger only with actual decisions |

This document should also receive a status update when the owner approves the reference synthesis. It remains the pivot decision record rather than a substitute for the detailed technical sources above.

## 14. Current conflicts and resolutions

| Existing baseline | New owner direction | Planning resolution |
|---|---|---|
| Current root implementation is Casa Amihan | Root homepage must represent Staycation Studio | Preserve code now; plan a later Studio-root replacement and an explicit Casa Amihan route/status decision |
| Baseline sitemap centers one flagship demo | Visitors must browse three full sample directions | Replace the single-demo model with an explicit three-route design family after route-label approval |
| Implementation plan builds the reusable template before the Studio | The Studio is the primary product and must establish the sales experience | After references, move the representative Studio homepage gate ahead of full template expansion while retaining Astro-first reusable boundaries |
| Gate B evaluated a single-property page | Owner rejected that page as the product direction and found it generic | Treat that review as a rejected/redirected prototype outcome; establish a new Studio-focused visual gate |
| Casa Amihan brief anticipates possible flagship promotion | Casa Amihan must not define the Studio homepage | Keep it internal unless separately approved as one Coastal Luxury sample |
| Existing public terminology uses Portfolio/flagship | New direction emphasizes browsing Designs/examples | Owner must choose final label and route family; avoid duplicate navigation concepts |
| Configurator baseline defaults to Coastal Luxury | Visitors can arrive after selecting any of three designs | Preserve allowlisted direct-entry behavior; preselect the chosen design on demo handoff and explicitly decide the direct-entry default |
| Existing Studio visual baseline is provisional | Owner considers the current output generic/AI-like | Do not finalize fonts, hero, composition, or artwork until reference analysis and owner approval |

## 15. Owner decisions needed next

1. Supply representative screenshots and/or URLs, ideally with notes about what should and should not influence the Studio.
2. Choose whether the public label/route family is **Designs** (`/designs/`) or **Portfolio** (`/portfolio/`).
3. Confirm whether Casa Amihan should be considered for the future Coastal Luxury sample or remain an internal historical study.
4. Confirm the direct-entry configurator default after the three-design browsing model is reviewed.
5. Approve or revise the Studio message hierarchy before public copy is written.
6. Approve the final navigation priority and whether Contact or Start a project is the global header action.
7. Resolve Studio logo/wordmark, final typography licensing, imagery/artwork sourcing, and contact details only after the reference synthesis identifies what is needed.

**Resolved 2026-12-12:** the Studio homepage art direction and typography are decided. The owner chose Direction A (refined editorial: Newsreader + Hanken Grotesk, paper/pine/ink with a brass accent, self-hosted OFL fonts). See "Studio homepage design system" in `docs/DESIGN_SYSTEM.md`. Logo/wordmark, imagery sourcing beyond the registered Unsplash photos, and contact details remain open.

**Resolved 2026-12-12 (item 2 and the sample names):** the route family is **Designs**. Each sample is a complete standalone website for a fictional property, with its own brand and six pages: Condo & Apartment is NOIR Residence at `/designs/condo-apartment/` (built), Resort & Villa is Tide House at `/designs/resort-villa/`, and Staycation House is Weekend Home at `/designs/staycation-house/` (both not started; their homepage cards show "Coming soon"). The process for building one is the project skill `.claude/skills/new-sample-site/SKILL.md`.

Pricing, commercial terms, Messenger destination, production domain, legal text, hosting ownership, and client publication policy remain unresolved owner decisions and must not be invented.
