import type { ImageMetadata } from 'astro';
import bathroomVanityImage from '../../assets/demo/noir/noir-bathroom-vanity.jpg';
import bathroomImage from '../../assets/demo/noir/noir-bathroom.jpg';
import bedroomDetailImage from '../../assets/demo/noir/noir-bedroom-detail.jpg';
import bedroomImage from '../../assets/demo/noir/noir-bedroom.jpg';
import hallwayImage from '../../assets/demo/noir/noir-hallway.jpg';
import darkKitchenImage from '../../assets/demo/noir/noir-kitchen-dark.jpg';
import kitchenImage from '../../assets/demo/noir/noir-kitchen-irena-oze-unsplash.jpg';
import livingRoomImage from '../../assets/demo/noir/noir-living-room.jpg';
import makatiImage from '../../assets/demo/noir/noir-makati-skyline-night.webp';
import type { SampleReviewSet, SampleSitePage, SampleSitePageId } from './sample-site';

/** NOIR Residence page map. Labels and routes follow the shared sample-site structure. */
export const noirPages = [
  {
    id: 'home',
    label: 'Home',
    path: '/designs/condo-apartment/',
    title: 'NOIR Residence | Fictional Condo Website Sample',
    description:
      'NOIR Residence is a fictional condo website sample by Staycation Studio, showing how a city rental can present its stay with quiet precision.',
  },
  {
    id: 'property',
    label: 'The Residence',
    path: '/designs/condo-apartment/residence/',
    title: 'The Residence | NOIR Residence (fictional sample)',
    description: 'The one-bedroom city residence in the NOIR Residence fictional condo website sample by Staycation Studio.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/designs/condo-apartment/gallery/',
    title: 'Gallery | NOIR Residence (fictional sample)',
    description: 'Photo gallery for the NOIR Residence fictional condo website sample by Staycation Studio.',
  },
  {
    id: 'amenities-rates',
    label: 'Amenities & Rates',
    path: '/designs/condo-apartment/amenities-rates/',
    title: 'Amenities & Rates | NOIR Residence (fictional sample)',
    description: 'Amenities, sample rates, house rules and booking terms for the NOIR Residence fictional condo website sample.',
  },
  {
    id: 'location',
    label: 'Location',
    path: '/designs/condo-apartment/location/',
    title: 'Location & Getting There | NOIR Residence (fictional sample)',
    description: 'Area guide and directions for the NOIR Residence fictional condo website sample by Staycation Studio.',
  },
  {
    id: 'inquire',
    label: 'Inquire',
    path: '/designs/condo-apartment/inquire/',
    title: 'Inquire | NOIR Residence (fictional sample)',
    description: 'How guests would inquire on the NOIR Residence fictional condo website sample, and how to request a site like it.',
  },
] as const satisfies readonly SampleSitePage[];

export type NoirPage = (typeof noirPages)[number];

export function getNoirPage(id: SampleSitePageId): NoirPage {
  const page = noirPages.find((item) => item.id === id);
  if (!page) throw new Error(`Unknown NOIR page: ${id}`);
  return page;
}

export interface NoirPhotoAsset {
  id: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  focalPoint: string;
  contentStatus: 'illustrative-stock';
}

export interface NoirFact {
  label: string;
  value: string;
}

export interface NoirFeature {
  number: string;
  title: string;
  description: string;
}

export interface NoirListGroup {
  title: string;
  items: readonly string[];
}

export interface NoirQuestion {
  question: string;
  answer: string;
}

const livingRoomPhoto = {
  id: 'NOIR-PH-001',
  src: livingRoomImage,
  alt: 'Modern open-plan living room with a grey sectional, dark cabinetry, and a glass partition',
  caption: 'Living room',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-living-room-with-sleek-kitchen-and-glass-partition-vKf3kLspUVI',
  focalPoint: '50% 68%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const bedroomPhoto = {
  id: 'NOIR-PH-004',
  src: bedroomImage,
  alt: 'Modern bedroom with a grey upholstered bed, white bedding, and dark wood flooring',
  caption: 'Bedroom',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-bedroom-with-a-large-bed-and-dark-wood-floor-pk7kmIPcJ1E',
  focalPoint: '50% 66%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const bathroomPhoto = {
  id: 'NOIR-PH-007',
  src: bathroomImage,
  alt: 'Modern bathroom with a black marble shower, white marble walls, and a freestanding bath',
  caption: 'Bathroom',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-bathroom-with-marble-and-dark-stone-shower-9p1KnNWleZU',
  focalPoint: '50% 55%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const hallwayPhoto = {
  id: 'NOIR-PH-002',
  src: hallwayImage,
  alt: 'Modern hallway with blue-tinted glass partitions, dark wall panels, and a white marble floor',
  caption: 'Hallway',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-interior-with-glass-walls-and-marble-floor-bJu7kQ7z-xw',
  focalPoint: '50% 64%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const darkKitchenPhoto = {
  id: 'NOIR-PH-003',
  src: darkKitchenImage,
  alt: 'Dark modern kitchen with charcoal cabinetry, black stone counters, and a white marble floor',
  caption: 'Kitchen',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-dark-kitchen-with-marble-floor-and-countertops-bhV15497Nr8',
  focalPoint: '50% 64%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const bathroomVanityPhoto = {
  id: 'NOIR-PH-006',
  src: bathroomVanityImage,
  alt: 'Modern bathroom vanity with a white basin, black counter, marble walls, and folded towels',
  caption: 'Bathroom detail',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-bathroom-with-marble-and-black-vanity-BiEp9l59r2U',
  focalPoint: '50% 64%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const bedroomDetailPhoto = {
  id: 'NOIR-PH-008',
  src: bedroomDetailImage,
  alt: 'Bedroom bedside detail with a dark nightstand, glass pendant, speaker, and grey upholstered bed',
  caption: 'Bedroom detail',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-nightstand-with-glass-and-speaker--NwG8OTw0t4',
  focalPoint: '50% 70%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const makatiPhoto = {
  id: 'NOIR-PH-009',
  src: makatiImage,
  alt: 'City towers lit up at night',
  caption: 'City at night',
  credit: 'Photo by Sean Yoro on Unsplash',
  sourceUrl: 'https://unsplash.com/photos/7PFVpaUb8UY',
  focalPoint: '50% 55%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

const kitchenPhoto = {
  id: 'NOIR-PH-005',
  src: kitchenImage,
  alt: 'Modern kitchen with walnut cabinetry, grey stone counters, and a breakfast bar',
  caption: 'Kitchen',
  credit: 'Photo by Irena Oze on Unsplash',
  sourceUrl:
    'https://unsplash.com/photos/modern-kitchen-with-dark-cabinets-stone-countertops-and-breakfast-bar-Tf5QDU9xxMU',
  focalPoint: '56% 50%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

/**
 * NOIR Residence copy. Content class: approved-fictional (owner approved the fact sheet
 * on 2026-12-12; see docs/CONDO_CONTENT_CHECKLIST.md). Every fact below must stay
 * consistent with that sheet. The property, rates and terms are fictional.
 */
export const noirResidence = {
  name: 'NOIR Residence',
  /** Typographic wordmark: name set in italic serif, descriptor in small sans. */
  wordmark: { name: 'Noir', descriptor: 'Residence' },
  hero: {
    eyebrow: 'One-bedroom city residence',
    headline: 'A quiet residence above the city.',
    description:
      'A 42 sqm one-bedroom on a high floor in Metro Manila\'s central business district, with city views, a work desk and room for up to three guests.',
    primaryAction: { label: 'View the residence', href: '/designs/condo-apartment/residence/' },
    secondaryAction: { label: 'See rates', href: '/designs/condo-apartment/amenities-rates/' },
  },
  overview: {
    eyebrow: 'The stay',
    title: 'Calm, considered, close to everything.',
    copy:
      'Dark wood, stone and soft grey set a calm tone, while the business district is right outside. NOIR suits business trips, city weekends and couples who want a quiet base with everything they need for a short or longer stay.',
    principles: [
      ['Guests', 'Up to 3'],
      ['Beds', '1 queen bed, 1 sofa bed'],
      ['Size', '42 sqm, high floor'],
      ['Check-in', '2:00 PM · check-out 12:00 noon'],
    ] as const,
  },
  homeLinks: {
    eyebrow: 'Explore NOIR',
    title: 'Everything you need to plan your stay.',
  },
  /** Inner page headers. Each photo matches the page topic; none shows the building exterior. */
  pageHeaders: {
    property: {
      eyebrow: 'The Residence',
      title: 'One bedroom, high above the city.',
      intro: 'A 42 sqm residence with a separate bedroom, a living area that sleeps one more, and a city view.',
      photo: livingRoomPhoto,
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Explore the space.',
      intro: 'Living, kitchen, bedroom and bath.',
      photo: bathroomPhoto,
    },
    'amenities-rates': {
      eyebrow: 'Amenities & Rates',
      title: 'What is included, and what it costs.',
      intro: 'In-unit comforts, building facilities, rates, house rules and booking terms in one place.',
      photo: kitchenPhoto,
    },
    location: {
      eyebrow: 'Location & Getting There',
      title: 'In the heart of the business district.',
      intro: 'A residential tower in Metro Manila\'s central business district.',
      photo: makatiPhoto,
    },
    inquire: {
      eyebrow: 'Inquire',
      title: 'Planning a stay?',
      intro: 'Answers to common questions, and what to include when you get in touch.',
      photo: bedroomDetailPhoto,
    },
  },
  residence: {
    facts: [
      { label: 'Size', value: '42 sqm' },
      { label: 'Setting', value: 'High floor with a city view' },
      { label: 'Bedroom', value: '1 queen bed' },
      { label: 'Living area', value: '1 sofa bed' },
      { label: 'Bathroom', value: '1' },
      { label: 'Guests', value: 'Up to 3' },
    ] satisfies readonly NoirFact[],
    features: [
      {
        number: '01',
        title: 'Bedroom',
        description: 'A queen bed in its own room, away from the living area.',
      },
      {
        number: '02',
        title: 'Living and work',
        description: 'A sofa bed for a third guest, a smart TV, and a work desk with Wi-Fi.',
      },
      {
        number: '03',
        title: 'Kitchenette and laundry',
        description: 'A kitchenette for simple meals, and a washer in the unit for longer stays.',
      },
    ] satisfies readonly NoirFeature[],
    next: { label: 'See amenities and rates', href: '/designs/condo-apartment/amenities-rates/' },
  },
  amenities: [
    {
      title: 'In the residence',
      items: ['Wi-Fi with a work desk', 'Smart TV', 'Air-conditioning', 'Kitchenette', 'Washer'],
    },
    {
      title: 'In the building',
      items: ['Swimming pool', 'Gym', '24/7 security', 'Pay parking, subject to availability'],
    },
  ] satisfies readonly NoirListGroup[],
  rates: {
    items: [
      { label: 'Sunday to Thursday', value: '₱3,800 per night' },
      { label: 'Friday, Saturday and holidays', value: '₱4,500 per night' },
      { label: 'Included', value: 'Up to 2 guests and cleaning' },
      { label: 'Extra guest', value: '₱500 per night, up to 3 guests in total' },
      { label: 'Security deposit', value: '₱2,000, refundable' },
    ] satisfies readonly NoirFact[],
    note: 'Sample rates for illustration.',
  },
  houseRules: {
    title: 'House rules',
    items: [
      'No smoking or vaping',
      'No pets',
      'No parties or events',
      'Quiet hours from 10:00 PM to 7:00 AM',
      'Visitors register at the lobby',
    ],
  } satisfies NoirListGroup,
  booking: {
    title: 'Booking and cancellation',
    items: [
      'A 50% payment confirms your booking; the balance is due at check-in.',
      'Pay by GCash or bank transfer.',
      'Check-in from 2:00 PM, check-out by 12:00 noon.',
      'Full refund up to 3 days before arrival. After that, your payment can be moved to a new date once.',
    ],
  } satisfies NoirListGroup,
  location: {
    eyebrow: 'The area',
    title: 'Offices, dining and shopping close at hand.',
    copy:
      'NOIR Residence is in a residential tower in Metro Manila\'s central business district, a practical base for work trips and an easy one for exploring the city on foot or by car. The exact address is shared once your booking is confirmed.',
    arrival: {
      title: 'Getting there',
      items: [
        'By car: pay parking is available in the building, subject to availability.',
        'By taxi or ride-hailing: you will receive the building address and drop-off point with your booking confirmation.',
        'On arrival: register at the lobby. Check-in is from 2:00 PM.',
      ],
    } satisfies NoirListGroup,
  },
  faq: [
    {
      question: 'How many guests can stay?',
      answer: 'Up to three: two in the queen bed and one on the sofa bed. Rates include two guests; a third is ₱500 per night.',
    },
    {
      question: 'Can I check in early or check out late?',
      answer: 'Check-in is from 2:00 PM and check-out is by 12:00 noon. Ask when you inquire and we will let you know what is possible for your dates.',
    },
    {
      question: 'Is there parking?',
      answer: 'Yes. The building has pay parking, subject to availability.',
    },
    {
      question: 'How do I book and pay?',
      answer: 'Send your dates and number of guests. A 50% payment by GCash or bank transfer confirms the booking, and the balance is due at check-in.',
    },
    {
      question: 'Are pets allowed?',
      answer: 'Sorry, no pets. Smoking, vaping and parties are also not allowed.',
    },
  ] satisfies readonly NoirQuestion[],
  inquiry: {
    eyebrow: 'Get in touch',
    title: 'Send your dates and we will take it from there.',
    checklist: ['Your check-in and check-out dates', 'Number of guests', 'Estimated arrival time', 'Any requests'],
    channels: ['Messenger', 'WhatsApp'],
    channelNote: 'On a real property website, these open the owner\'s chat. This sample has no live booking channel.',
  },
  studioCta: {
    title: 'Want a website like this for your property?',
    copy: 'Staycation Studio designs and builds sites like NOIR for condo and apartment owners.',
    action: { label: 'Talk to Staycation Studio', href: '/#contact' },
  },
} as const;

export const noirPhotoCollections = {
  hero: [bedroomPhoto, livingRoomPhoto, kitchenPhoto] satisfies readonly NoirPhotoAsset[],
  gallery: [
    livingRoomPhoto,
    kitchenPhoto,
    darkKitchenPhoto,
    hallwayPhoto,
    bedroomPhoto,
    bedroomDetailPhoto,
    bathroomPhoto,
    bathroomVanityPhoto,
  ] satisfies readonly NoirPhotoAsset[],
  /** Shown outside the gallery grid (page headers) but still credited on the Gallery page. */
  creditedElsewhere: [makatiPhoto] satisfies readonly NoirPhotoAsset[],
} as const;

/** Home page "Explore" grid: one entry per inner page. */
/** Labelled template reviews (see SampleReview): this sample has no real guests. */
export const noirReviews = {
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
        'A longer review fits here too. Two or three sentences work best: what the guest liked about the unit, why the location worked for their trip, and whether they would stay again. It appears word for word, with their permission.',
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

export const noirHomeLinks = [
  { page: getNoirPage('property'), summary: 'Layout, beds and the details of the residence.', photo: bedroomPhoto },
  { page: getNoirPage('gallery'), summary: 'Every room, photographed in natural light.', photo: hallwayPhoto },
  { page: getNoirPage('amenities-rates'), summary: 'Comforts, sample rates and house rules.', photo: darkKitchenPhoto },
  { page: getNoirPage('location'), summary: 'The neighbourhood and how to arrive.', photo: livingRoomPhoto },
] as const;
