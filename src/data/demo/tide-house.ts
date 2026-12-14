import type { ImageMetadata } from 'astro';
import poolCabanaImage from '../../assets/demo/tide-house/tide-pool-cabana.webp';
import poolLoungersImage from '../../assets/demo/tide-house/tide-pool-loungers.webp';
import gardenPathImage from '../../assets/demo/tide-house/tide-garden-path.webp';
import thatchedVillasImage from '../../assets/demo/tide-house/tide-thatched-villas.webp';
import outdoorShowerImage from '../../assets/demo/tide-house/tide-outdoor-shower.webp';
import bedroomImage from '../../assets/demo/tide-house/tide-bedroom.webp';
import linenImage from '../../assets/demo/tide-house/tide-linen.webp';
import type { SampleReviewSet, SampleSitePage, SampleSitePageId } from './sample-site';

/**
 * Tide House: fictional private pool-villa resort sample (Resort & Villa card).
 * Content class: portfolio-fictional. The owner approved the fact sheet on 2026-12-14
 * (docs/TIDE_HOUSE_CONTENT_CHECKLIST.md); every fact below must match it.
 * Photography: interim stock set registered in docs/ASSET_REGISTER.md. To swap in a new
 * set, replace the records in `tidePhotos` and the slugs in `tidePhotoSlots`; no
 * component holds a photo directly.
 */
export interface TidePhotoAsset {
  id: string;
  /** URL-safe key used to assign the photo to slots. */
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

/* ---------------------------------------------------------------- pages */

export const tidePages = [
  {
    id: 'home',
    label: 'Home',
    path: '/designs/resort-villa/',
    title: 'Tide House | Fictional Resort Website Sample',
    description:
      'Tide House is a fictional resort website sample by Staycation Studio: three private pool villas on a quiet stretch of the Philippine coast.',
  },
  {
    id: 'property',
    label: 'The Villas',
    path: '/designs/resort-villa/villas/',
    title: 'The Villas | Tide House (fictional sample)',
    description:
      'The Pool, Garden and Family Villas at Tide House, a fictional resort website sample by Staycation Studio. Each villa has its own private pool.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/designs/resort-villa/gallery/',
    title: 'Gallery | Tide House (fictional sample)',
    description: 'Photographs of the villas, pools and gardens in the Tide House fictional resort website sample by Staycation Studio.',
  },
  {
    id: 'amenities-rates',
    label: 'Amenities & Rates',
    path: '/designs/resort-villa/amenities-rates/',
    title: 'Amenities & Rates | Tide House (fictional sample)',
    description:
      'Sample villa rates, amenities, house rules and booking terms for Tide House, a fictional resort website sample by Staycation Studio.',
  },
  {
    id: 'location',
    label: 'Location',
    path: '/designs/resort-villa/location/',
    title: 'Location | Tide House (fictional sample)',
    description: 'Where Tide House is and how to arrive, in this fictional resort website sample by Staycation Studio.',
  },
  {
    id: 'inquire',
    label: 'Inquire',
    path: '/designs/resort-villa/inquire/',
    title: 'Inquire | Tide House (fictional sample)',
    description: 'Questions and inquiry details for Tide House, a fictional resort website sample by Staycation Studio.',
  },
] as const satisfies readonly SampleSitePage[];

export type TidePage = (typeof tidePages)[number];

export function getTidePage(id: SampleSitePageId): TidePage {
  const page = tidePages.find((item) => item.id === id);
  if (!page) throw new Error(`Unknown Tide House page: ${id}`);
  return page;
}

const path = (id: SampleSitePageId) => getTidePage(id).path;

/* ---------------------------------------------------------------- photo slots */

/**
 * Where each photo appears. Rules from the lab (2026-12-14): full-screen slots (hero, scenes,
 * page headers, closing) take wide or room photos, never close-ups; a photo appears at most
 * twice on a page; the home filmstrip lists only photos not used elsewhere on Home and stays
 * hidden until it has at least three.
 */
export const tidePhotoSlots = {
  heroSlides: ['pool-cabana', 'garden-path', 'bedroom'],
  scenes: { rooms: 'bedroom', guests: 'garden-path' },
  villas: { pool: 'pool-loungers', garden: 'thatched-villas', family: 'linen' },
  closing: 'pool-cabana',
  homeFilmstrip: ['outdoor-shower'],
  pageHeaders: {
    property: 'bedroom',
    gallery: 'thatched-villas',
    'amenities-rates': 'pool-cabana',
    location: 'garden-path',
    inquire: 'pool-loungers',
  },
  location: 'thatched-villas',
  reviews: { property: 'garden-path' },
} as const satisfies {
  heroSlides: readonly TidePhotoSlug[];
  scenes: Record<'rooms' | 'guests', TidePhotoSlug>;
  villas: Record<'pool' | 'garden' | 'family', TidePhotoSlug>;
  closing: TidePhotoSlug;
  homeFilmstrip: readonly TidePhotoSlug[];
  pageHeaders: Record<Exclude<SampleSitePageId, 'home'>, TidePhotoSlug>;
  location: TidePhotoSlug;
  reviews: Record<'property', TidePhotoSlug>;
};

/* ---------------------------------------------------------------- reviews */

/** Labelled template reviews (see SampleReview): this sample has no real guests. */
export const tideReviews = {
  heading: 'Guest reviews',
  label: 'Review layout · sample',
  items: [
    {
      kind: 'short',
      quote: 'Your guests’ best review appears here, pulled from Google or Facebook with their permission.',
      source: '— Guest name · Google review',
    },
    {
      kind: 'long',
      quote:
        'A longer review fits here too. Two or three sentences work best: what the guest loved about their villa, who they came with, and why they would book again. It appears word for word, with their permission.',
      source: '— Guest name · Facebook review',
    },
    {
      kind: 'rated',
      quote: 'A review with its star rating, shown exactly as the guest left it.',
      source: '— Guest name · Google review',
      ratingNote: 'Star rating from the source review',
    },
  ],
} as const satisfies SampleReviewSet;

/* ---------------------------------------------------------------- content */

export interface TideFact {
  label: string;
  value: string;
}

export interface TideVilla {
  id: 'pool' | 'garden' | 'family';
  name: string;
  summary: string;
  guests: string;
  facts: readonly TideFact[];
  rates: { weekday: string; weekend: string; covers?: string };
  /** Short "from" price for cards. */
  from: string;
}

export const tideVillas = [
  {
    id: 'pool',
    name: 'Pool Villa',
    summary: 'A villa for two, with a king bed, its own plunge pool and an outdoor shower.',
    guests: 'Up to 2 guests',
    facts: [
      { label: 'Guests', value: 'Up to 2' },
      { label: 'Beds', value: '1 king' },
      { label: 'Bathrooms', value: '1, plus an outdoor shower' },
      { label: 'Size', value: '55 sqm' },
      { label: 'Pool', value: 'Private plunge pool' },
    ],
    rates: { weekday: '₱9,500', weekend: '₱11,500' },
    from: 'From ₱9,500 / night',
  },
  {
    id: 'garden',
    name: 'Garden Villa',
    summary: 'Room for up to four, with a queen bed, two single beds and its own plunge pool.',
    guests: 'Up to 4 guests',
    facts: [
      { label: 'Guests', value: 'Up to 4' },
      { label: 'Beds', value: '1 queen and 2 singles' },
      { label: 'Bathrooms', value: '1' },
      { label: 'Size', value: '65 sqm' },
      { label: 'Pool', value: 'Private plunge pool' },
    ],
    rates: { weekday: '₱9,000', weekend: '₱11,000' },
    from: 'From ₱9,000 / night',
  },
  {
    id: 'family',
    name: 'Family Villa',
    summary: 'Two bedrooms and two bathrooms for up to six, with a private pool and a kitchenette.',
    guests: 'Up to 6 guests',
    facts: [
      { label: 'Guests', value: 'Up to 6' },
      { label: 'Beds', value: '1 king in one bedroom; 2 queens in the other' },
      { label: 'Bathrooms', value: '2' },
      { label: 'Size', value: '110 sqm' },
      { label: 'Pool', value: 'Private pool' },
    ],
    rates: { weekday: '₱16,500', weekend: '₱19,500', covers: 'for up to 4 guests' },
    from: 'From ₱16,500 / night',
  },
] as const satisfies readonly TideVilla[];

export const tideHouse = {
  name: 'Tide House',
  ratesNote: 'Sample rates for illustration.',
  addressNote: 'The exact address and directions are sent with your booking confirmation.',

  hero: {
    headline: 'Slow days by the water.',
    lead: 'Three private pool villas on a quiet stretch of the Philippine coast.',
    primaryAction: { label: 'Explore the villas', href: path('property') },
    secondaryAction: { label: 'See rates', href: path('amenities-rates') },
  },
  /** Home facts band: short value + label pairs (owner-approved wording). */
  facts: [
    { value: '3', label: 'Pool villas' },
    { value: '₱9,000', label: 'From, per night' },
    { value: '6', label: 'Guests, max' },
  ],
  scenes: {
    rooms: {
      heading: 'Rooms that open to the garden.',
      body: 'Light comes in through wide doors, the linen is fresh, and your own pool is a few steps away.',
    },
    guests: {
      heading: 'Who it is for',
      items: [
        { title: 'Couples', text: 'The Pool Villa: a king bed, a plunge pool and mornings that start late.' },
        { title: 'Families', text: 'The Family Villa: two bedrooms, a kitchenette, and under-6s stay free.' },
        { title: 'Barkada', text: 'Room for up to six, with breakfast for everyone included.' },
      ],
    },
  },
  homeVillas: {
    heading: 'The villas',
    lead: 'Each villa has its own private pool. Breakfast, daily housekeeping, Wi-Fi and parking are included in every stay.',
    action: { label: 'Compare the villas', href: path('property') },
  },
  homeFilmstrip: {
    heading: 'A walk through',
    hint: 'Drag, scroll or use the buttons to move through the photos.',
  },
  homeLinks: {
    heading: 'Plan your stay',
    items: [
      { id: 'property', summary: 'Beds, sizes, pools and rates for each villa.' },
      { id: 'gallery', summary: 'The villas, pools and gardens in photographs.' },
      { id: 'amenities-rates', summary: 'What is included, sample rates and house rules.' },
      { id: 'location', summary: 'The coast, and how to arrive.' },
      { id: 'inquire', summary: 'Common questions and how to get in touch.' },
    ],
  },
  studioCta: {
    heading: 'Want a site like this for your resort?',
    body: 'Tide House is a fictional sample. Staycation Studio designs and builds sites like it for Philippine resorts and villas.',
    action: { label: 'Talk to Staycation Studio', href: '/#contact' },
  },

  pageHeaders: {
    property: { title: 'Three villas, each with its own pool.', intro: 'For two, for four, or for six. Breakfast and daily housekeeping come with every stay.' },
    gallery: { title: 'Around Tide House.', intro: 'Villas, pools and gardens.' },
    'amenities-rates': { title: 'What is included, and what it costs.', intro: 'Villa and resort amenities, sample rates, house rules and booking terms.' },
    location: { title: 'A quiet stretch of the Philippine coast.', intro: 'Beach access from the resort, and parking on site.' },
    inquire: { title: 'Planning a stay?', intro: 'Answers to common questions, and what to include when you get in touch.' },
  },

  villasPage: {
    included: {
      title: 'Included in every stay',
      items: ['Breakfast for the villa\'s guests', 'Daily housekeeping', 'Wi-Fi', 'Free on-site parking'],
    },
  },

  rates: {
    title: 'Sample rates',
    columns: ['Villa', 'Sunday to Thursday', 'Friday, Saturday and holidays'],
    extras: [
      { label: 'Included', value: 'Breakfast for the villa\'s guests, daily housekeeping, Wi-Fi and parking' },
      { label: 'Extra guest', value: 'Family Villa only: ₱1,500 per night for guests 5 and 6, breakfast included' },
      { label: 'Children', value: 'Under 6 stay free when sharing existing beds' },
      { label: 'Early check-in or late check-out', value: 'On request, subject to availability: ₱1,000 per hour' },
    ],
  },
  amenities: [
    {
      title: 'In every villa',
      items: ['Private pool', 'Air-conditioning', 'Wi-Fi', 'Fridge', 'Coffee and tea', 'Safe', 'Bath and pool towels', 'Toiletries', 'Kitchenette (Family Villa)'],
    },
    {
      title: 'Around the resort',
      items: ['Main pool', 'Gardens', 'Beach access', 'Breakfast at the clubhouse', 'Free on-site parking', '24-hour security'],
    },
  ],
  houseRules: {
    title: 'House rules',
    items: [
      'No smoking or vaping indoors; there is a designated area outside',
      'No pets',
      'No parties or events',
      'Quiet hours from 10:00 PM to 7:00 AM',
      'Visitors register at reception and leave by 9:00 PM',
      'Children must be supervised in the pools at all times; there is no lifeguard on duty',
    ],
  },
  booking: {
    title: 'Booking and cancellation',
    items: [
      'A 50% down payment confirms your booking; the balance is due at check-in.',
      'Pay by GCash, bank transfer or cash.',
      'A ₱3,000 refundable security deposit per villa is paid at check-in.',
      'Check-in from 2:00 PM, check-out by 12:00 noon.',
      'Full refund up to 14 days before arrival; 50% from 13 to 7 days before.',
      'Under 7 days or no-show: non-refundable, but your payment can be moved to a new date once, within 3 months.',
      'If a storm warning signal is raised for the area on your dates, you can move your booking for free.',
    ],
  },

  location: {
    heading: 'Between the garden and the sea.',
    body: 'Tide House sits on a quiet stretch of the Philippine coast, with beach access from the resort and gardens between the villas.',
    arrival: {
      title: 'Getting there',
      items: [
        'By car: free parking on site.',
        'By public transport: tell us which town terminal you are arriving at, and we will advise you on the last part of the trip.',
        'On arrival: check in at reception from 2:00 PM.',
      ],
    },
  },

  faq: [
    { question: 'Is breakfast included?', answer: 'Yes, for every guest staying in the villa. It is served at the clubhouse.' },
    { question: 'Does every villa have a private pool?', answer: 'Yes. The Pool and Garden Villas each have a private plunge pool, and the Family Villa has its own private pool. Guests can also use the main pool.' },
    { question: 'Can we bring children?', answer: 'Yes. Children under 6 stay free when sharing existing beds. There is no lifeguard on duty, so children must be supervised in the pools at all times.' },
    { question: 'Can we bring food or cook?', answer: 'Outside food is welcome. Cooking is only possible in the Family Villa kitchenette.' },
    { question: 'Can friends visit during the day?', answer: 'Yes. Visitors register at reception and leave by 9:00 PM.' },
    { question: 'How do we book and pay?', answer: 'Send your dates and number of guests. A 50% down payment by GCash or bank transfer confirms the booking; the balance is due at check-in, plus a ₱3,000 refundable security deposit.' },
    { question: 'What if a storm hits?', answer: 'If a storm warning signal is raised for the area on your dates, you can move your booking for free.' },
    { question: 'Is it on the beach?', answer: 'The resort has beach access. The exact address and directions are sent with your booking confirmation.' },
  ],
  inquiry: {
    heading: 'Send your dates and we will take it from there.',
    checklistTitle: 'Include in your message',
    checklist: ['Which villa', 'Your check-in and check-out dates', 'Number of guests, and ages of any children', 'Estimated arrival time', 'Any requests'],
    channelsLabel: 'Example channels',
    channels: ['Messenger', 'WhatsApp'],
    channelNote: 'On a real resort website, these open the owner\'s chat. This sample has no live booking channel.',
  },
} as const;
