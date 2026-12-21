/**
 * Homepage showroom content: the three sample sites as shown in the hero and the showcase blocks,
 * the "What every site includes" grid, and the developer-band placeholders.
 * Screenshots are of this project's own fictional sample sites (asset IDs SS-SC-001 to SS-SC-008).
 * Copy marked `draft` was written for the showroom redesign (2026-12-20) and awaits owner approval.
 */
import type { ImageMetadata } from 'astro';
import type { StudioDesignPreview } from './home';
import noirDesktop from '../../assets/studio/showroom/noir-desktop.webp';
import noirPhone from '../../assets/studio/showroom/noir-phone.webp';
import noirResidence from '../../assets/studio/showroom/noir-residence.webp';
import tideDesktop from '../../assets/studio/showroom/tide-desktop.webp';
import tidePhone from '../../assets/studio/showroom/tide-phone.webp';
import weekendDesktop from '../../assets/studio/showroom/weekend-desktop.webp';
import weekendPhone from '../../assets/studio/showroom/weekend-phone.webp';
import weekendRooms from '../../assets/studio/showroom/weekend-rooms-dusk.webp';
import developerPhoto from '../../assets/studio/developer-john-316.webp';

export type ShowroomContentStatus = 'approved' | 'draft';

export interface ShowroomScreenshot {
  src: ImageMetadata;
  alt: string;
}

export interface ShowroomSample {
  /** Matches a design in studioHome.designs, which supplies the category and description. */
  id: StudioDesignPreview['id'];
  key: 'noir' | 'tide' | 'weekend';
  siteName: string;
  href: `/designs/${string}/`;
  desktop: ShowroomScreenshot;
  phone: ShowroomScreenshot;
  /** The screenshot in the showcase block: the view that best shows the signature feature. */
  feature: ShowroomScreenshot;
  signature: { name: string; body: string; status: ShowroomContentStatus };
}

export const showroomSamples: readonly ShowroomSample[] = [
  {
    id: 'condo-apartment',
    key: 'noir',
    siteName: 'NOIR Residence',
    href: '/designs/condo-apartment/',
    desktop: { src: noirDesktop, alt: 'NOIR Residence home page on a laptop' },
    phone: { src: noirPhone, alt: 'NOIR Residence home page on a phone' },
    feature: { src: noirResidence, alt: 'NOIR Residence page: dark charcoal layout with a black-and-white photo and champagne details' },
    signature: {
      name: 'Night-city minimal',
      body: 'Charcoal surfaces, black-and-white photography and one champagne accent, so a compact city unit feels calm and considered.',
      status: 'draft',
    },
  },
  {
    id: 'resort-villa',
    key: 'tide',
    siteName: 'Tide House',
    href: '/designs/resort-villa/',
    desktop: { src: tideDesktop, alt: 'Tide House home page on a laptop' },
    phone: { src: tidePhone, alt: 'Tide House home page on a phone' },
    feature: { src: tideDesktop, alt: 'Tide House home page: a full-screen pool photo with the headline on a limestone card' },
    signature: {
      name: 'Cinematic scroll and page transitions',
      body: 'Full-screen photos reveal slowly as guests scroll, and each page fades into the next, so browsing feels like walking the grounds.',
      status: 'draft',
    },
  },
  {
    id: 'staycation-house',
    key: 'weekend',
    siteName: 'Weekend Home',
    href: '/designs/staycation-house/',
    desktop: { src: weekendDesktop, alt: 'Weekend Home home page on a laptop' },
    phone: { src: weekendPhone, alt: 'Weekend Home home page on a phone' },
    feature: { src: weekendRooms, alt: 'Weekend Home room explorer at dusk: a drawn cutaway house with the family room lit' },
    signature: {
      name: 'Guest counter and light-up room explorer',
      body: 'Guests set how many are coming, see the matching rate, then tap through a drawn house where each room lights up and shows who sleeps where.',
      status: 'draft',
    },
  },
];

export const showroomLabels = {
  carousel: 'The three sample sites',
  signature: 'Signature feature',
  view: 'View sample',
  pause: 'Pause rotation',
  play: 'Play rotation',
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
