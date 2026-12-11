import type { ImageMetadata } from 'astro';
import bathroomVanityImage from '../../assets/demo/noir/noir-bathroom-vanity.jpg';
import bathroomImage from '../../assets/demo/noir/noir-bathroom.jpg';
import bedroomDetailImage from '../../assets/demo/noir/noir-bedroom-detail.jpg';
import bedroomImage from '../../assets/demo/noir/noir-bedroom.jpg';
import hallwayImage from '../../assets/demo/noir/noir-hallway.jpg';
import darkKitchenImage from '../../assets/demo/noir/noir-kitchen-dark.jpg';
import kitchenImage from '../../assets/demo/noir/noir-kitchen-irena-oze-unsplash.jpg';
import livingRoomImage from '../../assets/demo/noir/noir-living-room.jpg';

export type NoirSectionId =
  | 'overview'
  | 'residence'
  | 'gallery'
  | 'amenities'
  | 'rates'
  | 'rules'
  | 'policies'
  | 'location'
  | 'faq'
  | 'inquiry';

export interface NoirNavigationItem {
  label: string;
  href: `#${NoirSectionId}`;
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
  pageTitle: 'NOIR Residence | Fictional Condo Website Sample',
  description:
    'A fictional, non-bookable Condo & Apartment website sample by Staycation Studio, using illustrative stock photography and draft content.',
  status: 'Fictional sample · Not a bookable property',
  navigation: [
    { label: 'Overview', href: '#overview' },
    { label: 'Residence', href: '#residence' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Stay details', href: '#rates' },
    { label: 'Inquire', href: '#inquiry' },
  ] satisfies readonly NoirNavigationItem[],
  hero: {
    eyebrow: 'Condo & Apartment · Sample design',
    headline: 'City stays, presented with quiet precision.',
    description:
      'A restrained hospitality concept for organizing approved property details, considered photography, and direct inquiry information.',
    primaryAction: { label: 'Explore the sample', href: '#overview' },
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
