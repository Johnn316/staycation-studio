import type { ImageMetadata } from 'astro';
import exteriorImage from '../../assets/demo/weekend-home/weekend-exterior.webp';
import livingRoomImage from '../../assets/demo/weekend-home/weekend-living-room.webp';
import kitchenImage from '../../assets/demo/weekend-home/weekend-kitchen.webp';
import bedroomImage from '../../assets/demo/weekend-home/weekend-bedroom.webp';
import bedroomViewImage from '../../assets/demo/weekend-home/weekend-bedroom-view.webp';
import gardenShowerImage from '../../assets/demo/weekend-home/weekend-garden-shower.webp';
import timberDoorsImage from '../../assets/demo/weekend-home/weekend-timber-doors.webp';
import bougainvilleaImage from '../../assets/demo/weekend-home/weekend-bougainvillea.webp';
import poolImage from '../../assets/demo/weekend-home/weekend-pool.webp';
import type { SampleReviewSet, SampleSitePage, SampleSitePageId } from './sample-site';

/**
 * Weekend Home: fictional whole-house staycation sample (Staycation House card).
 * Content class: portfolio-fictional. The owner approved the fact sheet on 2026-12-15
 * (docs/WEEKEND_HOME_CONTENT_CHECKLIST.md); every fact below must match it.
 * Owner photo rules: the site reads as a house, not a pool villa, so the pool is only ever a
 * supporting scene; the photographed property is never named or located anywhere.
 * To swap in a new photo set, replace the records in `weekendPhotos` and the slugs in
 * `weekendPhotoSlots`; no component holds a photo directly.
 */
export interface WeekendPhotoAsset {
  id: string;
  /** URL-safe key used to assign the photo to slots. */
  slug: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  credit: string;
  focalPoint: string;
  contentStatus: 'illustrative-stock';
}

const interim = { credit: 'Photo by Alexander Davies on Unsplash', contentStatus: 'illustrative-stock' } as const;

/** Gallery order: the house first, the pool last. */
export const weekendPhotos = [
  {
    ...interim,
    id: 'WEEKEND-PH-001',
    slug: 'exterior',
    src: exteriorImage,
    alt: 'White house with timber double doors, wide front steps and orange bougainvillea',
    caption: 'The front steps',
    focalPoint: '60% 62%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-002',
    slug: 'living-room',
    src: livingRoomImage,
    alt: 'Open-air living room with a long corner sofa, striped cushions and a timber dining table behind',
    caption: 'The living room',
    focalPoint: '50% 76%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-003',
    slug: 'kitchen',
    src: kitchenImage,
    alt: 'Kitchen counter with a gas hob and coffee maker under timber shelves of jars, glasses and plates',
    caption: 'The kitchen',
    focalPoint: '60% 70%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-004',
    slug: 'bedroom',
    src: bedroomImage,
    alt: 'Four-poster bed with white curtains under a high timber roof, with woven mirrors on the wall',
    caption: 'The main bedroom',
    focalPoint: '55% 80%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-005',
    slug: 'bedroom-view',
    src: bedroomViewImage,
    alt: 'View from a curtained bed towards a wall-mounted TV, a low cabinet and two tall potted plants',
    caption: 'The view from the bed',
    focalPoint: '50% 55%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-007',
    slug: 'timber-doors',
    src: timberDoorsImage,
    alt: 'Timber and glass double doors with a tassel on the handle, seen past green leaves',
    caption: 'The front doors',
    focalPoint: '50% 50%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-006',
    slug: 'garden-shower',
    src: gardenShowerImage,
    alt: 'Outdoor shower on a pale wall between tall green plants',
    caption: 'The garden shower',
    focalPoint: '50% 50%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-008',
    slug: 'bougainvillea',
    src: bougainvilleaImage,
    alt: 'Orange bougainvillea hanging over pale stone steps',
    caption: 'Bougainvillea by the steps',
    focalPoint: '40% 40%',
  },
  {
    ...interim,
    id: 'WEEKEND-PH-009',
    slug: 'pool',
    src: poolImage,
    alt: 'Narrow garden pool with blue loungers and stepping stones across the lawn',
    caption: 'The garden pool',
    focalPoint: '40% 60%',
  },
] as const satisfies readonly WeekendPhotoAsset[];

export type WeekendPhotoSlug = (typeof weekendPhotos)[number]['slug'];

export function getWeekendPhoto(slug: WeekendPhotoSlug): WeekendPhotoAsset {
  const photo = weekendPhotos.find((item) => item.slug === slug);
  if (!photo) throw new Error(`Unknown Weekend Home photo: ${slug}`);
  return photo;
}

/* ---------------------------------------------------------------- pages */

export const weekendPages = [
  {
    id: 'home',
    label: 'Home',
    path: '/designs/staycation-house/',
    title: 'Weekend Home | Fictional Staycation House Website Sample',
    description:
      'Weekend Home is a fictional staycation house website sample by Staycation Studio: a whole garden house for up to 12 guests, one group at a time.',
  },
  {
    id: 'property',
    label: 'The House',
    path: '/designs/staycation-house/the-house/',
    title: 'The House | Weekend Home (fictional sample)',
    description:
      'Look around the rooms, bedrooms and garden of Weekend Home, a fictional staycation house website sample by Staycation Studio.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/designs/staycation-house/gallery/',
    title: 'Gallery | Weekend Home (fictional sample)',
    description: 'Photographs of the house and garden in the Weekend Home fictional staycation house website sample by Staycation Studio.',
  },
  {
    id: 'amenities-rates',
    label: 'Amenities & Rates',
    path: '/designs/staycation-house/amenities-rates/',
    title: 'Amenities & Rates | Weekend Home (fictional sample)',
    description:
      'Sample rates by group size, amenities, house rules, pets and booking terms for Weekend Home, a fictional staycation house website sample by Staycation Studio.',
  },
  {
    id: 'location',
    label: 'Location',
    path: '/designs/staycation-house/location/',
    title: 'Location | Weekend Home (fictional sample)',
    description: 'Where Weekend Home is and how to arrive, in this fictional staycation house website sample by Staycation Studio.',
  },
  {
    id: 'inquire',
    label: 'Inquire',
    path: '/designs/staycation-house/inquire/',
    title: 'Inquire | Weekend Home (fictional sample)',
    description: 'Questions and inquiry details for Weekend Home, a fictional staycation house website sample by Staycation Studio.',
  },
] as const satisfies readonly SampleSitePage[];

export type WeekendPage = (typeof weekendPages)[number];

export function getWeekendPage(id: SampleSitePageId): WeekendPage {
  const page = weekendPages.find((item) => item.id === id);
  if (!page) throw new Error(`Unknown Weekend Home page: ${id}`);
  return page;
}

const path = (id: SampleSitePageId) => getWeekendPage(id).path;

/* ---------------------------------------------------------------- photo slots */

export type WeekendGroupId = 'small' | 'barkada' | 'full';
export type WeekendRoomId = 'main' | 'family' | 'bunk' | 'living' | 'dining' | 'kitchen' | 'garden' | 'shower' | 'pool' | 'grill';

/**
 * Where each photo appears. Rules: the pool is never a hero or page header; a photo appears at most
 * twice on a page; close-ups (bougainvillea) only go in small slots.
 */
export const weekendPhotoSlots = {
  hero: 'exterior',
  highlights: { small: 'bedroom', barkada: 'kitchen', full: 'living-room' },
  garden: { main: 'garden-shower', inset: 'pool' },
  /** Rooms without a photograph show their drawing instead; never stand in a photo of another room. */
  rooms: { main: 'bedroom', living: 'living-room', kitchen: 'kitchen', shower: 'garden-shower', pool: 'pool' },
  pageHeaders: {
    property: 'living-room',
    gallery: 'bedroom',
    'amenities-rates': 'kitchen',
    location: 'exterior',
    inquire: 'timber-doors',
  },
  arrival: 'bougainvillea',
} as const satisfies {
  hero: WeekendPhotoSlug;
  highlights: Record<WeekendGroupId, WeekendPhotoSlug>;
  garden: Record<'main' | 'inset', WeekendPhotoSlug>;
  rooms: Partial<Record<WeekendRoomId, WeekendPhotoSlug>>;
  pageHeaders: Record<Exclude<SampleSitePageId, 'home'>, WeekendPhotoSlug>;
  arrival: WeekendPhotoSlug;
};

/* ---------------------------------------------------------------- reviews */

/** Labelled template reviews (see SampleReview): this sample has no real guests. */
export const weekendReviews = {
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
        'A longer review fits here too. Two or three sentences work best: who they brought, which room everyone ended up in, and why they would book again. It appears word for word, with their permission.',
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

export interface WeekendGroup {
  id: WeekendGroupId;
  label: string;
  range: string;
  /** Largest group at this rate. */
  max: number;
  /** Guest count set when the card is chosen. */
  typical: number;
  rates: { weekday: string; weekend: string };
  note: string;
  highlight: { title: string; text: string };
}

/** The whole house is always yours; the rate follows the size of the group. */
export const weekendGroups = [
  {
    id: 'small',
    label: 'Small family',
    range: '2 to 6 guests',
    max: 6,
    typical: 4,
    rates: { weekday: '₱14,000', weekend: '₱17,000' },
    note: 'Quiet rooms to spare.',
    highlight: { title: 'The main bedroom', text: 'A four-poster under the timber roof. Parents usually call this one early.' },
  },
  {
    id: 'barkada',
    label: 'Barkada',
    range: '7 to 9 guests',
    max: 9,
    typical: 8,
    rates: { weekday: '₱16,500', weekend: '₱19,500' },
    note: 'Bunks for the late talkers.',
    highlight: { title: 'The kitchen', text: 'A gas hob, a rice cooker and a coffee maker, so nobody goes out for breakfast.' },
  },
  {
    id: 'full',
    label: 'Full house',
    range: '10 to 12 guests',
    max: 12,
    typical: 12,
    rates: { weekday: '₱19,000', weekend: '₱22,500' },
    note: 'Every bed taken.',
    highlight: { title: 'The living room', text: 'One long corner sofa, open to the garden, with the dining table right behind.' },
  },
] as const satisfies readonly WeekendGroup[];

/** Listed in the order the house fills up. */
export const weekendBedrooms = [
  { name: 'Main bedroom', beds: '1 queen bed', sleeps: 2, place: 'in the main bedroom' },
  { name: 'Family room', beds: '2 double beds', sleeps: 4, place: 'in the family room' },
  { name: 'Bunk room', beds: '2 bunk beds', sleeps: 4, place: 'in the bunks' },
  { name: 'Garden room', beds: '1 queen bed', sleeps: 2, place: 'in the garden room' },
] as const;

export interface WeekendRoom {
  id: WeekendRoomId;
  /** Label inside the drawn house. */
  tab: string;
  title: string;
  text: string;
  has: readonly string[];
  /** Describes the drawing shown when the room has no photograph. */
  drawingAlt: string;
}

/** Reading order of the drawn house: top floor, ground floor, garden. */
export const weekendRooms = [
  {
    id: 'main',
    tab: 'Main bedroom',
    title: 'The main bedroom',
    text: 'A four-poster with white curtains, tucked under the high timber roof.',
    has: ['Queen bed, sleeps 2', 'Air-conditioning', 'TV'],
    drawingAlt: 'Drawing of a four-poster bed with curtains',
  },
  {
    id: 'family',
    tab: 'Family room',
    title: 'The family room',
    text: 'Two double beds side by side, so the kids can stay close.',
    has: ['2 double beds, sleeps 4', 'Air-conditioning'],
    drawingAlt: 'Drawing of two double beds side by side',
  },
  {
    id: 'bunk',
    tab: 'Bunk room',
    title: 'The bunk room',
    text: 'Four bunks for the late talkers. Top ones go to whoever calls them first.',
    has: ['2 bunk beds, sleeps 4', 'Air-conditioning'],
    drawingAlt: 'Drawing of two bunk beds with ladders',
  },
  {
    id: 'living',
    tab: 'Living',
    title: 'The living room',
    text: 'Open on one side to the garden, with fans overhead. This is where everyone ends up.',
    has: ['Long corner sofa', 'Ceiling fans', 'Wi-Fi'],
    drawingAlt: 'Drawing of a long sofa under a ceiling fan',
  },
  {
    id: 'dining',
    tab: 'Dining',
    title: 'The dining table',
    text: 'Right behind the sofa, so dinner and the conversation carry on together.',
    has: ['Dining table', 'Plates and glasses in the kitchen'],
    drawingAlt: 'Drawing of a dining table with two chairs',
  },
  {
    id: 'kitchen',
    tab: 'Kitchen',
    title: 'The kitchen',
    text: 'Set up for people who actually cook. Bring your own food and take over.',
    has: ['Gas hob, fridge and rice cooker', 'Coffee maker and blender', 'Cookware, plates and glasses'],
    drawingAlt: 'Drawing of a kitchen with a fridge, a hob and shelves',
  },
  {
    id: 'garden',
    tab: 'Garden room',
    title: 'The garden room',
    text: 'A queen bed for two. The last room to fill up, so small groups get a spare.',
    has: ['Queen bed, sleeps 2', 'Air-conditioning'],
    drawingAlt: 'Drawing of a double bed beside glass doors',
  },
  {
    id: 'shower',
    tab: 'Shower',
    title: 'The garden shower',
    text: 'Open air, walled in by plants. Good after the garden, better after the kids.',
    has: ['Outdoors, in the garden', 'On top of the three bathrooms inside'],
    drawingAlt: 'Drawing of an outdoor shower between plants',
  },
  {
    id: 'pool',
    tab: 'Pool',
    title: 'The garden pool',
    text: 'A small one along the lawn, for cooling off between meals.',
    has: ['Loungers beside it', 'No lifeguard, so please watch the children'],
    drawingAlt: 'Drawing of a small pool with two loungers',
  },
  {
    id: 'grill',
    tab: 'Grill',
    title: 'The charcoal grill',
    text: 'Light it early. People start wandering over once they smell it.',
    has: ['Charcoal grill, out in the garden', 'Cookware and plates in the kitchen'],
    drawingAlt: 'Drawing of a charcoal grill with smoke rising',
  },
] as const satisfies readonly WeekendRoom[];

export const weekendHome = {
  name: 'Weekend Home',
  ratesNote: 'Sample rates for illustration.',
  addressNote: 'The exact address is sent with your booking confirmation.',

  hero: {
    headline: 'Bring everyone.',
    lead: 'A whole garden house for up to 12 of your people. From ₱14,000 a night.',
    primaryAction: { label: 'See who fits', href: '#guests' },
    secondaryAction: { label: 'Tour the house', href: path('property') },
  },
  guests: {
    heading: 'Who’s coming?',
    min: 2,
    max: 12,
    start: 6,
    weekdayLabel: 'Sunday to Thursday',
    weekendLabel: 'Friday, Saturday and holidays',
    note: 'Whole house, per night. Under-3s stay free and don’t count. Dogs are welcome, up to two, at ₱500 per pet per night.',
    bedsHeading: 'Where everyone sleeps',
  },
  highlights: { heading: 'Where you’ll all end up' },
  garden: {
    heading: 'The garden’s yours too',
    body: 'Light the charcoal grill, rinse off in the garden shower and let the kids have the lawn. There’s a small pool for when it gets too warm.',
  },
  homeLinks: {
    heading: 'Plan the weekend',
    innerHeading: 'Keep looking around',
    items: [
      { id: 'property', summary: 'Every room, and who sleeps where.' },
      { id: 'gallery', summary: 'The house and garden in photos.' },
      { id: 'amenities-rates', summary: 'What’s included, what it costs and the house rules.' },
      { id: 'location', summary: 'The neighbourhood, and how to arrive.' },
      { id: 'inquire', summary: 'Common questions, and what to send us.' },
    ],
  },
  studioCta: {
    heading: 'Want a site like this for your house?',
    body: 'Weekend Home is a fictional sample. Staycation Studio designs and builds sites like it for Philippine staycation homes.',
    action: { label: 'Talk to Staycation Studio', href: '/#contact' },
  },

  pageHeaders: {
    property: { title: 'Come on in.', intro: 'Four bedrooms, three bathrooms and a garden, all for one group at a time.' },
    gallery: { title: 'Have a look around.', intro: 'The house first, then the garden.' },
    'amenities-rates': { title: 'What you get, what it costs.', intro: 'Sample rates by group size, amenities, house rules and booking terms.' },
    location: { title: 'Somewhere green.', intro: 'Away from the main road, with parking for three cars.' },
    inquire: { title: 'Round everyone up.', intro: 'Answers to common questions, and what to include in your message.' },
  },

  housePage: {
    rooms: { heading: 'Pick a room, the light’s on', lead: 'Tap any room in the house, or step out to the garden.', duskLabel: 'Lights off', dayLabel: 'Lights on' },
    bedrooms: { heading: 'Four bedrooms, twelve sleepers', lead: 'All four are air-conditioned. Linen and towels are ready when you arrive.' },
  },

  rates: {
    heading: 'Rates by group size',
    lead: 'The whole house, per night. Wi-Fi, parking, linen and towels are included; meals are not.',
    columns: ['Your group', 'Sunday to Thursday', 'Friday, Saturday and holidays'],
    extras: [
      { label: 'Minimum stay', value: '1 night from Sunday to Thursday; 2 nights on weekends and holidays' },
      { label: 'Children', value: 'Under 3 stay free and don’t count towards your group. Everyone else counts, up to 12' },
      { label: 'Dogs', value: 'Up to 2 small-to-medium dogs, ₱500 per pet per night' },
      { label: 'Early check-in or late check-out', value: 'On request: ₱1,000 per hour' },
    ],
  },
  amenitiesHeading: 'What’s in the house',
  amenities: [
    {
      title: 'Inside',
      items: ['Air-conditioned bedrooms', 'Open-air living room with fans', 'Dining table', 'Wi-Fi', 'TV in the main bedroom', 'Gas hob, fridge and rice cooker', 'Coffee maker and blender', 'Cookware, plates and glasses'],
    },
    {
      title: 'In the garden',
      items: ['Lawn', 'Garden shower', 'Small pool with loungers', 'Charcoal grill', 'Parking for 3 cars'],
    },
  ],
  houseRules: {
    title: 'House rules',
    items: [
      'Quiet hours from 10:00 PM to 7:00 AM',
      'Music and karaoke move indoors after 8:00 PM and stop by 10:00 PM',
      'Up to 4 day visitors, named in advance, from 9:00 AM to 8:00 PM; no overnight stays',
      'No parties or events beyond your registered group',
      'No smoking or vaping indoors',
      'Children must be supervised at the pool at all times; there is no lifeguard',
      'Wash the dishes and bag the rubbish before you check out',
    ],
  },
  pets: {
    title: 'Bringing the dog',
    items: [
      'Up to 2 small-to-medium dogs, declared when you book',
      '₱500 per pet per night',
      'Pets stay off the beds and sofas',
      'Please clean up after them in the garden',
      'Never leave a pet alone in the house',
    ],
  },
  booking: {
    title: 'Booking and cancellation',
    items: [
      'A 50% down payment confirms your booking; the balance is due at check-in.',
      'Pay by GCash, bank transfer or cash.',
      'A ₱5,000 refundable security deposit is paid at check-in.',
      'Check-in from 2:00 PM, check-out by 12:00 noon.',
      'Full refund up to 14 days before arrival; 50% from 13 to 7 days before.',
      'Under 7 days or no-show: non-refundable, but your payment can be moved to a new date once, within 3 months.',
      'If a storm warning signal is raised for the area on your dates, you can move your booking for free.',
    ],
  },

  location: {
    heading: 'The neighbourhood',
    body: 'Weekend Home is in a quiet, green neighbourhood in the Philippines, away from the main road. The house and garden are yours for the whole stay.',
    arrival: {
      title: 'Getting here',
      items: [
        { title: 'Get the address', text: 'It comes with your booking confirmation.' },
        { title: 'Make your way over', text: 'There is free parking for three cars. Coming by public transport? Ask us for directions.' },
        { title: 'Meet the caretaker', text: 'They will meet you at the gate from 2:00 PM and show you around.' },
      ],
    },
  },

  faqHeading: 'Before you ask',
  faq: [
    { question: 'Do we get the whole house?', answer: 'Yes. The house and garden are yours, one group at a time.' },
    { question: 'How many can stay?', answer: 'Up to 12. Children under 3 stay free and don’t count.' },
    { question: 'Can we bring our dog?', answer: 'Yes, up to two, declared when booking. Small-to-medium dogs stay for ₱500 per pet per night.' },
    { question: 'Can friends visit for the day?', answer: 'Yes, up to 4, named in advance, from 9:00 AM until 8:00 PM.' },
    { question: 'Can we play music or karaoke?', answer: 'Yes. Keep it indoors after 8:00 PM and off by 10:00 PM.' },
    { question: 'Can we cook?', answer: 'Yes. The kitchen and charcoal grill are yours. Bring your own food and charcoal.' },
    { question: 'Is there a pool?', answer: 'Yes, a small one in the garden. There is no lifeguard, so please watch children at all times.' },
    { question: 'How do we book and pay?', answer: 'Send your dates and group size. A 50% down payment by GCash or bank transfer confirms the booking; the balance is due at check-in, plus a ₱5,000 refundable security deposit.' },
    { question: 'What if a storm hits?', answer: 'If a storm warning signal is raised for the area on your dates, you can move your booking for free.' },
  ],
  inquiry: {
    heading: 'Tell us who’s coming',
    checklistTitle: 'Put this in your message',
    checklist: ['Your check-in and check-out dates', 'How many guests, and the ages of any children', 'Any dogs, and their size', 'Names of day visitors', 'Estimated arrival time'],
    channelsLabel: 'Example channels',
    channels: ['Messenger', 'WhatsApp'],
    channelNote: 'On a real staycation website, these open the owner’s chat. This sample has no live booking channel.',
  },
} as const;
