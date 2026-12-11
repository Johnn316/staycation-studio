# Staycation Studio — Project Requirements

Status: Initial product baseline for owner review
Planning date: 2026-11-11
Implementation status: Not started

## 1. Product definition

Staycation Studio is a specialized Philippine web-design service with two connected, fully static products:

1. **Studio marketing website** — explains the service, establishes trust, shows a clearly labeled flagship demonstration, presents proposed introductory packages, guides a prospect through a design configurator, and hands the resulting brief to Messenger.
2. **Reusable property website template** — a configurable Astro site delivered to a staycation owner, private resort, vacation rental, or multi-property operator without forking the rendering system per client.

The first release is a lead-qualification and property-presentation product, not a booking platform. It must help a prospective client understand the offer and help a guest understand a property, while routing all inquiries to approved external contact channels.

The current repository develops the Studio website and one reusable flagship single-property template. It is not a multi-client hosting system. When a real paying client is accepted, that client will receive an isolated configuration, repository, and deployment. Release 1 must keep the shared property components extractable later without building a synchronization or multi-tenant deployment pipeline now.

### Product outcomes

- A prospect can evaluate fit, indicative scope, and visual direction without a sales call.
- A prospect can produce a deterministic, human-readable brief and manually paste it into Messenger.
- A property operator can receive a fast, maintainable, brand-specific static website using approved business content.
- A guest can understand the property, rates, capacity, rules, location, and next inquiry step on a phone.

### Success measures for the initial release

These are measurement definitions, not promised business outcomes. Analytics are out of scope until separately approved.

- 100% of required public routes build as static HTML.
- The configurator completes at 375 px without horizontal scrolling or pointer-only actions.
- Every published client fact has a traceable approval state.
- Every primary page has one clear next action.
- Core pages meet the documented WCAG 2.2 AA acceptance checks.
- No unapproved property claim, testimonial, review, availability statement, or contact detail reaches the built output.

## 2. Target customers and users

### Primary customer segments

| Segment | Typical need | Initial product fit |
|---|---|---|
| Single-property owner | A credible, mobile-friendly home for property information and inquiries | Single-property package |
| Private resort operator | Strong imagery, capacity/rates clarity, directions, policies, inquiry handoff | Single-property package with richer sections |
| Multi-unit accommodation operator | Shared brand plus distinct property or room information | Multi-property package |
| Growing hospitality business | A differentiated visual system or nonstandard content structure | Custom quotation |

### User groups

- **Prospect/owner:** compares services, explores styles, creates a brief, contacts the Studio.
- **Property guest:** evaluates a property and chooses an external inquiry or booking channel.
- **Studio operator:** validates content, configures a client build, performs quality checks, and publishes only approved data.
- **Client approver:** confirms business facts, media rights, rates, policies, directions, and contact channels before publication.

### Jobs to be done

- “Help me see what kind of site fits my property without making me understand web-design jargon.”
- “Show me what is included and what is only an indicative proposal before I inquire.”
- “Let me send the Studio an organized request through the channel I already use.”
- “Help my guests find accurate property details quickly and contact me through an approved channel.”

## 3. Scope

### 3.1 Studio marketing website — in scope

- Homepage with positioning, audience fit, offer summary, process, flagship demo entry, FAQ preview, and primary inquiry action.
- Portfolio area with one clearly labeled fictional flagship demonstration at launch; no fabricated client work.
- Services page with proposed introductory package structure and clearly marked provisional prices.
- Browser-only design configurator.
- About/process page focused on working method and content responsibilities; no invented credentials.
- FAQ page addressing scope, hosting, content, revisions, ownership, timelines only after owner approval, and external booking limitations.
- Contact page with approved Messenger handoff plus optional approved email/telephone links.
- Legal placeholders only if owner supplies/approves the required policies; absence must not be disguised.
- Static metadata, social preview metadata, canonical URLs after production domain approval, sitemap, and robots rules.

### 3.2 Reusable staycation template — in scope

- Hero and property introduction.
- Property overview and key facts.
- Property and room/accommodation galleries.
- Amenities grouped by guest need.
- Rates and packages with qualifying notes and effective-date support.
- Capacity and accommodation details.
- Location summary, directions, and external Google Maps link.
- House rules, check-in/out guidance, and cancellation/policy content supplied by the client.
- Approved Messenger, WhatsApp, telephone, email, social, and external-booking links.
- A future multi-property index and statically generated property detail routes, deferred until a real operator need justifies the expansion.
- Per-client brand theme, section flags, navigation, metadata, and contact configuration.
- Visible “Demonstration property — fictional example” labeling wherever demo content could be mistaken for a live offer.

### 3.3 Configurator — in scope

The configurator is one React island containing a typed state machine and pure brief generator. The visitor sees five short stages—Essentials, Brand, Site needs, Preview, and Brief—while conditional controls are progressively disclosed inside those stages. It will:

1. Explain that the preview is illustrative and nothing is saved remotely.
2. Collect business name with a conservative maximum length and whitespace normalization.
3. Offer exactly three style directions: Coastal Luxury, Urban Modern, and Cozy Escape.
4. Offer approved palette presets appropriate to the selected direction.
5. Allow an accent choice only from tested tokens in release 1; a free-form color picker is deferred until accessible foreground/surface pairing can be guaranteed.
6. Collect single-page or multi-page structure.
7. Collect required and optional sections; required information cannot be silently removed.
8. Collect feature choices limited to supported static capabilities.
9. Show a representative brand preview, explicitly not a completed website.
10. Present a review step and deterministic plain-text brief.
11. Copy via the Clipboard API when available, announce success/failure, and preserve a selectable text fallback.
12. Open an approved Messenger destination in a new tab without automatically sending or placing the full brief in a URL.

Visible release defaults are: Coastal Luxury, its default accessible palette/accent, single-page structure, core property sections enabled, and optional features off. Business name remains blank and required. Defaults are editable and repeated in the review; they are never hidden assumptions. The active-tab session preserves values during back/forward steps in React state. Release 1 has no backend, local storage, `sessionStorage`, or other remote/local persistence after refresh or browser closure.

### 3.4 Proposed service structure

Prices are deliberately not invented in this plan. The owner must approve amounts, inclusions, tax treatment, and commercial terms before publishing.

| Offer | Proposed scope boundary | Price display |
|---|---|---|
| Single-property website | One property, approved core sections, one configured brand, external inquiry links | “Introductory proposal: ₱[OWNER TO APPROVE]” |
| Multi-property website | Shared brand, property index, multiple statically generated property pages, agreed content limits | “Introductory proposal from ₱[OWNER TO APPROVE]” |
| Custom design quotation | Nonstandard information architecture, bespoke components, or integrations separately assessed | “Custom quotation after scope review” |
| Optional maintenance | Agreed content updates and technical upkeep under a defined cadence and limit | “Optional plan: ₱[OWNER TO APPROVE] / [period]” |

All pricing UI must include: “Proposed introductory pricing; final scope and quotation require confirmation.” It must not imply hosting, domain registration, copywriting, photography, booking operations, or unlimited revisions unless explicitly included.

## 4. User stories

### Studio prospects

- As a property owner, I can identify whether the Studio serves my type of business within the first viewport.
- As a cautious buyer, I can distinguish included scope, optional work, exclusions, and provisional pricing.
- As a mobile user, I can complete the configurator with touch or keyboard and move backward without losing entries.
- As a prospect, I can compare three curated directions without being asked to make professional design decisions from scratch.
- As a prospect, I can review exactly what will be copied before invoking clipboard access.
- As a prospect whose clipboard is blocked, I can manually select the full brief.
- As a prospect, I can open Messenger and paste the brief myself without the site claiming it sent anything.

### Property guests

- As a guest, I can learn capacity, amenities, rates, rules, and location without creating an account.
- As a guest, I can tell whether a rate has conditions and when it was last confirmed.
- As a guest, I can use an approved inquiry link with a specific accessible label.
- As a keyboard or screen-reader user, I can navigate galleries, accordions, and external actions with equivalent information.

### Studio operator and client approver

- As the Studio operator, I can configure a new client through typed data rather than edit component markup.
- As the Studio operator, I can omit unavailable optional sections without empty headings or broken navigation.
- As a client approver, I can review a content inventory that distinguishes draft, approved, and do-not-publish fields.
- As the Studio operator, I can build all enabled property routes ahead of deployment and detect missing required data.

## 5. Functional requirements

### FR-01 Navigation and route behavior

- Each experience has a distinct header/footer and visual identity while sharing only approved primitives.
- Current navigation state is exposed visually and semantically.
- Mobile navigation is operable without hover, closes predictably, restores focus to its trigger, and cannot trap keyboard focus.
- Internal links resolve in the static build; external links disclose their destination in link text or accessible context.

### FR-02 Content and publishing safety

- Studio, demo, and client content live in separate modules/directories.
- Demo pages carry a persistent, prominent fictional-demonstration label near the first heading and near inquiry-like CTAs.
- Real-client publication requires an approval record for identity, contacts, rates, policies, location, claims, and asset rights.
- Empty optional data removes the corresponding section and navigation item.

Content must occupy exactly one publishing class:

- **Internal draft/demo:** local development material that may be incomplete or use conspicuous placeholders. It is excluded from public production artifacts and must not be presented as portfolio work.
- **Approved fictional portfolio content:** intentionally fictional, rights-cleared material approved for public demonstration. It is labeled “Fictional demonstration” in visible content and metadata and never implies a real client, address, availability, review, or bookable offer.
- **Approved real client content:** client-supplied or client-approved facts and assets with traceable publication approval. It lives only in that client’s isolated configuration/repository/deployment and never imports draft or fictional portfolio records.

### FR-03 Services and pricing

- Each package states intended customer, included deliverables, exclusions, and next step.
- Every numeric price is marked proposed/provisional until owner approval is recorded.
- No package promises bookings, revenue, launch speed, ranking, availability, or instant generation.

### FR-04 Configurator state and validation

- State uses explicit domain unions; no `any` and no arbitrary style identifiers.
- The perceived flow is stable and limited to five stages: Essentials → Brand → Site needs → Preview → Brief. Business/style, palette/accent, and structure/sections/features use subgroups within those stages rather than extra top-level steps.
- Users can move backward without data loss.
- Validation occurs when leaving a step or on blur, not on every keystroke.
- Invalid progression shows inline errors; multiple errors also produce a focusable linked summary.
- A text progress indicator announces “Step n of n” and current step name.
- Reset requires confirmation and returns focus to the first meaningful control.

### FR-05 Accent accessibility

- Release 1 uses a finite allowlist of accent/on-accent pairs that meet 4.5:1 for normal CTA text and 3:1 for meaningful boundaries.
- Accent is never the sole state indicator; selected cards also use text/icon/border treatment.
- Any future free-form accent input must calculate contrast against every assigned surface, select an approved foreground, reject unsafe combinations, and explain recovery.

### FR-06 Preview

- Preview reflects business name, style, palette, structure, and selected sections using representative content.
- Preview never displays invented property facts or implies it is a production-ready or saved site.
- At small widths, preview is in normal document flow rather than a compressed desktop frame.
- Preview changes are announced only when useful; it must not produce noisy live-region updates on every selection.

### FR-07 Brief generation and clipboard

- Brief output is a pure function of validated state and follows a fixed section order.
- It includes business name, selected direction/palette/accent, structure, selected sections, selected features, client-content responsibilities, and a request for scope confirmation.
- It omits unselected optional features and never adds price, schedule, property facts, or services.
- Copy result uses a polite status region and does not steal focus.
- Failure leaves the brief visible and focused/selectable with manual-copy instructions.

### FR-08 Inquiry links

- Messenger opens an owner-approved public destination; no automatic message sending is claimed.
- The configurator brief is not placed in a query string in release 1; the user pastes it manually.
- WhatsApp prefilled text, if enabled for a client template, uses the platform’s approved URL form, contains no sensitive data, and is safely encoded.
- Telephone, email, map, social, and booking links are generated from validated configuration and checked before launch.

### FR-09 Galleries and media

- Hero media reserves dimensions and is not lazy-loaded when it is the likely LCP image.
- Below-fold images use Astro’s asset pipeline where importable, responsive AVIF/WebP output where practical, intrinsic dimensions/aspect ratios, and lazy loading.
- Gallery controls expose position, previous/next actions, and keyboard support. A static grid is preferred over a carousel when content permits.
- Every meaningful image has client-approved alt text; decorative media has empty alt text.

### FR-10 Future multi-property support

These requirements preserve an expansion path but are not release-1 completion criteria. Implementation begins only after a justified multi-property use case is approved.

- One site configuration contains shared brand/contact defaults and an ordered array of properties.
- Each property has a stable slug and explicit overrides.
- Build-time route generation emits an index and one route per enabled property.
- Duplicate slugs, missing hero media, missing names, and invalid contact URLs fail validation before publication.

## 6. Nonfunctional requirements

### Architecture and security

- Astro 7 static output only. No server routes, actions, sessions, adapters for runtime rendering, databases, authentication, or payment processing.
- React 19 is limited to the configurator and only other interactions proven unreasonable with native HTML/CSS.
- Strict TypeScript remains enabled. Untrusted browser/storage data is parsed and narrowed.
- No secrets, private tokens, or unpublished client information in source, URLs, or static output.
- Dependencies are not added without explicit approval and a documented need.
- This repository produces the Studio and reusable flagship template only. Real paying clients use isolated configurations, repositories, and deployments; release 1 includes no client registry, multi-tenant build selector, or automated cross-repository synchronization.

### Accessibility

- Target WCAG 2.2 AA.
- Semantic landmarks, one clear `h1`, logical headings, skip link, descriptive titles, and meaningful link labels.
- Normal text contrast ≥4.5:1; large text and non-text UI boundaries ≥3:1.
- Primary controls target at least 44×44 CSS px; WCAG’s smaller minimum is not used as the design target.
- Visible focus, logical order, no focus obscured by sticky UI, 200% zoom resilience, and enlarged-text reflow.
- Persistent labels and programmatically associated help/errors.
- Reduced-motion mode removes nonessential transforms/reveals; no auto-advancing content in release 1.

### Performance

- Zero client JavaScript for content-only pages and sections.
- Only the configurator island hydrates eagerly enough to support its task; default candidate is `client:visible` with a useful static introduction/fallback before hydration. Use `client:load` only if testing shows delayed availability harms the primary configurator route.
- No third-party runtime scripts, map embeds, chat widgets, trackers, or remote form processors without approval.
- Initial performance budgets to validate: ≤100 KB compressed first-party JavaScript on non-configurator routes, ≤180 KB on the configurator route, CLS ≤0.1, and LCP target ≤2.5 s at the 75th percentile once field measurement exists.

### SEO and discoverability

- Unique titles/descriptions, canonical URL after domain approval, Open Graph metadata with licensed imagery, and meaningful structured data only where facts are approved.
- Property pages may use `LodgingBusiness`-appropriate structured data only after field-by-field validation; never add aggregate ratings or offers not supported by client data.
- Demo pages are clearly labeled in visible content and metadata. Owner decides whether they are indexable.

### Maintainability

- Client data is separate from components and is validated at build time.
- Variant maps use complete, statically discoverable Tailwind class strings.
- Shared primitives remain small; Studio and template feature components do not import each other.
- Configuration schema changes carry a documented version/migration note.

## 7. Explicit exclusions

- Backend, API, database, accounts, authentication, admin CMS, or remote draft saving.
- Payment processing, availability calendar, reservation engine, channel manager, or booking confirmation.
- Automatic Messenger sending or claiming Messenger received a brief.
- User-generated reviews, fabricated testimonials, ratings, logos, or occupancy claims.
- Analytics, pixels, cookie consent tooling, live chat, map embeds, remote forms, or marketing automation without separate approval.
- Automated content scraping or reuse of Airbnb, Facebook, booking-platform, or competitor assets.
- Multilingual routes in release 1; architecture must not prevent later Filipino/English support.
- Dark mode in release 1; client palettes are branded light themes unless separately approved.
- Free-form accent colors, custom page builders, arbitrary drag-and-drop section ordering, and visual CMS editing.

## 8. Assumptions

- English is the release language; locally clear Philippine terminology and PHP formatting are used where owner-approved.
- The Studio will provide an approved Messenger destination before inquiry links are implemented.
- Clients supply or commission lawful imagery, copy facts, policies, rates, and contact details.
- Cloudflare Pages can host the generated `dist/` directory without a runtime adapter.
- The current repository develops the Studio and reusable flagship template. A future paying client receives an isolated configuration, repository, and deployment; shared-template extraction/versioning is deferred until the first client makes it necessary.
- Fonts will use a privacy/performance-conscious system stack initially or self-hosted licensed files later; no remote font request is assumed.

## 9. Acceptance criteria

### Studio release acceptance

- All approved sitemap routes generate in `astro build` with no runtime endpoint.
- Package inclusions/exclusions are visible and every price is clearly provisional.
- Demo content is labeled fictional above the fold and at conversion points.
- No unapproved claim, credential, testimonial, partner logo, or contact detail appears.
- One primary CTA per page is identifiable by text and hierarchy.

### Configurator acceptance

- All three directions and approved palettes are reachable by keyboard and touch.
- Back/next preserves state; step and selection state are programmatically exposed.
- Business-name and selection validation gives inline recovery guidance and correct focus behavior.
- Identical valid state yields byte-for-byte identical brief text.
- Unselected optional sections/features do not appear in the brief.
- Copy success and failure paths are tested; manual selection works when clipboard access is denied/unavailable.
- Messenger opens separately and no UI states that the brief was sent.
- Reset is confirmed and returns the configurator to documented defaults.

### Client-template acceptance

- Switching configuration changes content/branding without edits to core rendering components.
- The release-1 single-property configuration generates only enabled routes and sections; multi-property behavior is a later expansion with its own acceptance work.
- Rates, policies, contacts, directions, and external links match approved source data.
- Missing optional data produces no empty section; missing required data blocks release validation.
- Responsive, keyboard, focus, contrast, alt-text, reduced-motion, and external-link checks are completed at the defined viewports.

### Release evidence

- Build log, route inventory, responsive screenshots/checklist, keyboard checklist, contrast results, link-check record, content-approval checklist, and asset-license register.
- Any skipped check is reported as a remaining risk; no pass is inferred.

### Controlled visual-prototype gate

- One representative flagship single-property page is implemented before page-set expansion.
- Mobile and desktop screenshots are captured from the running site and reviewed for spacing, typography, imagery, alignment, responsive behavior, focus, contrast, and semantic structure.
- Review findings are resolved or explicitly accepted by the owner before the template or Studio expands to additional pages.

## 10. Unresolved owner decisions

1. Final package prices, inclusions, revision limits, tax treatment, payment terms, and maintenance cadence.
2. Approved Studio business name styling, logo, production domain, Messenger destination, email, and telephone details.
3. The future shared-template extraction and update policy between isolated client repositories; this is deliberately deferred and is not a release-1 pipeline requirement.
4. Demo property concept, fictional name/location level, asset licensing source, and whether demo routes should be indexed.
5. Initial font strategy: system stack or approved self-hosted licensed fonts.
6. Whether English-only release is sufficient and when Filipino/localized content is needed.
7. Exact client onboarding/revision/publishing approval policy and source-of-truth format.
8. Whether Cloudflare Web Analytics, a form service, embedded maps, or any other external service will ever be approved; none is assumed.
9. Ownership model for domains, hosting accounts, source code, and post-launch maintenance.
10. Limits for multi-property packages (property count, galleries, pages, and content migration).
