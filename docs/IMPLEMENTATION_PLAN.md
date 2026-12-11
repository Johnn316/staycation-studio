# Staycation Studio — Phased Implementation Plan

Status: Proposed execution plan; planning only
Delivery rule: Small reviewable batches, static output preserved, no dependency changes without approval

## 1. Execution principles

- Start each batch by checking `git status` and reviewing overlapping user changes.
- Change only the files required for that batch; do not combine content, architecture, and polish into a single rewrite.
- Use Astro for static UI and React only for the configurator island.
- Do not add packages, external services, tracking, server behavior, or deployment configuration without explicit approval.
- Run `npm run build` after every implementation batch that can affect production output.
- From PowerShell, start the project-local background server with `npx astro dev --background`. Inspect it with `npx astro dev status` and `npx astro dev logs`; stop it with `npx astro dev stop`. Do not use or install a global Astro CLI.
- Never report a build, screenshot review, responsive check, link check, accessibility audit, or browser test as passed unless it was executed and recorded.
- Production publication requires owner approval and is not included in these implementation batches.

## 2. Adopted release strategy

### Repository and deployment

- This repository develops the Studio experience and the reusable flagship single-property template/demo.
- Release 1 does not contain paying-client configurations or a multi-client build/deployment pipeline.
- A future paying client receives an isolated configuration, repository, and deployment created from the reviewed template baseline.
- Shared property code remains cohesive and free of Studio-specific dependencies so it can be extracted/versioned later.
- Package publishing, cross-repository synchronization, and automated multi-client releases are deferred until real maintenance evidence justifies them.

### Delivery sequence

1. Foundation and controlled visual prototype.
2. Reusable single-property template.
3. Studio marketing website.
4. React design configurator.
5. Quality assurance and launch preparation.
6. Multi-property expansion only when justified.

This sequence is a gate: do not expand a visually unreviewed direction across the page set.

## 3. Decision gates

### Gate A — content class and prototype inputs

Before prototype implementation, the owner approves or explicitly defers:

- The representative fictional property concept and its `internal-draft` status.
- Which assets are licensed for internal prototype use.
- Initial Studio palette and dependency-free font strategy.
- The default Coastal Luxury direction used for the first representative rendering.

An internal draft may contain conspicuous placeholders and is not public portfolio work.

### Gate B — visual prototype approval

One representative single-property page is implemented before the page family. Capture at minimum:

- 375 px mobile full-page screenshot.
- 1440 px desktop full-page screenshot.
- Focused screenshots of header/navigation, hero, a dense information section, and the primary inquiry action.

Review the actual browser result for spacing, typography, imagery/crops, alignment, hierarchy, responsiveness, keyboard focus, contrast, and semantic structure. Record findings. The owner must approve the direction—or accept documented exceptions—before Phase 2 expands it.

### Gate C — public fictional portfolio approval

Before the flagship is publicly presented in the Studio portfolio:

- Replace internal-only placeholders with approved fictional facts.
- Confirm commercial-use asset rights and attribution.
- Approve visible and metadata-level “Fictional demonstration” disclosure.
- Confirm the page contains no real-client implication, fabricated review, address, availability, or booking state.

### Gate D — business and launch ownership

Before public launch, the owner approves:

- Package prices, inclusions, exclusions, revisions, maintenance terms, taxes, and payment language.
- Studio contact details, Messenger destination, logo/wordmark, domain, and legal text.
- Cloudflare account, domain, hosting, source-code, publishing, and maintenance ownership.
- Final launch authorization.

Unapproved values are omitted or visibly marked internal; they are never invented.

## 4. Phase 1 — Foundation and controlled visual prototype

### Batch 1.1 — Baseline, types, and content safety

**Scope**

- Reconfirm installed versions and preserve current working-tree changes.
- Define theme, property, media-rights, contact, rate, and approval types.
- Define structural content classes: `internal-draft`, `portfolio-fictional`, and `client-approved`.
- Add dependency-free build assertions and one internal-draft flagship configuration.

**Prerequisites**

- Planning baseline reviewed.
- Internal draft concept named clearly enough to avoid accidental public use.

**Deliverables**

- Focused domain contracts and validation functions.
- Internal-draft fixture separated from approved portfolio data paths.
- Required/optional field and publication-invariant documentation.

**Validation**

- Exercise missing approvals, invalid URLs, duplicate slugs, expired rates, and missing media-rights cases.
- Confirm `internal-draft` fails any public-publication assertion.
- Run `npm run build` when the new modules enter project imports.

**Completion criteria**

- Draft, public fictional, and real-client content cannot be interchanged through a display flag.

### Batch 1.2 — Token foundation and representative page

**Scope**

- Implement Tailwind 4 CSS-first primitive → semantic → component tokens.
- Add the shared accessible shell, skip link, containers, typography, focus states, reduced-motion baseline, and only the primitives needed by one page.
- Implement one representative single-property page in Coastal Luxury using the internal-draft flagship configuration.
- Do not implement the Studio page set, configurator, or multi-property routing.

**Prerequisites**

- Batch 1.1 complete.
- Initial accessible palette and system-font fallback approved for prototype use.
- Representative image assets have at least internal review rights.

**Deliverables**

- One browser-renderable page containing hero, facts, gallery sample, amenities/rates sample, location/rules sample, and inquiry action.
- Stable tokens/components sufficient to judge the real design rather than a disconnected mockup.
- No unnecessary React hydration.

**Validation**

- `npm run build`.
- Start with `npx astro dev --background`; confirm with `npx astro dev status`; inspect failures with `npx astro dev logs`; stop with `npx astro dev stop` after review.
- Keyboard-test skip link, navigation, links, and focus visibility.
- Measure foreground/background, focus, and meaningful boundary contrast.
- Check 375, 768, 1024, and 1440 widths plus mobile landscape, 200% zoom, and reduced motion.
- Confirm hero loading and below-fold image behavior reserve layout space.

**Completion criteria**

- The page is complete enough for a visual decision, fully static, and free of high-severity accessibility/layout failures.

### Batch 1.3 — Visual review gate

**Scope**

- Capture the required mobile/desktop screenshots from the representative page.
- Compare the rendered implementation against design-system intent.
- Record and apply the approved corrections only to the prototype/tokens.

**Prerequisites**

- Batch 1.2 builds and runs locally.

**Deliverables**

- Dated screenshot set and review checklist.
- Findings for spacing, typography, imagery, alignment, responsive layout, focus, contrast, and semantics.
- Owner decision: approved, approved with recorded exceptions, or revise.

**Validation**

- Re-capture changed states after fixes.
- Re-run `npm run build` and the affected manual checks.
- Confirm no unreviewed pattern was copied to additional pages.

**Completion criteria**

- Gate B is approved. If not approved, Phase 2 does not start.

## 5. Phase 2 — Reusable single-property template

### Batch 2.1 — Template component expansion

**Scope**

- Expand the approved prototype into focused Astro components for hero, facts, accommodation, gallery, amenities, rates, location/directions, policies, and inquiry actions.
- Generate navigation only from enabled sections.
- Keep all business facts in typed configuration.

**Prerequisites**

- Visual Gate B approved.
- Component boundaries reviewed against the representative page.

**Deliverables**

- Reusable single-property `PropertyLayout` and content components.
- Full and sparse-valid internal fixtures.
- No-JavaScript gallery grid baseline.

**Validation**

- `npm run build` for full, sparse-valid, and invalid fixtures.
- Verify missing optional sections/navigation are omitted and missing required data blocks publication.
- Repeat responsive, keyboard, image-alt, contrast, reduced-motion, overflow, and CLS checks.

**Completion criteria**

- A single-property configuration can change content without edits to rendering components.

### Batch 2.2 — Three meaningful design directions

**Scope**

- Implement Coastal Luxury, Urban Modern, and Cozy Escape as complete theme records.
- Each theme changes typography, layout rhythm, image treatment, surface character, and approved accessible palette—not only color.
- Keep content, source order, component interfaces, and accessibility behavior consistent.

**Prerequisites**

- Batch 2.1 component contract stable.
- Design-system theme definitions and palettes reviewed.

**Deliverables**

- Three theme records with explicit typography/rhythm/image/surface/palette tokens.
- Representative screenshots for all three directions at 375 and 1440.

**Validation**

- `npm run build` for every direction.
- Measure every accent/on-accent, focus, text, and boundary assignment in context.
- Compare screenshots to confirm real visual differentiation without layout breakage.
- Keyboard and reduced-motion checks on at least one full path per direction.

**Completion criteria**

- A reviewer can distinguish each direction without seeing its color, and each palette meets documented contrast requirements.

### Batch 2.3 — Approved fictional flagship

**Scope**

- Promote the reviewed internal prototype to approved fictional portfolio content only after Gate C.
- Complete licensed media, truthful fictional wording, metadata, and persistent disclosure.

**Prerequisites**

- Owner approves fictional concept, exact content, asset register, and disclosure.

**Deliverables**

- Public-ready flagship demonstration rendered by reusable template components.
- Asset-rights record and content approval record.

**Validation**

- Search visible/built content for placeholders and missing disclosures.
- Confirm no testimonial, rating, address, availability, client logo, or booking claim is fabricated.
- `npm run build` and complete template route review.

**Completion criteria**

- Visitors cannot reasonably mistake the flagship for a real commissioned or bookable property.

## 6. Phase 3 — Studio marketing website

### Batch 3.1 — Studio shell and homepage

**Scope**

- Add typed Studio navigation/content modules and the Studio header/footer.
- Implement the homepage using the approved flagship as the primary proof artifact.
- Preserve zero-JavaScript static rendering.

**Prerequisites**

- Phase 2 flagship approved.
- Homepage message hierarchy and global CTA approved.

**Deliverables**

- Studio shell and complete homepage.
- Correct demo links/disclosure context and responsive media.

**Validation**

- `npm run build` and route/link inventory.
- Responsive and keyboard checks at required widths/landscape.
- Confirm no fabricated proof, partner, credential, or result claim.

**Completion criteria**

- Homepage clearly explains audience, offer boundaries, flagship proof, process, and next action.

### Batch 3.2 — Services, Portfolio, About, FAQs, and Contact

**Scope**

- Implement remaining approved Studio routes.
- Show proposed pricing only after owner approval; otherwise omit numeric values.
- Use native disclosures where suitable and external contact links only.

**Prerequisites**

- Commercial wording and enabled contact destinations approved.

**Deliverables**

- Static route set with unique metadata and accurate cross-links.
- Explicit package inclusions/exclusions and external inquiry behavior.

**Validation**

- `npm run build`.
- Search built output for `[OWNER TO APPROVE]`, placeholders, guarantees, draft content, and unapproved contacts/legal text.
- Keyboard-test navigation/FAQs and verify every external URL.
- Responsive checks at 375, 768, 1024, and 1440.

**Completion criteria**

- Studio routes are coherent, static, accurate, and contain no invented business value.

## 7. Phase 4 — React design configurator

### Batch 4.1 — Deterministic configurator domain

**Scope**

- Implement five stages: Essentials, Brand, Site needs, Preview, and Brief.
- Define visible defaults: Coastal Luxury/default tested palette, single-page, core sections on, optional features off, blank required business name.
- Implement dependencies, validation, reducer transitions, and pure brief generation outside React presentation.

**Prerequisites**

- Three theme records and supported section/feature lists stable.
- Human-readable brief wording approved.

**Deliverables**

- Pure typed domain modules and verification fixtures.
- No backend, remote persistence, `localStorage`, or `sessionStorage`.

**Validation**

- Identical valid state yields byte-identical brief text.
- Unselected optional features are absent.
- Invalid IDs, unsafe accent pairs, incompatible features, and blank names fail predictably.
- Defaults are visible in state/review and parent changes reset only true dependents.

**Completion criteria**

- Logic cannot invent price, schedule, services, or property facts and is independent of React UI.

### Batch 4.2 — Lightweight React island and handoff

**Scope**

- Implement the five-stage flow with native inputs, progressive disclosure, brief preview, clipboard/manual-copy fallback, and manual Messenger handoff.
- Hydrate with the least eager directive proven usable.

**Prerequisites**

- Batch 4.1 complete.
- Approved public Messenger destination.

**Deliverables**

- One isolated `DesignConfigurator` island and useful static page fallback.
- Focusable error summary, inline errors, polite status region, illustrative-preview label, and explicit no-save notice.

**Validation**

- `npm run build`; inspect configurator route JavaScript/hydration boundary.
- Keyboard/touch journey including Back, validation, dependency changes, reset, copy success, simulated copy failure, manual selection, and Messenger open.
- Test 375/768/1024/1440, landscape, 200% zoom, reduced motion, no-hover input, and refresh-clears-state behavior.
- Compare brief output with Batch 4.1 fixtures.

**Completion criteria**

- The flow feels short, works without pointer precision, preserves state between its stages, and honestly requires manual Messenger paste/send.

## 8. Phase 5 — Quality assurance and launch preparation

### Batch 5.1 — Minimum repeatable browser/visual tooling proposal

**Scope**

- Obtain approval before installing any QA dependency.
- Proposed minimum: `@playwright/test` for browser journeys/screenshots/visual snapshots and `@axe-core/playwright` for automated rule checks.
- Use Playwright’s built-in `toHaveScreenshot()`; do not add a separate image-diff package initially.

**Prerequisites**

- Owner approves the packages and browser download/storage implications.
- Canonical operating system/browser for baselines selected.

**Deliverables if approved in a later implementation task**

- Stable smoke journeys for Studio, flagship template, and configurator.
- Screenshot baselines at 375 and 1440, with additional 768/1024 behavior assertions.
- Automated axe scans for representative routes/states.

**Validation design**

- Run against the local static site using the project-approved Astro commands.
- Disable motion, fix viewport/device scale, wait for fonts/images, and mask only genuinely variable regions.
- Review every baseline update; never auto-accept visual changes.
- Keep manual keyboard, screen-reader, zoom, content, and contrast reviews because automation cannot replace them.

**Completion criteria**

- The proposal is approved or manual evidence requirements are explicitly accepted instead. This documentation task installs nothing.

### Batch 5.2 — Release-candidate audit

**Scope**

- Complete functional, responsive, accessibility, content, link, static-boundary, media, SEO, and performance review.
- Resolve in-scope defects and record all exceptions.

**Prerequisites**

- Studio, flagship template, and configurator are content-complete.
- Gate D owner inputs supplied or intentionally omitted.

**Deliverables**

- Build/route report, screenshot evidence, accessibility checklist, external-link record, content/asset approvals, and defect log.
- Final owner review artifact; no deployment without a separate explicit request.

**Validation**

- Clean `npm run build` and generated-route inventory.
- 375/768/1024/1440 plus relevant landscape; no overflow, clipping, media failure, layout shift, or sticky overlap.
- Keyboard order/focus, skip links, headings, landmarks, labels/errors, zoom, reduced motion, galleries/disclosures, and screen-reader spot checks.
- Contrast measurements for semantic states and every theme palette.
- Full configurator matrix including copy failure/manual fallback and Messenger handoff.
- Every Messenger, WhatsApp, telephone, email, maps, social, and booking link.
- Inspect output for server artifacts, unexpected JavaScript, placeholders, internal drafts, fictional content without disclosure, expired rates, provisional pricing errors, and private data.

**Completion criteria**

- No high-severity defect remains; skipped checks have owner-visible risk/disposition; owner approves the candidate for a separate launch task.

## 9. Phase 6 — Multi-property expansion when justified

This phase is not part of the initial release. Start it only when a real operator need or approved sales commitment establishes property count, shared-versus-property-specific content, comparison needs, and package limits.

### Batch 6.1 — Evidence and architecture review

**Scope**

- Validate the real use case and content model before adding routes.
- Review whether current component/configuration contracts extend cleanly.

**Prerequisites**

- Approved multi-property requirements and commercial scope.

**Deliverables**

- Route/content decision, migration impact, and updated acceptance matrix.

**Validation**

- Prototype with safe fictional or approved client fixtures before committing to public routes.

**Completion criteria**

- Multi-property work solves a documented need rather than speculative platform scope.

### Batch 6.2 — Static multi-property implementation

**Scope**

- Add property index and `[slug].astro` with `getStaticPaths()`.
- Add stable slug validation, shared/property-specific rules, navigation, and breadcrumbs where useful.

**Prerequisites**

- Batch 6.1 approved and isolated client/repository boundary confirmed.

**Deliverables**

- Fully static multi-property routes for the justified deployment only.

**Validation**

- `npm run build`, expected-route inventory, duplicate/invalid slug failures, disabled-property checks, internal-link crawl/manual matrix, and responsive/accessibility regression.

**Completion criteria**

- All configured routes exist at build time with no runtime lookup, backend, or cross-client data exposure.

## 10. Optional future work

Each item requires separate approval:

- Filipino/English internationalization.
- Privacy-reviewed analytics.
- Client-side property filtering for a sufficiently large portfolio.
- Free-form accent colors with full contextual contrast validation.
- Accessible gallery lightbox after the static grid proves insufficient.
- Content collection migration for growing editorial content.
- Vitest or Lighthouse CI after a demonstrated gap beyond the minimum QA set.
- External booking, map, form, or chat services after privacy/performance review.

## 11. Batch handoff template

```text
Intent:
Files changed:
Notable decisions:
User changes preserved:
Validation actually run:
Validation not run:
Screenshot/evidence locations:
Known risks:
Owner decisions needed next:
```

## 12. Global completion definition

The initial product is complete only when:

- The controlled visual prototype gate was approved before page-set expansion.
- The Studio and single-property flagship template build entirely statically.
- Coastal Luxury, Urban Modern, and Cozy Escape differ in typography, rhythm, imagery, surfaces, and accessible palettes.
- The five-stage configurator is deterministic, accessible, not persisted, and resilient to clipboard failure.
- Internal drafts, approved fictional portfolio content, and approved real-client content have enforceable boundaries.
- Required checks have evidence at 375, 768, 1024, and 1440 widths.
- Pricing, contacts, domain, legal terms, and hosting ownership are approved or omitted—not invented.
- No unapproved dependency, backend, service, deployment, commit, or publication was introduced.
