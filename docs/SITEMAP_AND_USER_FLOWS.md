# Staycation Studio — Sitemap and User Flows

Status: Proposed initial information architecture
Scope: Studio marketing site, reusable client template, configurator, inquiry handoff, and onboarding

## 1. Information-architecture rules

- Studio and client sites are separate visitor experiences with separate navigation and metadata.
- Every page has one clear primary task and a visible path to the next useful action.
- Routes are statically generated. Optional sections never create empty pages or dead navigation.
- Demo content is visibly and semantically labeled fictional wherever it could be mistaken for a live business.
- External destinations are labeled by action and platform; a link opening Messenger is not described as a completed inquiry.
- Single-page client sites use stable section IDs; multi-page sites use routes and may retain only the most useful in-page anchors.

## 2. Studio marketing sitemap

```text
/
├── /portfolio/
│   └── /portfolio/flagship-demo/
├── /services/
├── /customize/
├── /about/
├── /faqs/
├── /contact/
├── /privacy/            [only after policy approval]
└── /terms/              [only after terms approval]
```

### Route responsibilities

| Route | Primary question | Required content | Primary action |
|---|---|---|---|
| `/` | Is this Studio relevant and credible for my property? | Positioning, audience fit, flagship demo entry, offer summary, process, configurator entry, FAQ preview | Create your project brief |
| `/portfolio/` | What can the Studio design? | Clearly separated demo work and approved real client work when available | View flagship demo |
| `/portfolio/flagship-demo/` | What does a delivered property experience feel like? | Fictional label, representative template sections, explanation of demonstrated capabilities | Customize your direction |
| `/services/` | What can I buy and what is excluded? | Four service paths, provisional pricing label, inclusions, exclusions, client responsibilities | Create a brief / Request scope review |
| `/customize/` | What visual and content direction fits my business? | Intro, React configurator island, no-save notice, manual Messenger workflow | Copy project brief |
| `/about/` | How does the Studio work? | Principles, process, approval responsibilities, accessibility/static approach; no invented biography | Review the process / Start brief |
| `/faqs/` | What should I know before inquiring? | Scope, content, revisions, hosting/domain, timeline policy after approval, external booking limits | Still have a question? Contact us |
| `/contact/` | How do I start a conversation? | Approved channels, expected information, privacy warning not to send sensitive data | Open Messenger |
| `/privacy/`, `/terms/` | What policies apply? | Owner/legal-approved text only | Contextual contact link |

### Sample websites (decided 2026-12-12)

Each design direction is shown as a complete standalone website for a fictional property, not a page of the Studio site. Each has its own brand, header, navigation and footer, plus the shared "Fictional sample by Staycation Studio · Back to showroom" bar. The homepage design cards link to each site's home page.

| Design | Site | Route family | Status |
|---|---|---|---|
| Condo & Apartment | NOIR Residence | `/designs/condo-apartment/` | Built |
| Resort & Villa | Tide House | `/designs/resort-villa/` | Built 2026-12-14: six pages (Home, The Villas, Gallery, Amenities & Rates, Location, Inquire); card links to it ("View sample") |
| Staycation House | Weekend Home | `/designs/staycation-house/` | Built (six pages, card live, 2026-12-15) |

Every sample site has six pages (labels adapt to the property type):

| Page id | NOIR route | Purpose |
|---|---|---|
| `home` | `/designs/condo-apartment/` | Hero, overview, links into the site |
| `property` | `/designs/condo-apartment/residence/` | The unit or villa: facts, spaces, photos |
| `gallery` | `/designs/condo-apartment/gallery/` | All photos with lightbox and credits |
| `amenities-rates` | `/designs/condo-apartment/amenities-rates/` | Amenities, sample rates, house rules, booking terms |
| `location` | `/designs/condo-apartment/location/` | Generic area description and arrival steps |
| `inquire` | `/designs/condo-apartment/inquire/` | FAQ, what to include, example channels, Studio CTA |

`/designs/` itself has no index page yet. The page ids are typed in `src/data/demo/sample-site.ts`. The build process is `.claude/skills/new-sample-site/SKILL.md`.

### Studio primary navigation

Desktop order: Home, Portfolio, Services, Customize, About, FAQs, **Contact**. “Customize” is the task-oriented primary path; “Contact” remains a distinct direct alternative. On constrained widths, About and FAQs may be grouped under “Learn,” provided each remains directly reachable and the grouping is consistent.

Mobile order follows the same information sequence. The menu button is labeled, exposes expanded state, closes with Escape and a visible close action, and restores focus to the trigger.

### Homepage section order

1. Hero: audience, value, primary configurator CTA, secondary demo CTA.
2. Audience fit: single-property, private resort, multi-property.
3. Flagship demonstration: clearly fictional, capability-led.
4. What the website helps guests find: imagery, rates, capacity, rules, location, inquiry.
5. Service paths: concise comparison with provisional status.
6. Process: Discover → Content approval → Design/build → Review → Launch.
7. Configurator invitation.
8. FAQ preview.
9. Final inquiry CTA.

No testimonial section appears until genuine, publishable testimonials exist.

## 3. Reusable client-template sitemaps

### 3.1 Single-page mode

```text
/
├── #overview
├── #stay              [property/rooms]
├── #gallery
├── #amenities
├── #rates
├── #location
├── #rules
└── #contact
```

Required sections: hero/overview, property details/capacity, contact/inquiry. Gallery, amenities, rates, location, rules, and rooms are enabled only when approved content exists. Navigation is generated from enabled sections.

### 3.2 Multi-page single-property mode

```text
/
├── /stay/             [rooms/accommodations if applicable]
├── /gallery/
├── /amenities/
├── /rates/
├── /location/
├── /rules/
└── /contact/
```

Use this mode when sections contain enough unique information to justify separate routes. Do not split thin content solely to increase page count.

### 3.3 Multi-property mode

This is a deferred expansion model, not a release-1 route commitment. Implement it only after a real operator need defines the property count, shared content, comparison requirements, and commercial limits.

```text
/
├── /properties/
│   ├── /properties/{property-slug}/
│   └── ...
├── /amenities/        [shared amenities only, optional]
├── /rates/            [comparison/overview, optional]
├── /location/         [portfolio-level context, optional]
├── /rules/            [shared policies, optional]
└── /contact/
```

Each `/properties/{property-slug}/` page owns its property-specific overview, gallery, capacity, accommodation details, amenities, rates, location, rules, and inquiry action. Shared pages must state when details vary by property and link to the authoritative property page.

### Client navigation priorities

- Maximum seven top-level desktop items before using a predictable “More” grouping.
- Persistent inquiry CTA is allowed, but on mobile a sticky CTA must reserve content space, respect safe-area insets, and never obscure focus.
- A floating platform icon without a text label is not the primary inquiry pattern.
- Breadcrumbs are used only when the multi-property hierarchy benefits from them: Home → Properties → Property name.

## 4. Studio prospect flows

### 4.1 Discover and qualify

```text
Search/social/direct visit
  → Homepage value and audience fit
  → Choose: flagship demo | services | configurator
  → Understand capability and scope
  → Create brief or contact directly
```

Decision support:

- Visitors who need evidence go to the labeled demo.
- Visitors who need commercial clarity go to Services.
- Visitors who know what they want go directly to Customize.
- Every path discloses that price and scope require confirmation.

### 4.2 Compare services

```text
Services
  → Identify single-property / multi-property / custom need
  → Review inclusions + exclusions + provisional price status
  → Choose “Create a brief”
  → Configurator starts with structure preselected when passed by a simple URL parameter
```

Any future URL parameter is treated as untrusted: allowlisted, parsed, and ignored if invalid. It never contains client-private content.

### 4.3 Demo to configurator

```text
Flagship demo
  → Explore representative property sections
  → See persistent fictional-demo disclosure
  → Select “Customize your direction”
  → Configurator introduction explains preview limitations
```

The demo does not display fake reviews, bookable dates, or inquiry details belonging to a real property.

## 5. Design-configurator journey

### 5.1 Step model

The introduction is concise page content, not a progress step. It states that nothing is saved, the preview is illustrative, and Messenger requires manual paste/send. The interactive flow exposes five perceived stages:

| Stage | User task | Defaults and progressive disclosure | Required validation |
|---|---|---|---|
| 1. Essentials | Enter business name and confirm Coastal Luxury, Urban Modern, or Cozy Escape | Coastal Luxury is visibly preselected; the blank business name is the only initially empty required value | Name is trimmed 2–80 characters; one direction selected |
| 2. Brand | Confirm palette and allowed accent | The direction’s tested default pair is preselected; alternates appear only after “Change colors” | Palette/accent IDs belong to the selected direction |
| 3. Site needs | Confirm single-page/multi-page, core sections, then optional sections/features | Single-page and core sections are on; optional choices are grouped progressively and default off | Required information/contact sections remain; dependencies are explained |
| 4. Preview | Review representative brand, structure, and selected scope | Preview changes typography, rhythm, imagery treatment, surfaces, and color; label says illustrative/not saved | Full state validates before continuing |
| 5. Brief | Review human-readable text, copy, and open Messenger | Canonical summary shows defaults and edits; no price/timeline is invented | State revalidated before generation/copy |

Feature dependencies are explicit. Example: “Property comparison” requires multi-property; “Room pages” requires multi-page and accommodation data. The UI explains unavailable choices instead of silently hiding them.

### 5.2 Interaction contract

- Heading receives programmatic focus on intentional Next/Back step changes only when this improves orientation; ordinary field interaction does not trigger focus jumps.
- “Step n of 5 — Name” is visible and announced.
- Back is always available after step 1 and never clears later selections unless a changed parent choice makes them invalid. In that case, show a confirmation explaining exactly what will reset.
- Choice cards contain native inputs and one large label target. Selected state uses border, text, and checkmark, not color alone.
- Validation occurs on blur and attempted progression. An invalid step retains entered values, shows inline errors, and focuses a linked error summary when more than one problem exists.
- Browser refresh clears the active configurator. Release 1 uses neither backend/remote persistence nor `localStorage`/`sessionStorage`; the introduction states this before Start.

### 5.3 Brief format

```text
STAYCATION STUDIO PROJECT BRIEF

Business name: {name}
Website direction: {direction}
Palette: {palette name}
Accent: {accent name}
Site structure: {single-page|multi-page}

Requested sections:
- {selected section labels in canonical order}

Requested features:
- {selected feature labels in canonical order}

Content I will need to provide:
- Approved business/contact details
- Licensed property photos
- Confirmed property facts, rates, policies, and directions

Notes:
This preview is a design starting point, not a finished website.
Please confirm final scope, content requirements, quotation, and schedule.
```

The generator omits the feature list when empty and never inserts scope, price, dates, amenities, or facts the user did not select/provide.

### 5.4 Copy and Messenger handoff

```text
Review brief
  → Select “Copy project brief”
    → Clipboard succeeds: announce “Project brief copied.”
    → Clipboard fails/unavailable: focus/selectable brief + manual-copy instructions
  → Select “Open Messenger”
    → Approved public Messenger destination opens in a new tab
    → Site says “Paste the copied brief into your conversation”
  → User manually pastes and sends
```

Opening Messenger is available even if copy fails, but instructions remain honest. The UI never says “Message sent,” “Inquiry submitted,” or “Saved.” The full brief is not encoded into a Messenger URL in release 1.

### 5.5 Reset and abandonment

- Reset is a secondary action separated from Next/Copy.
- Confirmation states that all active-tab selections will be cleared.
- On confirmation, state returns to documented defaults, success is announced, and focus moves to the configurator heading.
- No exit-intent modal, forced email capture, or navigation interception.

## 6. Property-guest flows

### 6.1 Evaluate a single property

```text
Property landing page
  → Confirm identity + location context + capacity
  → Browse accurate imagery and accommodation details
  → Check amenities + rates/conditions + rules
  → Review map/directions
  → Choose approved inquiry/booking channel
```

Rates link to qualifying conditions. A “from” price is used only when client data establishes what varies. Availability is never inferred from static content.

### 6.2 Compare multiple properties

```text
Home or Properties index
  → Filter mentally through visible facts (capacity, general area, property type)
  → Open one property detail route
  → Review property-specific facts
  → Return to index with browser Back
  → Open inquiry channel from authoritative property page
```

Release 1 does not require client-side filtering. If the property count later makes filtering useful, use a small progressive-enhancement island while keeping all properties and links available in static HTML.

### 6.3 External inquiry

```text
Property CTA
  → Confirm channel label and, when appropriate, property name
  → Open Messenger / WhatsApp / telephone / email / approved booking URL
  → External platform owns subsequent interaction
```

WhatsApp prefill may include a generic, safely encoded property-reference sentence. It must not include confidential data, availability claims, or excessive URL length. Messenger follows the platform’s approved public destination behavior.

## 7. Client onboarding and publication workflow

This is an operational workflow, not an in-product account portal.

```text
1. Qualification
   → Review project brief and confirm fit
2. Scope and quotation
   → Approve package, deliverables, exclusions, price, timeline, responsibilities
3. Content inventory
   → Collect business facts, contacts, rates, policies, directions, social/booking links
4. Rights and approval
   → Record photo/logo/font/map rights and publish approval
5. Configuration
   → Create the paying client’s isolated configuration/repository and choose approved theme/feature flags
6. Studio review
   → Content completeness, static build, responsive/a11y/performance/link checks
7. Client review
   → Client approves exact facts, crops, rates, policies, contacts, and routes
8. Release approval
   → Freeze approved content version and record sign-off
9. Publish
   → Deploy only after explicit authorization
10. Handover/maintenance
   → Document ownership, update channel, maintenance limits, and renewal responsibilities
```

### Content status model

Every publish-sensitive field or grouped record uses an operational status:

- `missing` — required but not supplied.
- `draft` — supplied, not approved for publication.
- `approved` — client explicitly approved the value and intended context.
- `rejected` — must not publish.
- `expired` — time-sensitive content such as a rate needs reconfirmation.

Only approved content enters a production client configuration. The initial code implementation may represent approval in a separate manifest rather than on every leaf field, provided the audit relationship is unambiguous.

### Content-environment distinction

| Class | May contain placeholders? | Public? | Required treatment |
|---|---:|---:|---|
| Internal draft/demo | Yes, conspicuously | No | Local/review use only; excluded from production artifacts and portfolio claims |
| Approved fictional portfolio | No accidental placeholders | Yes, after owner approval | Licensed assets, public approval, visible/metadata “Fictional demonstration” disclosure, no real-client implication |
| Approved real client | No | Yes, in that client’s isolated deployment | Traceable client approval for facts/assets; isolated configuration and repository; no demo data imports |

Promotion between classes is explicit. An internal draft does not become portfolio content merely because it builds, and fictional portfolio approval never authorizes reuse as real-client content.

### Minimum onboarding checklist

- Legal/display business name and approved logo.
- Primary contact channels and platform ownership.
- Property name, truthful description, capacity, accommodation inventory.
- Amenities and accessibility information.
- Rates, package conditions, currency, validity/effective date.
- House rules, check-in/out, cancellation/refund wording.
- Location wording, map destination, arrival directions, parking/access notes.
- Social and external booking URLs.
- Image files, alt-text intent, creator/source/license, and crop approval.
- SEO title/description and social-share image approval.
- Domain/hosting ownership and launch authorization.

## 8. Navigation and cross-link matrix

| Source | Required onward links |
|---|---|
| Studio home | Demo, Services, Customize, Contact |
| Portfolio index | Each approved case/demo, Customize |
| Flagship demo | Demo disclosure details, Customize, Services |
| Services | Customize and Contact |
| Customize | Services context, Contact/Messenger after brief |
| About/process | Services, Customize |
| FAQs | Relevant Services/Contact links; no circular dead end |
| Client property page | Enabled content sections/routes, Contact, approved external channels |
| Multi-property index | Every enabled property page, shared Contact |

## 9. Empty, error, and unavailable states

- Missing optional client data: omit the section and its nav item.
- Missing required build data: fail validation; never render “Coming soon” on a production client route unless explicitly approved.
- Clipboard failure: keep brief visible, announce failure, show manual steps.
- Invalid configurator state restored from storage/query: discard invalid values, retain valid values where safe, and explain any reset.
- External link absent/unapproved: omit the action; do not render a disabled platform button with no explanation.
- Image failure: preserve layout, useful alt text, and readable adjacent content.

## 10. Decisions requiring owner approval

- Final Studio navigation labels and whether Contact or Customize is the global header CTA.
- Whether the flagship demo lives inside the Studio build or as a separately deployed client-template demo.
- Default client structure (single-page vs multi-page) and thresholds for recommending each.
- Messenger page/profile destination and whether WhatsApp is offered by the Studio itself.
- Demo indexability and final fictional-property concept.
- Client review/sign-off format and who has final publication authority.
