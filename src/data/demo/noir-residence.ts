import type { ImageMetadata } from 'astro';
import bathroomVanityImage from '../../assets/demo/noir/noir-bathroom-vanity.jpg';
import bathroomImage from '../../assets/demo/noir/noir-bathroom.jpg';
import bedroomDetailImage from '../../assets/demo/noir/noir-bedroom-detail.jpg';
import bedroomImage from '../../assets/demo/noir/noir-bedroom.jpg';
import hallwayImage from '../../assets/demo/noir/noir-hallway.jpg';
import darkKitchenImage from '../../assets/demo/noir/noir-kitchen-dark.jpg';
import kitchenImage from '../../assets/demo/noir/noir-kitchen-irena-oze-unsplash.jpg';
import livingRoomImage from '../../assets/demo/noir/noir-living-room.jpg';
import type { SampleSitePage, SampleSitePageId } from './sample-site';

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

export interface NoirDraftField {
  label: string;
  value: string;
}

const livingRoomPhoto = {
  id: 'NOIR-PH-001',
  src: livingRoomImage,
  alt: 'Modern open-plan living room with a grey sectional, dark cabinetry, and a glass partition',
  caption: 'Illustrative living-room photography · not a verified NOIR property.',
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
  caption: 'Illustrative bedroom photography · not a verified NOIR property.',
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
  caption: 'Illustrative bathroom photography · not a verified NOIR property.',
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
  caption: 'Illustrative hallway photography · not a verified NOIR property.',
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
  caption: 'Illustrative kitchen photography · not a verified NOIR property.',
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
  caption: 'Illustrative bathroom-detail photography · not a verified NOIR property.',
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
  caption: 'Illustrative bedroom-detail photography · not a verified NOIR property.',
  credit: 'Photo by Marina Nazina on Unsplash · interior design by Alisa Katunina',
  sourceUrl:
    'https://unsplash.com/photos/modern-nightstand-with-glass-and-speaker--NwG8OTw0t4',
  focalPoint: '50% 70%',
  contentStatus: 'illustrative-stock',
} satisfies NoirPhotoAsset;

export const noirResidence = {
  name: 'NOIR Residence',
  hero: {
    eyebrow: 'Condo & Apartment · Sample design',
    headline: 'City stays, presented with quiet precision.',
    description:
      'A restrained hospitality concept for organizing approved property details, considered photography, and direct inquiry information.',
    primaryAction: { label: 'Explore the sample', href: '/designs/condo-apartment/residence/' },
    secondaryAction: { label: 'Plan a site like this', href: '/#contact' },
  },
  overview: {
    eyebrow: 'The concept',
    title: 'A calm framework for an urban property.',
    copy:
      'NOIR Residence demonstrates how a condo or apartment website can feel refined without hiding the practical information guests need. Every property detail remains a draft until supplied and approved by a real owner.',
    principles: [
      ['Purpose', 'A focused, guest-facing accommodation website'],
      ['Presentation', 'Quiet luxury with clear information hierarchy'],
      ['Publishing status', 'Fictional portfolio sample for review'],
    ] as const,
  },
  homeLinks: {
    eyebrow: 'Explore NOIR',
    title: 'Everything a guest needs, one page at a time.',
  },
  pageHeaders: {
    property: {
      eyebrow: 'The Residence',
      title: 'One bedroom, high above the city.',
      intro: 'The layout, beds and the details that make the residence easy to settle into.',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Explore the space.',
      intro: 'Living, kitchen, bedroom and bath, photographed in natural light.',
    },
    'amenities-rates': {
      eyebrow: 'Amenities & Rates',
      title: 'What is included, and what it costs.',
      intro: 'In-unit comforts, building facilities, sample rates, house rules and booking terms in one place.',
    },
    location: {
      eyebrow: 'Location & Getting There',
      title: 'In the middle of the business district.',
      intro: 'The neighbourhood, what is nearby, and how to arrive.',
    },
    inquire: {
      eyebrow: 'Inquire',
      title: 'Planning a stay?',
      intro: 'Answers to common questions, and how guests would get in touch on a real property website.',
    },
  },
  accommodation: [
    {
      number: '01',
      title: 'Sleeping arrangements',
      description: 'Capacity, bed configuration, and room details await approved property information.',
    },
    {
      number: '02',
      title: 'Kitchen and dining',
      description: 'Appliances, cookware, and dining provisions are intentionally not claimed in this sample.',
    },
    {
      number: '03',
      title: 'Access and arrival',
      description: 'Check-in, building access, parking, and accessibility details remain owner-supplied fields.',
    },
  ] as const,
  photography: {
    kitchen: {
      id: 'NOIR-PH-005',
      src: kitchenImage,
      alt: 'Modern kitchen with walnut cabinetry, grey stone counters, and a breakfast bar',
      caption: 'Illustrative stock photography · spaces shown are not presented as one verified property.',
      credit: 'Photo by Irena Oze on Unsplash',
      sourceUrl:
        'https://unsplash.com/photos/modern-kitchen-with-dark-cabinets-stone-countertops-and-breakfast-bar-Tf5QDU9xxMU',
      focalPoint: '56% 50%',
      contentStatus: 'illustrative-stock',
    } satisfies NoirPhotoAsset,
  },
  draftRates: [
    { label: 'Nightly rate', value: 'Not published in this fictional sample' },
    { label: 'Deposits and fees', value: 'Awaiting owner-approved terms' },
    { label: 'Availability', value: 'No calendar or live booking is provided' },
  ] satisfies readonly NoirDraftField[],
  faq: [
    {
      question: 'Is NOIR Residence a real accommodation?',
      answer:
        'No. It is a fictional website concept created to demonstrate a possible design direction for condo and apartment owners.',
    },
    {
      question: 'Can this sample be booked?',
      answer:
        'No. There is no operator, availability calendar, rate, address, or reservation system connected to this sample.',
    },
    {
      question: 'What would change for a real property?',
      answer:
        'The business name, approved photography, factual accommodation details, amenities, rates, policies, location, and owner-approved inquiry channels would be customized before publication.',
    },
  ] as const,
} as const;

export const noirPhotoCollections = {
  hero: [bedroomPhoto, livingRoomPhoto, noirResidence.photography.kitchen] satisfies readonly NoirPhotoAsset[],
  gallery: [
    livingRoomPhoto,
    noirResidence.photography.kitchen,
    darkKitchenPhoto,
    hallwayPhoto,
    bedroomPhoto,
    bedroomDetailPhoto,
    bathroomPhoto,
    bathroomVanityPhoto,
  ] satisfies readonly NoirPhotoAsset[],
} as const;

/** Home page "Explore" grid: one entry per inner page. */
export const noirHomeLinks = [
  { page: getNoirPage('property'), summary: 'Layout, beds and the details of the residence.', photo: bedroomPhoto },
  { page: getNoirPage('gallery'), summary: 'Every room, photographed in natural light.', photo: hallwayPhoto },
  { page: getNoirPage('amenities-rates'), summary: 'Comforts, sample rates and house rules.', photo: darkKitchenPhoto },
  { page: getNoirPage('location'), summary: 'The neighbourhood and how to arrive.', photo: livingRoomPhoto },
] as const;
