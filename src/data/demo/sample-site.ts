/**
 * Shared contract for the fictional sample websites linked from the Studio showroom.
 * Each sample keeps its own brand, layout, components and styles; only this
 * page structure and the sample frame (notice + back link) are shared.
 */

export type SampleSitePageId = 'home' | 'property' | 'gallery' | 'amenities-rates' | 'location' | 'inquire';

export interface SampleSitePage {
  id: SampleSitePageId;
  /** Navigation label, adapted to the property type (e.g. "The Residence", "The Villa"). */
  label: string;
  /** Absolute route with trailing slash, under the sample's /designs/<slug>/ family. */
  path: `/designs/${string}/`;
  /** Text for the <title>; the site name is appended by the layout. */
  title: string;
  description: string;
}

export const sampleSiteFrame = {
  studioName: 'Staycation Studio',
  notice: 'Fictional sample by Staycation Studio',
  showroomLabel: 'Back to showroom',
  showroomHref: '/#designs',
} as const;

/**
 * Testimonials. Fictional samples show labelled TEMPLATE reviews only: no realistic quotes, no
 * invented reviewer names, a visible "sample" label. A client site replaces them with real reviews
 * the guest has permitted, credited by first name and source only (e.g. "Ana · Google review").
 */
export interface SampleReview {
  /** Layout variant this slide demonstrates. */
  kind: 'short' | 'long' | 'rated';
  quote: string;
  /** Credit line, e.g. "— Guest name · Google review". */
  source: string;
  /**
   * "rated" variant only: caption beside an empty (outline) star row. Samples never show a filled
   * or numeric rating; a client site shows the guest's real rating from the source review.
   */
  ratingNote?: string;
}

export interface SampleReviewSet {
  heading: string;
  /** Visible label marking the section as a layout sample. */
  label: string;
  items: readonly SampleReview[];
}
