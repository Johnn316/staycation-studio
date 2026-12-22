// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // Content Security Policy, emitted as a <meta> tag on every page. Astro hashes
  // the inline scripts and styles it renders at build time, so the policy never
  // goes stale. frame-ancestors can't live in a meta tag; it is in public/_headers.
  // <script is:inline> tags are never hashed. The Tide and Weekend motion scripts
  // (public/js/) load as the first element in <body>, after the meta tag, and are
  // covered by script-src 'self'.
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self'",
        "font-src 'self' data:",
        "base-uri 'none'",
        "form-action 'none'"
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: {
        resources: [
          "'self'",
          // style="--var: …" attributes (photo focal points); they cannot run code.
          { resource: "'unsafe-inline'", kind: 'attribute' }
        ]
      }
    }
  },

  vite: {
    plugins: [tailwindcss()]
  }
});