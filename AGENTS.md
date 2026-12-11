## Development

Astro is installed locally in this repository.

When starting the development server from PowerShell, use:

    npx astro dev --background

Manage the background server with:

    npx astro dev status
    npx astro dev logs
    npx astro dev stop

Do not install Astro globally.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project Scope

Staycation Studio serves Philippine staycation owners, vacation-rental operators, and private resorts through two connected, fully static experiences:

1. The Studio marketing website: homepage, portfolio and demo sites, service packages, about, contact, FAQs, and an interactive design configurator.
2. A reusable client staycation template: property overview, galleries, amenities, rates and packages, house rules, location and directions, inquiry links, and client-specific branding.

The configurator collects website style, brand palette, business name, site structure, sections, and features. It must generate a clear, human-readable project brief that a visitor can copy into Messenger. Keep this workflow browser-only unless a backend is explicitly approved.

## Architecture

- Preserve fully static output for both experiences. Do not add server-rendered routes, API endpoints, server actions, databases, authentication, or other backend services without explicit approval.
- Prefer `.astro` components for pages, layouts, navigation, content sections, and other content-focused UI. Use React only for stateful or interactive functionality that Astro and browser-native behavior cannot reasonably provide.
- Treat React components as isolated islands. Hydrate them with the least eager `client:*` directive that meets the interaction requirement, and do not hydrate static presentation.
- Keep strict TypeScript enabled for project code. Define explicit props and domain types, avoid `any`, and validate or narrow untrusted browser data before use.
- Keep business content and client data separate from rendering components. Store reusable, typed content/configuration in dedicated data or content modules rather than embedding property details throughout templates.
- Model client-specific branding, sections, amenities, rates, rules, contact channels, and feature flags as reusable configuration. A new client should not require forking or rewriting core components.
- Keep Studio-specific components and reusable property-template components clearly separated. Share only genuinely common primitives, tokens, utilities, layouts, and types.
- Favor semantic HTML and platform/browser capabilities over JavaScript. Avoid adding runtime dependencies for behavior that Astro, CSS, or native HTML can handle.

## Project Organization

- Keep route entry points in `src/pages/`, reusable Astro UI in `src/components/`, interactive React islands in an explicitly named component area, layouts in `src/layouts/`, and non-rendering content/configuration in `src/content/` or `src/data/` as the project grows.
- Use clear feature- or domain-based names. Do not create vague dumping-ground files or directories such as `misc`, `helpers`, or `common` without a well-defined responsibility.
- Keep components focused and composable. Extract a shared component or pattern when repetition is real; do not create abstractions for one-off markup prematurely.
- Keep public assets in `public/` only when they must be served unchanged. Prefer Astro's asset pipeline for imported, optimizable images when appropriate.
- Do not mix Studio marketing copy with fictional demo-property copy or real client content. Make the content source and publishing status evident in data and file naming.

## Styling and Design System

- Use Tailwind CSS 4 conventions and the existing Vite integration. Prefer CSS-first theme configuration, semantic utilities, and statically discoverable class names; do not add legacy Tailwind configuration or plugins without a demonstrated need.
- Establish shared design tokens rather than scattering arbitrary values. Use a layered system where practical: primitive values feed semantic tokens, and semantic tokens feed component-level decisions.
- Keep color, typography, spacing, radii, shadow, container, icon, z-index, and motion scales consistent across both experiences. Document the purpose of tokens and avoid raw brand colors inside reusable components.
- Preserve a stable component language for buttons, cards, form controls, navigation, galleries, badges, and inquiry calls to action, including hover, focus, active, disabled, and error states.
- Use Tailwind utilities directly for local styling, extracting shared components or CSS only when a pattern is repeated or needs a coherent semantic contract.
- Avoid dynamically constructed Tailwind class names that the build cannot detect. Map variants to complete, explicit class strings.
- Do not introduce a component library or styling dependency merely because a project-local skill mentions it. Any new dependency requires explicit approval and must fit the Astro-first architecture.

## Brand and Content Direction

- Aim for a premium, warm, hospitality-focused visual direction suited to Philippine leisure properties and service businesses. Avoid generic SaaS dashboards, interchangeable startup visuals, and visual trends that obscure property content.
- Let strong property imagery, clear information hierarchy, generous but disciplined spacing, and confident typography carry the experience. Decorative effects must support, not compete with, trust and conversion.
- Keep Studio messaging professional, helpful, transparent, and locally relevant. Do not overpromise results or imply services, partnerships, credentials, availability, or guarantees that have not been approved.
- Never fabricate testimonials, star ratings, reviews, client logos, property facts, rates, amenities, locations, awards, occupancy claims, or booking availability.
- Clearly label fictional demonstration properties and placeholder content wherever users could mistake them for real businesses or offers.
- Require client approval before publishing business names, contact details, rates, policies, claims, directions, or other client-supplied details.

## UI and UX

- Design mobile-first, then verify layouts at 375, 768, 1024, and 1440 CSS pixels. Avoid horizontal overflow, fixed-width page structures, clipped text, and content hidden behind sticky elements.
- Maintain consistent typography, spacing, content widths, grids, card dimensions, media aspect ratios, and section rhythm across pages.
- Keep body copy readable: use an appropriate mobile base size, comfortable line height, and controlled line length. Prefer wrapping over truncating meaningful hospitality or property information.
- Give each page or section a clear information hierarchy and primary action. Keep Messenger and WhatsApp inquiry actions recognizable, specific, and visually consistent without overwhelming content.
- Ensure primary interactions work by tap or keyboard and never depend on hover alone. Provide visible hover, pressed, selected, disabled, loading, success, and error states when applicable.
- Use appropriately sized touch targets, targeting at least 44 by 44 CSS pixels for primary interactive controls, with adequate spacing to prevent accidental taps.
- Use one coherent icon style, accessible text labels, and official brand marks. Do not use emoji as structural interface icons.
- Avoid unnecessary animation. Motion must communicate state or hierarchy, use shared timing tokens, favor `transform` and `opacity`, remain interruptible, and never block interaction.
- Respect `prefers-reduced-motion`; disable or substantially reduce nonessential transitions, parallax, auto-rotation, and reveal effects.
- Carousels, galleries, accordions, and multi-step configurator controls must expose clear controls and state. Auto-advancing content requires pause/stop behavior and must stop on focus or reduced-motion preference.

## Accessibility

- Target WCAG 2.2 AA for public pages and interactive flows.
- Use semantic landmarks, a logical heading hierarchy, descriptive page titles, a skip link, and meaningful link text.
- Preserve visible keyboard focus indicators with sufficient contrast. Ensure tab order follows visual order and sticky UI or overlays never obscure the focused control.
- Maintain at least 4.5:1 contrast for normal text and 3:1 for large text and meaningful non-text UI boundaries. Do not use color as the only way to communicate state.
- Give meaningful images useful alternative text and decorative images empty alt text or equivalent exclusion from the accessibility tree.
- Give every form control a persistent visible label. Associate instructions and errors programmatically, place errors near fields, and move focus appropriately after an invalid submission.
- Give icon-only controls accessible names and expose relevant states such as expanded, pressed, or selected. Hide decorative icons from assistive technology when visible text already supplies the meaning.
- Do not disable browser zoom. Check layouts with enlarged text and keyboard-only navigation.
- Provide keyboard and single-pointer alternatives for drag, swipe, or gesture-only interactions.

## Configurator Rules

- Keep configurator state and generation logic deterministic, typed, and separate from presentation. The same selections should produce the same brief structure.
- Use progressive disclosure so clients can make decisions without facing every option at once. Make the current step, selected options, validation state, and path backward clear.
- Preserve user-entered values while moving between steps in the active browser session. Do not imply that data is saved remotely when there is no backend.
- Generate plain, human-readable copy suitable for Messenger. Include the client's selections faithfully, omit unselected optional features, and avoid inventing scope, prices, timelines, or property facts.
- Provide a clear copy action, accessible success or failure feedback, and a manual selection fallback if clipboard access is unavailable.
- Treat outbound Messenger and WhatsApp actions as external links. Encode prefilled text safely, use the correct destination format, and never expose secrets or private configuration in URLs.

## Assets and Property Content

- Use only imagery, fonts, icons, logos, maps, and other assets with appropriate permission or licensing for the intended use.
- Track each third-party asset's source, creator when required, license, download date, usage restrictions, and any attribution requirement in project documentation.
- Do not scrape or reuse Airbnb, Facebook, booking-platform, or competitor property photos without explicit rights from the owner.
- Use responsive image formats and sizes where practical, prefer AVIF/WebP with appropriate fallbacks, declare intrinsic dimensions or aspect ratios, and lazy-load noncritical media to reduce layout shift.
- Do not lazy-load the primary above-the-fold image when doing so would harm perceived loading performance. Avoid unnecessary preloads and oversized source files.
- Obtain and record client approval for real property photos, logos, contact channels, maps, policies, rates, and other publishable business details.

## Performance and External Services

- Keep client-side JavaScript and hydration small. Review any third-party script for privacy, performance, licensing, and necessity before use; load approved noncritical scripts without blocking rendering.
- Do not execute project-local or third-party automation scripts without first reading and understanding the script and its inputs, outputs, network behavior, and file mutations.
- Do not add analytics, tracking pixels, chat widgets, map embeds, remote forms, or other external services without explicit approval.
- Reserve space for media and dynamic UI to prevent cumulative layout shift. Avoid layout-thrashing animations and unnecessary client-side rendering.
- Never place secrets, private tokens, or credentials in client code, `public/`, static output, or repository-tracked configuration.

## Quality Checks

- Run `npm run build` after implementation changes that can affect production output. Run additional relevant checks only when their tooling is already configured.
- Manually check responsive layouts at 375, 768, 1024, and 1440 CSS pixels, including landscape where fixed or dense UI may be affected.
- Verify there is no horizontal page overflow, clipped content, unexpected layout shift, broken media, or overlap with sticky/fixed elements.
- Check keyboard navigation, focus visibility and order, semantic headings and landmarks, form labels and errors, image alternatives, color contrast, and reduced-motion behavior.
- Verify every external inquiry link, including Messenger, WhatsApp, telephone, email, maps, and social links, with the intended target and safely encoded content.
- Test configurator selection, back/forward behavior, validation, generated-brief accuracy, clipboard success/failure feedback, and reset behavior.
- Check the built static output for accidental placeholder copy, fictional content missing a demo label, unapproved business details, and broken internal routes.
- Do not claim a build, test, audit, link check, or browser check passed unless it was actually executed. Report what was run, what was not run, and any remaining risk.

## Workflow and Change Safety

- Work in small, reviewable batches. Explain the intent, notable implementation choices, validation performed, and remaining risks in the handoff.
- Inspect the working tree before editing. Preserve unrelated user changes and do not reformat or rewrite out-of-scope files.
- Do not deploy, publish, push to GitHub, or create a pull request unless explicitly requested.
- Do not create commits unless explicitly requested.
- Do not install, remove, or upgrade dependencies without explicit approval.
- Do not modify AquaLink PH or TalaBook. Treat them as separate protected projects even if they are accessible from the same machine or parent directory.
- Review third-party scripts before executing them. Do not run a skill's setup, generator, synchronization, or validation script merely because it is documented.
- When requirements conflict, preserve user data and existing approved behavior, keep the site static, and raise the conflict before introducing a new service or broad architectural change.
