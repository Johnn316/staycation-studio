# Homepage Polish — Batch A Decisions

Status: Implemented for owner visual review
Scope: Typography, hero proportions, Studio mark, John 316 identity, and visual consistency

## Typography evaluation

> **Superseded 2026-12-12.** Plus Jakarta Sans was not adopted. The homepage now uses Newsreader with Hanken Grotesk (Direction A). See "Studio homepage design system" in `docs/DESIGN_SYSTEM.md`. The evaluation below is kept for history.

Plus Jakarta Sans is recommended for a future owner-approved self-hosted typography update. Its open counters, taller x-height, and geometric-but-human character fit Staycation Studio's Quiet Modern direction better than a neutral default UI sans while remaining readable for navigation and body copy.

The upstream project identifies Plus Jakarta Sans as available under the SIL Open Font License 1.1:

- Source: https://github.com/tokotype/PlusJakartaSans
- License: https://github.com/tokotype/PlusJakartaSans/blob/master/OFL.txt

No font file was downloaded or added in Batch A. The homepage continues to use the dependency-free system sans stack so this batch does not introduce an unreviewed asset, network request, or inconsistent partial font set.

Before adopting Plus Jakarta Sans, the owner should approve:

1. The exact upstream release and variable/static files.
2. Repository storage of the font binary and its `OFL.txt` license.
3. The production subset and weight range; the proposed minimum is upright weights 400–700.
4. A local `@font-face` implementation using `font-display: swap` or `optional`, with no external font CDN.
5. Browser comparison against the current system stack for layout shifts, readability, and heading wraps.

## Studio mark exploration

Two restrained directions were considered:

1. **Framed S path — recommended and implemented.** A continuous S-like route sits inside a compact frame, connecting the Studio initial with the idea of a deliberately composed website canvas. It remains legible at favicon size and avoids generic houses or code brackets.
2. **Offset SS bars — not selected.** Two offset geometric strokes created a stronger monogram, but the result felt closer to a technology product and less appropriate for a calm hospitality design service.

The implemented mark supports the wordmark rather than replacing it. Staycation Studio remains the dominant identity; John 316 remains a personal developer signature.

## Batch boundary

This batch does not change homepage messaging, carousel artwork, information architecture, pricing, sample-site routes, the configurator, or any backend behavior.
