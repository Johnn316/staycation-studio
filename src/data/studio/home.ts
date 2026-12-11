export interface StudioNavigationItem {
  label: string;
  href: `#${string}`;
}

/** A sample site is either live (linked) or coming soon (never linked). */
export type StudioDesignAvailability =
  | { status: 'live'; href: `/designs/${string}/`; siteName: string }
  | { status: 'coming-soon' };

export interface StudioDesignPreview {
  id: 'condo-apartment' | 'resort-villa' | 'staycation-house';
  availability: StudioDesignAvailability;
  category: string;
  title: string;
  description: string;
  fit: string;
  variant: 'structured' | 'open' | 'layered';
  preview: {
    brand: string;
    nav: readonly [string, string, string];
    eyebrow: string;
    headline: string;
    supporting: string;
    facts: readonly [string, string, string];
    action: string;
  };
}

export interface StudioProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface StudioFaqItem {
  question: string;
  answer: string;
}

export interface StudioSocialProfile {
  platform: 'GitHub' | 'LinkedIn';
  url: string | null;
}

export const studioHome = {
  name: 'Staycation Studio',
  pageTitle: 'Staycation Studio | Websites for Philippine Staycation Businesses',
  description:
    'Customized, fully static websites designed and built for Philippine condo rentals, private resorts, and staycation homes.',
  navigation: [
    { label: 'Designs', href: '#designs' },
    { label: 'How It Works', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Websites for staycation businesses',
    headline: 'Your property deserves its own website.',
    description:
      'I design and build modern, mobile-friendly websites for condo rentals, private resorts, and staycation homes.',
    supporting:
      "Choose a sample design, share your property details, and I'll take care of the rest.",
    primaryAction: { label: 'Explore Designs', href: '#designs' },
    secondaryAction: { label: 'How It Works', href: '#process' },
    signature: 'Personally designed & developed by John 316.',
  },
  developer: {
    name: 'John 316',
    eyebrow: 'Meet the developer',
    headline: 'Direct collaboration, from design through build.',
    description:
      'John 316 personally customizes the selected design, organizes approved property content, and develops each static website for review. The sample gives the project a clear direction; it does not generate a finished website automatically.',
    socialProfiles: [
      { platform: 'GitHub', url: null },
      { platform: 'LinkedIn', url: null },
    ] satisfies readonly StudioSocialProfile[],
  },
  designs: [
    {
      id: 'condo-apartment',
      availability: { status: 'live', href: '/designs/condo-apartment/', siteName: 'NOIR Residence' },
      category: 'Condo & Apartment',
      title: 'Clear, structured, city-ready.',
      description:
        'A focused concept for compact rentals that need essential details, building information, and inquiry options organized quickly.',
      fit: 'Best suited to condo units, serviced apartments, and urban rentals.',
      variant: 'structured',
      preview: {
        brand: 'NOIR Residence',
        nav: ['The Residence', 'Gallery', 'Inquire'],
        eyebrow: 'One-bedroom city residence',
        headline: 'A quiet residence above the city.',
        supporting: 'A 42 sqm one-bedroom on a high floor, with city views and a work desk.',
        facts: ['Up to 3 guests', '42 sqm', 'City view'],
        action: 'View the residence',
      },
    },
    {
      id: 'resort-villa',
      availability: { status: 'coming-soon' },
      category: 'Resort & Villa',
      title: 'Spacious and experience-led.',
      description:
        'An open concept that gives future licensed photography, accommodation details, amenities, and policies room to breathe.',
      fit: 'Best suited to private resorts, villas, and destination properties.',
      variant: 'open',
      preview: {
        brand: 'Tide House',
        nav: ['The villa', 'Gallery', 'Inquire'],
        eyebrow: 'Resort & villa concept',
        headline: 'A private place to slow down.',
        supporting: 'An image-led introduction with generous space for approved property details.',
        facts: ['The property', 'Experiences', 'Stay details'],
        action: 'Plan an inquiry',
      },
    },
    {
      id: 'staycation-house',
      availability: { status: 'coming-soon' },
      category: 'Staycation House',
      title: 'Warm, useful, and easy to explore.',
      description:
        'A welcoming concept for homes that need flexible sections for spaces, guest information, house rules, and direct inquiries.',
      fit: 'Best suited to vacation homes, family stays, and group properties.',
      variant: 'layered',
      preview: {
        brand: 'Weekend Home',
        nav: ['Our home', 'Spaces', 'Inquire'],
        eyebrow: 'Staycation house concept',
        headline: 'Room for the whole weekend.',
        supporting: 'A friendly guide to shared spaces, house information, and direct inquiries.',
        facts: ['Spaces', 'House guide', 'Inquiries'],
        action: 'Ask about your stay',
      },
    },
  ] satisfies readonly StudioDesignPreview[],
  process: [
    {
      number: '01',
      title: 'Choose a sample design',
      description:
        'Start with the concept that feels closest to your property. It sets a direction; it is not a finished client website.',
    },
    {
      number: '02',
      title: 'Tell me about your business',
      description:
        'Share your business name, approved photos, property details, preferred sections, and the inquiry channels you use.',
    },
    {
      number: '03',
      title: 'I design and build your website',
      description:
        'I personally adapt the design, organize your approved content, build the static site, and prepare it for your review.',
    },
  ] satisfies readonly StudioProcessStep[],
  faqs: [
    {
      question: 'What photos will I need?',
      answer:
        'You will need clear property photos that you own or have permission to publish. The exact shot list and crop needs can be confirmed after the site direction and sections are agreed.',
    },
    {
      question: 'Can the sample design be customized?',
      answer:
        'Yes. A sample is a professional starting point. Branding, approved colors, content, and supported sections are adapted to the agreed project scope; this is not a drag-and-drop website builder.',
    },
    {
      question: 'What is a static website?',
      answer:
        'A static website is built as ready-to-serve pages without a database or account system. It is well suited to clear property information and links to the inquiry channels your business already uses.',
    },
    {
      question: 'Can guests inquire through the website?',
      answer:
        'The site can link to owner-approved channels such as Messenger, WhatsApp, telephone, email, or an external booking page. It does not create a booking or availability system unless separately scoped and approved.',
    },
    {
      question: 'Is maintenance included?',
      answer:
        'Maintenance terms have not been finalized. Any update plan, limits, ownership, and ongoing support will be stated clearly in the approved quotation before work begins.',
    },
  ] satisfies readonly StudioFaqItem[],
} as const;
