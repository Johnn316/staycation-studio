# Staycation Studio

A website studio for Philippine staycation, condo-rental and private-resort owners: a showroom homepage plus three fully built sample property sites, each with its own design.

Live: https://staycation-studio.albinojohnmark23.workers.dev

![Staycation Studio homepage](docs/screenshots/studio-home.jpg)

## Project status

The studio homepage and all three sample sites are built and deployed. The site is a portfolio in progress. It is not open for search engines yet, and it has no working contact channel (see [Known gaps](#known-gaps)).

## The homepage

The homepage is a showroom. The hero headline swaps its last word every 4 seconds ("Your condo / resort / house deserves its own website."), and the photo, palette and floating screenshot change with it. A Condo / Resort / House selector stops the rotation, a pause button stops it too, and keyboard focus inside the hero holds it. With reduced motion on, nothing rotates and the selector still works.

Below the hero, a gallery shows a full-page screenshot of each sample. On hover or focus the card lifts and scrolls through the page; on touch it peeks once. Then come a "What every site includes" grid, a short developer section, the process, pricing and contact.

## The samples

Every sample is a fictional property, six pages long (home, property, gallery, amenities and rates, location, inquire), with its own fonts, tokens and components. A bar at the top of every page says "Fictional sample by Staycation Studio" and links back to the showroom.

### NOIR Residence (condo and apartment)

`/designs/condo-apartment/`. A one-bedroom city condo in an "After dark" style: Instrument Serif and Instrument Sans on near-black surfaces with one champagne accent. The home hero is a slideshow that advances every 6 seconds. It has previous, next, numbered and pause controls, and the arrow keys work. It holds while the pointer or keyboard focus is on it and while the tab is hidden, and it does not advance at all with reduced motion on.

![NOIR Residence hero](docs/screenshots/noir-residence.jpg)

### Tide House (resort and villa)

`/designs/resort-villa/`. Three private pool villas in an "Immersive" style: Cormorant and Karla, limestone cards over full-screen photos. The motion is driven by scroll. Full-bleed photos drift in a light parallax, and in the pinned scenes the photo holds still while a card scrolls across it. Both use CSS scroll-driven animations (`animation-timeline: view()`), with no JavaScript. Sections fade in as they enter the viewport, and a filmstrip on the home page scrolls by drag, buttons or arrow keys.

![Tide House hero](docs/screenshots/tide-house.jpg)

### Weekend Home (staycation house)

`/designs/staycation-house/`. A garden house for up to 12 guests in a "Who's coming" style: Caprasimo and DM Sans, butter and navy with one cobalt accent. Home has a guest counter. Changing the number of guests updates the drawn crowd, the matching rate group, the bed assignments and the highlighted room. The House page has a room explorer: a drawn cutaway of the house where choosing a room turns its light on and shows its details, with a dusk mode. The guests chosen on Home are shown asleep in the beds. The group size is shared between the two pages through `sessionStorage`, so it stays in that tab only and is never sent anywhere. Without JavaScript, every rate and room is simply listed.

![Weekend Home hero](docs/screenshots/weekend-home.jpg)

## How it works

### Static build

Astro builds every page to plain HTML, CSS and a little JavaScript in `dist/`. There are no server routes, API endpoints, database or sign-in. React is installed for a planned configurator but no page uses it yet, so no React ships to the browser.

### Deployment

`wrangler.jsonc` defines a Cloudflare Worker that serves static assets only: no Worker script, just `./dist`. Cloudflare is connected to this GitHub repository and builds and deploys every push to `master`. `.node-version` pins the build to Node 22.

### Content Security Policy, split in two

The CSP is delivered in two parts, for two reasons:

- **Most of the policy is a `<meta>` tag that Astro generates.** `security.csp` in `astro.config.mjs` makes Astro hash every inline script and style it renders and write those hashes into a `<meta http-equiv="Content-Security-Policy">` on every page, on every build. Editing a script can never leave a stale hash that blocks it. A static header file can't do this, because the hashes change with the code.
- **`frame-ancestors` is a header in `public/_headers`.** Browsers ignore `frame-ancestors` in a meta tag, so the clickjacking protection has to be an HTTP header. Cloudflare reads `_headers` from the build output and also sends `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`.

The policy itself is strict: `default-src 'none'`, with scripts, styles, images and fonts from the site's own origin (plus the hashes). `base-uri` and `form-action` are `'none'`. Inline `style="..."` attributes are allowed, because the photo focal points are set as CSS custom properties.

### Motion scripts and reduced motion

Motion is opt-in, so content is visible by default. Tide House and Weekend Home each load a small script (`public/js/tide-motion.js`, `public/js/weekend-motion.js`) that adds a `motion-ok` class to `<html>` only if the visitor has not asked for reduced motion and the browser supports `IntersectionObserver`. Every entrance animation and scroll effect is scoped to `.motion-ok`.

These scripts are the first element in `<body>`, not in `<head>`. Astro writes the CSP meta tag at the end of `<head>`, and a meta CSP only covers what comes after it, so placing them in `<body>` keeps them under the policy (`script-src 'self'`). They are still parser-blocking, so the class is set before the first paint and nothing flashes.

Two failsafes keep content from staying hidden:

- If the page's main script hasn't finished within 3 seconds, the class is removed and everything shows.
- If the visitor turns on reduced motion mid-visit, motion stops and every hidden section is revealed.

Keyboard focus also reveals any section that is still waiting to animate.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7, static output |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` (CSS-first, no config file), plus a CSS file per sample |
| Language | TypeScript, strict |
| Fonts | Self-hosted through `@fontsource` packages |
| Images | Astro's image pipeline (`astro:assets`), WebP output at responsive widths |
| Hosting | Cloudflare Workers static assets |
| Runtime | Node 22.23.4 or newer |

## Project structure

```text
src/
  pages/        Homepage and the three sample sites under designs/
  layouts/      One layout per site (Studio, NOIR, Tide, Weekend)
  components/   studio/ for the homepage; property/ for the samples
  data/         Typed content: studio copy and each sample's fictional content
  styles/       global.css (Tailwind theme and studio tokens), one CSS file per sample
  assets/       Photos and screenshots, processed at build time
public/         Served unchanged: _headers, favicons, the motion scripts
docs/           Planning, design system, asset register, content checklists
artifacts/      Screenshot and validation evidence from past work (not part of the build)
.agents/, .claude/   Skills for AI coding assistants (not part of the build)
astro.config.mjs     Astro config, including the CSP
wrangler.jsonc       Cloudflare deployment config
```

## Commands

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev       # dev server at http://localhost:4321
npm run check     # astro check: type-checks .astro and .ts files
npm run build     # static build to dist/
npm run preview   # serve dist/ locally
```

Run `npm run check` and `npm run build` after any code change. There are no tests or linting configured.

## Known gaps

- **Search engines are blocked.** Every layout sets `<meta name="robots" content="noindex, nofollow, noarchive">`. This is on purpose while the site is unfinished, and it must come off the studio homepage before launch.
- **There is no contact channel yet.** The contact section says "Messenger and email contact details will be added here soon." There is no form. The homepage's "Request a Quote" button and the "Talk to Staycation Studio" button on each sample all link to that section.
- **Everything is sample content.** The three properties are fictional and there are no real clients yet. Pricing says every site is quoted individually and gives no figures.
- **`/designs/` returns 404.** The samples live under it, but there is no index page.
- **The design configurator is not built.** React is installed for it and unused.
- **Leftover prototype code.** An older prototype, Casa Amihan (`PrototypeLayout`, `components/property/prototype/`, `data/demo/casa-amihan.ts`, the `amihan-*` tokens), is no longer used by any page. It is kept until the owner decides what to do with it.
- **No automated tests or CI checks.** Quality checks are `astro check`, the build, and manual browser testing.

## Content and assets

All properties, names and reviews are fictional samples; photos are from free stock sources. Each photo's source and license are recorded in `docs/ASSET_REGISTER.md`.

## License

All rights reserved.
