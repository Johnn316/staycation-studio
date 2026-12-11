# Staycation Studio — Component Architecture

Status: Proposed Astro 7 / React 19 / Tailwind CSS 4 architecture
Runtime boundary: Fully static output; browser JavaScript only for justified interactions

## 1. Current technical baseline

The inspected project is the Astro minimal starter with:

- Astro `^7.4.10`
- React `^19.3.1` through `@astrojs/react ^7.1.7`
- Tailwind CSS `^4.3.5` through the existing `@tailwindcss/vite` plugin
- TypeScript extending `astro/tsconfigs/strict`
- One placeholder `src/pages/index.astro` and `src/styles/global.css` containing `@import "tailwindcss"`

The existing uncommitted setup changes are part of the baseline and must be preserved. No server adapter, component library, validation package, state library, icon package, or testing dependency is assumed.

## 2. Architectural decisions

### AD-01: Astro owns pages and content UI

Routes, layouts, navigation, hero sections, service cards, galleries, rates, amenities, policies, location content, metadata, and footers are `.astro` components. They render to HTML with zero client JavaScript by default.

### AD-02: One primary React island

`DesignConfigurator.tsx` is the only planned React island in release 1. It owns multi-step state, conditional choices, illustrative preview updates, deterministic brief generation, clipboard feedback, and reset confirmation. It must not become a shell around static Studio content.

Hydration decision:

- Start with `client:visible` on the dedicated Customize route, accompanied by useful static introduction/fallback content.
- Promote to `client:load` only if measured usability testing shows the primary task is unacceptably delayed.
- Do not use `client:only`; server-rendered initial markup/fallback is valuable.

### AD-03: Native browser behavior before islands

Use `details/summary` for FAQs and rule disclosure, native dialog only if browser support and focus behavior meet requirements, normal anchors for external inquiry, and static gallery grids. Mobile navigation may use a small scoped script or an Astro-native pattern; it does not justify React.

### AD-04: Configuration is the client boundary

Core property components accept typed, presentation-ready values. Client identity, properties, contacts, rates, policies, theme, feature flags, and publishing status live outside component files. A new client supplies configuration and assets; they do not fork components.

### AD-05: Studio, demo, and client content are separate

Studio marketing components never import client property data. Content classification is structural, not a visual badge alone:

- `internal-draft` is local/review-only and excluded from public artifacts.
- `portfolio-fictional` is rights-cleared and owner-approved for public use, with mandatory visible/metadata disclosure.
- `client-approved` exists only in the paying client’s isolated repository/configuration/deployment and carries traceable client approval.

No component or build flag may silently promote one class to another.

### AD-06: Build-time validation without a new dependency initially

Use TypeScript `satisfies`, discriminated unions, URL parsing helpers, exhaustive checks, and focused build-time assertion functions. If schema complexity proves unsafe, propose a validation dependency separately with bundle/build impact and obtain approval before installation.

### AD-07: Tailwind 4 is CSS-first

Tokens are declared through `@theme` and semantic CSS custom properties in global/token CSS. No legacy Tailwind configuration is added merely to hold colors. Component variants map to complete literal class strings; no interpolated class names.

### AD-08: Static deployment has no runtime adapter

Astro’s default static output emits `dist/`. Cloudflare Pages serves files and redirects only; no Pages Functions, SSR adapter, API route, server action, KV, D1, authentication, or runtime secret is part of the architecture.

### AD-09: Release-1 repository and deployment strategy

This repository develops two artifacts: the Studio experience and the reusable flagship single-property template/demo. It does not contain a registry of paying clients and does not orchestrate multiple client deployments. When a real client is accepted, create an isolated configuration, repository, and Cloudflare Pages deployment for that client. Keep property components/configuration contracts cohesive enough to extract or version later, but defer shared-package publishing, template synchronization, and multi-repository automation until demonstrated maintenance pressure justifies them.

## 3. Proposed directory structure

```text
src/
├── assets/
│   ├── studio/                    # Imported Studio-owned/licensed assets
│   ├── demo/                      # Licensed fictional-demo assets
│   └── template/                  # Flagship/template assets; no paying-client data
├── components/
│   ├── primitives/                # Truly shared, content-neutral Astro UI
│   │   ├── ButtonLink.astro
│   │   ├── Container.astro
│   │   ├── ExternalLink.astro
│   │   ├── SectionHeading.astro
│   │   ├── SkipLink.astro
│   │   └── StatusBadge.astro
│   ├── studio/                    # Studio-only marketing components
│   │   ├── StudioHeader.astro
│   │   ├── StudioFooter.astro
│   │   ├── StudioHero.astro
│   │   ├── AudienceFit.astro
│   │   ├── DemoFeature.astro
│   │   ├── ProcessSteps.astro
│   │   ├── ServicePackageCard.astro
│   │   └── FaqList.astro
│   ├── property/                  # Reusable client-template Astro components
│   │   ├── PropertyHeader.astro
│   │   ├── PropertyFooter.astro
│   │   ├── PropertyHero.astro
│   │   ├── PropertyFacts.astro
│   │   ├── PropertyGallery.astro
│   │   ├── AccommodationList.astro
│   │   ├── AmenityGroups.astro
│   │   ├── RateTable.astro
│   │   ├── LocationDirections.astro
│   │   ├── PolicyList.astro
│   │   ├── InquiryActions.astro
│   │   └── DemoDisclosure.astro
│   └── islands/
│       └── configurator/
│           ├── DesignConfigurator.tsx
│           ├── ConfiguratorProgress.tsx
│           ├── ChoiceGroup.tsx
│           ├── BrandPreview.tsx
│           ├── BriefReview.tsx
│           └── config.ts          # UI labels and explicit variant maps
├── content/
│   ├── studio/                    # Studio long-form copy if collections add value
│   └── demo/                      # Fictional narrative content, explicitly named
├── data/
│   ├── studio/
│   │   ├── navigation.ts
│   │   ├── services.ts
│   │   └── faqs.ts
│   ├── demo/
│   │   └── flagship-property.ts
│   ├── template/
│   │   └── flagship-site.ts       # Reusable single-property reference config
│   └── themes/
│       ├── studio.ts
│       ├── coastal-luxury.ts
│       ├── urban-modern.ts
│       └── cozy-escape.ts
├── domain/
│   ├── client-site.ts             # Domain interfaces/unions
│   ├── configurator.ts
│   ├── content-approval.ts
│   └── theme.ts
├── layouts/
│   ├── BaseLayout.astro
│   ├── StudioLayout.astro
│   └── PropertyLayout.astro
├── lib/
│   ├── configurator/
│   │   ├── brief.ts               # Pure deterministic generator
│   │   ├── defaults.ts
│   │   ├── reducer.ts             # Pure transition logic
│   │   └── validate.ts
│   ├── content/
│   │   └── assert-publishable.ts
│   ├── links/
│   │   └── external-links.ts
│   └── seo/
│       └── metadata.ts
├── pages/
│   ├── index.astro
│   ├── portfolio/
│   │   ├── index.astro
│   │   └── flagship-demo.astro
│   ├── services.astro
│   ├── customize.astro
│   ├── about.astro
│   ├── faqs.astro
│   ├── contact.astro
│   └── properties/
│       ├── index.astro             # Deferred multi-property expansion only
│       └── [slug].astro            # Deferred getStaticPaths route
└── styles/
    ├── global.css                  # Tailwind import, base, semantic tokens
    ├── themes.css                  # Theme-to-semantic mappings
    └── utilities.css               # Rare project utilities only

public/
├── favicon.*
└── approved-unchanged-assets/      # Only assets that must bypass processing

docs/
└── asset-register.md               # Future operational document, not created in planning
```

This is a target organization, not a mandate to create every file immediately. Directories/components are introduced only in the implementation batch that needs them.

## 4. Page and component map

### 4.1 Shared layout shell

```text
BaseLayout.astro
├── document metadata
├── SkipLink.astro
├── experience-specific header slot
├── <main id="main-content">
│   └── page slot
└── experience-specific footer slot
```

`BaseLayout` accepts validated metadata and no business-specific copy. `StudioLayout` composes Studio navigation/theme. `PropertyLayout` composes client navigation/theme and derives enabled destinations from configuration.

### 4.2 Studio pages

```text
Home
├── StudioHero
├── AudienceFit
├── DemoFeature
├── service summaries
├── ProcessSteps
├── configurator CTA
└── FaqList preview

Services
└── ServicePackageCard[]

Customize
├── static explanation/no-save notice
└── DesignConfigurator client:visible

Portfolio demo
├── DemoDisclosure
└── property components fed by demo/flagship-property.ts
```

The flagship demo intentionally reuses property-template components so it proves the delivered product, while its data remains in the demo domain.

### 4.3 Client property pages

```text
Property route
├── PropertyHero
├── PropertyFacts
├── AccommodationList?
├── PropertyGallery?
├── AmenityGroups?
├── RateTable?
├── LocationDirections?
├── PolicyList?
└── InquiryActions
```

Conditional composition happens in the route/section orchestrator from typed feature flags and content presence. Leaf components do not query global configuration.

## 5. Core domain types

The following examples describe interfaces; final implementation may split them across focused modules.

```ts
type SiteMode = 'single-page' | 'multi-page';
type SiteKind = 'studio' | 'demo' | 'client';
type ContentClass = 'internal-draft' | 'portfolio-fictional' | 'client-approved';
type ApprovalStatus = 'missing' | 'draft' | 'approved' | 'rejected' | 'expired';
type ContactKind = 'messenger' | 'whatsapp' | 'telephone' | 'email' | 'booking' | 'social';

interface ApprovedText {
  value: string;
  status: ApprovalStatus;
  approvedAt?: string; // ISO date; required when status is approved
  sourceNote?: string;
}

interface MediaAsset {
  src: ImageMetadata;
  alt: string;
  width: number;
  height: number;
  focalPoint?: { x: number; y: number };
  rights: {
    source: string;
    creator?: string;
    license: string;
    acquiredOn: string;
    attribution?: string;
    clientApproved: boolean;
  };
}

interface ContactChannel {
  kind: ContactKind;
  label: string;
  href: string;
  enabled: boolean;
  propertySlug?: string;
}

interface RateItem {
  id: string;
  name: string;
  amount?: number;
  currency: 'PHP';
  unit?: 'night' | 'day' | 'package' | 'person';
  qualifier?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  status: ApprovalStatus;
}

interface PropertyConfig {
  id: string;
  slug: string;
  name: ApprovedText;
  summary: ApprovedText;
  description: ApprovedText;
  hero: MediaAsset;
  gallery: MediaAsset[];
  facts: PropertyFacts;
  accommodations: Accommodation[];
  amenityGroups: AmenityGroup[];
  rates: RateItem[];
  policies: PolicyItem[];
  location?: LocationConfig;
  contacts: ContactChannel[];
  sections: PropertySectionFlags;
  published: boolean;
}

interface ClientSiteConfig {
  schemaVersion: 1;
  clientId: string;
  siteKind: 'client';
  contentClass: 'client-approved';
  mode: SiteMode;
  brand: BrandConfig;
  seo: SeoConfig;
  contacts: ContactChannel[];
  properties: PropertyConfig[];
  features: SiteFeatureFlags;
}
```

`ImageMetadata` is used for imported assets processed by Astro. Assets that must remain in `public/` use a separate explicit type so they are not falsely assumed to be optimized.

### Configuration invariants

- `schemaVersion` is recognized.
- `clientId`, property IDs, and slugs are unique and stable.
- One property is required; multi-property features require at least two enabled properties.
- Production renders only `approved` content and `published: true` properties.
- At least one approved, enabled inquiry channel exists.
- URLs use allowlisted protocols (`https:`, `mailto:`, `tel:`) appropriate to their channel.
- Rates marked expired/rejected/draft cannot render as current offers.
- Every enabled section has the minimum approved content needed to justify it.
- Demo configuration uses `siteKind: 'demo'` and a mandatory disclosure; it cannot be coerced to `client` by a display flag.
- `internal-draft` records fail public-build assertions; `portfolio-fictional` requires disclosure and asset approval; `client-approved` is not stored in this repository for release 1.

## 6. Theme model

```ts
type ThemeId = 'coastal-luxury' | 'urban-modern' | 'cozy-escape';

interface AccentPair {
  id: string;
  label: string;
  accent: `#${string}`;
  onAccent: `#${string}`;
  focus: `#${string}`;
  contrastOnAccent: number;
}

interface ThemeConfig {
  id: ThemeId;
  label: string;
  paletteId: string;
  accents: readonly AccentPair[];
  defaultAccentId: string;
  typography: {
    displayFamily: string;
    bodyFamily: string;
    headingWeight: 500 | 600 | 650 | 700;
    headingTracking: string;
  };
  rhythm: 'spacious' | 'structured' | 'layered';
  imageTreatment: 'bright-open' | 'architectural-controlled' | 'warm-intimate';
  surfaceCharacter: 'sand-minimal' | 'stone-crisp' | 'cream-soft';
  rootClass: string; // complete literal class, not constructed dynamically
}
```

Runtime rendering should prefer `data-theme` plus semantic CSS properties. The `rootClass` is used only where a complete, allowlisted Tailwind variant is clearer. The browser never accepts a raw color as a trusted theme without validation.

## 7. Configurator domain and state

```ts
type ConfiguratorStep =
  | 'essentials'
  | 'brand'
  | 'site-needs'
  | 'preview'
  | 'brief';

interface ConfiguratorSelections {
  businessName: string;
  directionId: ThemeId | null;
  paletteId: string | null;
  accentId: string | null;
  structure: SiteMode | null;
  sectionIds: string[];
  featureIds: string[];
}

interface ConfiguratorState {
  schemaVersion: 1;
  step: ConfiguratorStep;
  selections: ConfiguratorSelections;
  touched: Partial<Record<keyof ConfiguratorSelections, boolean>>;
  errors: ConfiguratorError[];
  copyStatus: 'idle' | 'copied' | 'failed';
}
```

### State responsibilities

- `defaults.ts`: one documented default state.
- `reducer.ts`: pure transitions; handles dependent-choice invalidation explicitly.
- `validate.ts`: step and full-state validation; returns stable error codes and user-safe messages.
- `brief.ts`: pure `generateBrief(validSelections): string`; canonical section ordering; no timestamp, random ID, locale-dependent ordering, or side effect.
- React components: rendering, event wiring, focus orchestration, Clipboard API call, and live-region feedback only.

No form library or state library is required for this finite flow. React `useReducer`, native controls, and pure modules are sufficient.

Release defaults are explicit constants: Coastal Luxury, its default accessible palette/accent, single-page structure, core sections enabled, optional features off, and blank required business name. Progressive disclosure controls optional palette, section, and feature choices inside the five stages. State exists in React memory only; release 1 does not read or write a backend, `localStorage`, or `sessionStorage`.

## 8. Component interfaces

### Primitive examples

```ts
interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'default' | 'large';
  external?: boolean;
  accessibleLabel?: string;
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  headingLevel?: 2 | 3;
}
```

### Property examples

```ts
interface PropertyHeroProps {
  propertyName: string;
  summary: string;
  locationLabel?: string;
  capacityLabel: string;
  image: MediaAsset;
  inquiry?: ContactChannel;
  isDemo: boolean;
}

interface RateTableProps {
  rates: RateItem[];
  notes?: string[];
  lastConfirmedOn?: string;
}
```

Components receive already filtered/approved records. They do not decide whether draft content is safe to publish.

## 9. Content collections versus typed data modules

Use **typed TypeScript data modules** for structured client configuration, contacts, flags, rates, and themes because imported image metadata and cross-field invariants are central.

Use **Astro content collections** only where long-form authored content benefits from Markdown/MDX-style entries, such as Studio FAQs or future case-study narratives. Do not move every configuration object into a collection merely because collections exist. If collections are adopted, their loader/schema remains build-time and never becomes a remote CMS dependency without approval.

## 10. Routing and static generation

### Studio routes

File-based `.astro` pages render fixed marketing routes. No dynamic server behavior.

### Client routes

- Single-page build renders `/` with enabled anchored sections.
- Multi-page build renders fixed pages from configuration.
- Multi-property detail may later use `[slug].astro` and `getStaticPaths()` to enumerate enabled properties at build time, but those routes are deferred until Phase 6 is justified.
- `getStaticPaths()` props contain only publishable configuration needed for that route.
- A missing slug becomes a build/configuration error, not a runtime database lookup.

### Adopted build-target strategy

Release 1 keeps the Studio and reusable flagship template in this repository. They may be separate static entry points or separately invoked static artifacts, but neither path selects a paying client ID or scans a client registry. Do not build a multi-client deployment matrix.

When the first real paying client is approved:

1. Create an isolated repository from the reviewed template baseline.
2. Add only that client’s approved configuration/assets and its deployment settings.
3. Produce one static artifact and one isolated deployment for that client.
4. Record the template version/source used for traceability.

The shared property domain and component folders should avoid Studio dependencies so they can be extracted later. Cross-repository update automation, a package registry, and multi-client release orchestration are explicitly deferred.

## 11. External-link construction

All channel builders return a validated `href` or a typed error. Rules:

- Messenger: owner-approved public `https` destination; no claim of auto-send.
- WhatsApp: normalized international number, safe encoded non-sensitive text, official `https` destination form.
- Telephone: normalized `tel:` value; display may use local formatting.
- Email: `mailto:` with optional conservative subject/body; no private information.
- Maps/booking/social: `https` only and host validation where a platform-specific format is required.
- Any `target="_blank"` includes `rel="noopener noreferrer"` and an accessible indication when context requires it.

## 12. SEO and metadata boundary

`metadata.ts` composes title, description, canonical, social image, and robots directives from approved configuration. It does not invent copy. Structured data is generated only for fields with a valid semantic mapping and approval; ratings, reviews, price offers, availability, and addresses are omitted unless genuinely supplied and appropriate.

## 13. Static deployment boundary

```text
Build time
  typed content/config + imported assets
    → validation/assertions
    → Astro routes + getStaticPaths
    → HTML/CSS/optimized images + configurator JS
    → dist/

Cloudflare Pages
  serves dist/ files
  no application runtime

Browser
  static navigation/content
  + isolated configurator React island
  + clipboard and external-link platform APIs
```

Forbidden without new approval: `output: 'server'`, runtime adapter, API endpoints, Pages Functions, server actions, database/KV calls, authentication, private runtime environment variables, or server-submitted forms.

## 14. Error handling and progressive enhancement

- Static content remains useful when JavaScript fails.
- Customize route explains the workflow before hydration; if the island cannot load, it offers direct Contact/Messenger and does not show a broken fake form.
- Clipboard failures are caught and converted into visible manual-copy guidance.
- Configurator state exists in memory only and starts from typed defaults after refresh; no stored payload is parsed in release 1.
- Missing required build content throws a descriptive error naming the configuration path, without printing secrets.
- Optional content absence is handled by route composition, not try/catch in leaf components.

## 15. Verification strategy

Existing configured command: `npm run build`. The implementation plan does not assume a test runner or install one.

High-value pure functions (`validate`, `reducer`, `brief`, external-link builders) should be designed for automated tests. If no runner exists when those batches begin, first use TypeScript/build assertions and a documented manual matrix; propose a minimal test tool separately before adding it.

Required checks by release:

- Static build and generated-route inventory.
- Search built output for unapproved placeholder/demo/provisional markers.
- Configurator deterministic output matrix and dependency resets.
- Clipboard success/failure/manual fallback.
- Keyboard, focus, screen-reader semantics, 200% zoom, reduced motion.
- Responsive widths 375/768/1024/1440 and relevant landscape.
- External link targets and encoding.
- Media dimensions, lazy/eager policy, broken assets, and license register.

### Proposed minimum repeatable QA tooling

No package is installed by this planning task. Before implementation reaches the controlled visual gate, request approval for this minimum set:

| Proposed package/tool | Purpose | Minimum use |
|---|---|---|
| `@playwright/test` | Cross-browser interaction, viewport screenshots, and built-in visual snapshot comparison | Chromium smoke path at 375 and 1440; Firefox/WebKit before release; `expect(page).toHaveScreenshot()` baselines |
| `@axe-core/playwright` | Repeatable automated accessibility-rule checks inside browser journeys | Scan each representative route/state after the page stabilizes; retain manual keyboard/screen-reader checks |

Playwright’s built-in screenshot assertions are sufficient initially; do not add a second visual-diff package. Store deterministic baselines by browser/platform, disable motion, fix viewport/device scale, wait for local fonts/images, mask genuinely variable regions, and review every baseline update. Run against a locally built static site started with the project-approved Astro commands. Optional later tools such as Vitest or Lighthouse CI require a separate demonstrated need and approval.

## 16. Architecture decisions still open

- Whether to use content collections for Studio FAQs/case studies or keep typed modules initially.
- Whether a validation/test dependency will be approved after the dependency-free baseline demonstrates its limits.
- How shared-template fixes will be versioned and propagated after isolated real-client repositories exist; no package/workspace abstraction is justified at initial scale.
- Which operating system/browser will own canonical visual-regression baselines in CI once automation is approved.
