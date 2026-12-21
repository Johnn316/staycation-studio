/**
 * Homepage showroom content: the three sample sites as shown in the gallery, the
 * "What every site includes" grid, the developer portrait and the developer-band placeholder.
 * Screenshots are full-page captures of this project's own fictional sample sites (SS-SC-009 to SS-SC-011).
 * Copy marked `draft` awaits owner approval.
 */
import type { ImageMetadata } from 'astro';
import type { StudioDesignPreview } from './home';
import noirFull from '../../assets/studio/showroom/noir-full.webp';
import tideFull from '../../assets/studio/showroom/tide-full.webp';
import weekendFull from '../../assets/studio/showroom/weekend-full.webp';
import developerPhoto from '../../assets/studio/developer-john-316.webp';

export type ShowroomContentStatus = 'approved' | 'draft';

export interface ShowroomSample {
  /** Matches a design in studioHome.designs. */
  id: StudioDesignPreview['id'];
  /** Also picks the colour mat (`--studio-mat-<key>` in global.css). */
  key: 'noir' | 'tide' | 'weekend';
  siteName: string;
  href: `/designs/${string}/`;
  /** Full-page capture of the sample's Home at 1440 px wide (reduced motion), stored at 1280 px wide. */
  page: { src: ImageMetadata; alt: string };
  tags: readonly [string, string, string];
  /** `wide` spans the full gallery row from 1024 px. */
  layout: 'wide' | 'half';
}

/** Gallery order: the photo-led site hangs wide first, the other two side by side. */
export const showroomSamples: readonly ShowroomSample[] = [
  {
    id: 'resort-villa',
    key: 'tide',
    siteName: 'Tide House',
    href: '/designs/resort-villa/',
    page: { src: tideFull, alt: 'Tide House home page, from top to bottom' },
    tags: ['Resort & villa', 'Cinematic scroll', '6 pages'],
    layout: 'wide',
  },
  {
    id: 'condo-apartment',
    key: 'noir',
    siteName: 'NOIR Residence',
    href: '/designs/condo-apartment/',
    page: { src: noirFull, alt: 'NOIR Residence home page, from top to bottom' },
    tags: ['Condo', 'Night-city minimal', '6 pages'],
    layout: 'half',
  },
  {
    id: 'staycation-house',
    key: 'weekend',
    siteName: 'Weekend Home',
    href: '/designs/staycation-house/',
    page: { src: weekendFull, alt: 'Weekend Home home page, from top to bottom' },
    tags: ['Staycation house', 'Guest counter & room explorer', '6 pages'],
    layout: 'half',
  },
];

export const showroomLabels = {
  status: 'draft' satisfies ShowroomContentStatus,
  view: 'View sample',
  tags: 'Tags',
  hoverHint: 'Hover or focus a site to scroll through its home page.',
  touchHint: 'Tap a site to open it.',
} as const;

export const studioIncludes = {
  status: 'draft' satisfies ShowroomContentStatus,
  label: 'In every website',
  headline: 'What every site includes',
  items: [
    { id: 'mobile', title: 'Mobile-first', body: 'Designed on a phone screen first, then checked on tablets and desktops.' },
    { id: 'fast', title: 'Fast', body: 'Static pages and optimised photos, so pages open quickly even on mobile data.' },
    { id: 'gallery', title: 'Photo gallery', body: 'All your photos in one place, with a full-screen viewer guests can swipe through.' },
    { id: 'rates', title: 'Rates page', body: 'Rates, inclusions and house rules on one clear page, so guests ask fewer questions.' },
    { id: 'inquiry', title: 'Inquiry channels', body: 'Buttons that open Messenger, WhatsApp, a phone call or email, whichever you use.' },
    { id: 'google', title: 'Google-ready', body: 'Page titles, descriptions and clean links that search engines can read on every page.' },
  ],
} as const;

/** Owner-supplied portrait (SS-PH-004): 320x400 cut-out, shown at 200x250 CSS px so it stays sharp. */
export const studioDeveloperPhoto = {
  src: developerPhoto,
  alt: 'John 316, the developer, in a pink polo shirt',
} as const;

/** Placeholder the owner fills in later; rendered with a visible "To fill in" tag. Not publishable as is. */
export const studioDeveloperSlots = {
  proofNote: 'Proof line: one short, true sentence, e.g. what you have built or for whom.',
  tag: 'To fill in',
} as const;
