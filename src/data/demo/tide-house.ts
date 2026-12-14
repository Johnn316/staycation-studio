import type { ImageMetadata } from 'astro';
import poolCabanaImage from '../../assets/demo/tide-house/tide-pool-cabana.webp';
import poolLoungersImage from '../../assets/demo/tide-house/tide-pool-loungers.webp';
import gardenPathImage from '../../assets/demo/tide-house/tide-garden-path.webp';
import thatchedVillasImage from '../../assets/demo/tide-house/tide-thatched-villas.webp';
import outdoorShowerImage from '../../assets/demo/tide-house/tide-outdoor-shower.webp';
import bedroomImage from '../../assets/demo/tide-house/tide-bedroom.webp';
import linenImage from '../../assets/demo/tide-house/tide-linen.webp';

/**
 * Tide House: fictional private pool-villa resort sample (Resort & Villa card).
 * Status: photography registered (docs/ASSET_REGISTER.md, "Tide House photography").
 * Facts, rates and policies are NOT approved yet; do not add any here until the
 * fact sheet is approved.
 */
export interface TidePhotoAsset {
  id: string;
  /** URL-safe key used for photo detail routes and view-transition names. */
  slug: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  focalPoint: string;
  contentStatus: 'illustrative-stock';
}

export const tidePhotos = [
  // Order: wide views, then rooms, then details. Water spout (TIDE-PH-007) removed by the owner 2026-12-14.
  {
    id: 'SS-PH-002',
    slug: 'pool-cabana',
    src: poolCabanaImage,
    alt: 'Pool edged with timber decking, a thatched cabana and dense tropical planting',
    caption: 'Pool and cabana',
    credit: 'Photo by Marc Wieland on Unsplash',
    sourceUrl: 'https://unsplash.com/photos/tropical-villa-with-a-private-pool-and-outdoor-seating-DcRVVXSs_5w',
    focalPoint: '50% 60%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-005',
    slug: 'thatched-villas',
    src: thatchedVillasImage,
    alt: 'Low villas with timber walls and thatched roofs beside a pool under a blue sky',
    caption: 'Villas by the pool',
    credit: 'Photo by Jonathan Borba on Pexels',
    sourceUrl: 'https://www.pexels.com/photo/36394720/',
    focalPoint: '50% 55%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-004',
    slug: 'garden-path',
    src: gardenPathImage,
    alt: 'A worn path through green lawn and tall palms',
    caption: 'The garden path',
    credit: 'Photo by Quang Nguyen Vinh on Pexels',
    sourceUrl: 'https://www.pexels.com/photo/14024990/',
    focalPoint: '50% 50%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-003',
    slug: 'pool-loungers',
    src: poolLoungersImage,
    alt: 'Sun loungers beside a pool, with palms and low buildings behind',
    caption: 'Loungers by the pool',
    credit: 'Photo by Quang Nguyen Vinh on Pexels',
    sourceUrl: 'https://www.pexels.com/photo/14024795/',
    focalPoint: '50% 70%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-008',
    slug: 'bedroom',
    src: bedroomImage,
    alt: 'A white bed facing glass sliding doors that open onto greenery',
    caption: 'Bedroom',
    credit: 'Photo by Marvin Meyer on Unsplash',
    sourceUrl: 'https://unsplash.com/photos/fBdlytm6Hp8',
    focalPoint: '40% 55%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-009',
    slug: 'linen',
    src: linenImage,
    alt: 'An unmade bed with soft white sheets and pillows',
    caption: 'Fresh linen',
    credit: 'Photo by Polina Kuzovkova on Unsplash',
    sourceUrl: 'https://unsplash.com/photos/FOd_Ay1hJYQ',
    focalPoint: '50% 50%',
    contentStatus: 'illustrative-stock',
  },
  {
    id: 'TIDE-PH-006',
    slug: 'outdoor-shower',
    src: outdoorShowerImage,
    alt: 'An outdoor shower set in a timber wall, framed by palm leaves',
    caption: 'Outdoor shower',
    credit: 'Photo by Jonathan Borba on Unsplash',
    sourceUrl: 'https://unsplash.com/photos/wXdueSVNNak',
    focalPoint: '50% 45%',
    contentStatus: 'illustrative-stock',
  },
] as const satisfies readonly TidePhotoAsset[];

export type TidePhotoSlug = (typeof tidePhotos)[number]['slug'];

export function getTidePhoto(slug: TidePhotoSlug): TidePhotoAsset {
  const photo = tidePhotos.find((item) => item.slug === slug);
  if (!photo) throw new Error(`Unknown Tide House photo: ${slug}`);
  return photo;
}
