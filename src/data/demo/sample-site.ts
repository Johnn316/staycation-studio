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
