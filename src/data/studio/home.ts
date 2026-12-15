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
      'John 316 tailors your chosen sample to your property, organizes your photos and details, and builds a fast static website that you review before it goes live.',
    socialProfiles: [
      { platform: 'GitHub', url: null },
      { platform: 'LinkedIn', url: null },
    ] satisfies readonly StudioSocialProfile[],
  },
  designsIntro: {
    label: 'Sample designs',
    headline: 'Choose a clear starting point for your property.',
    body: "Each sample is a complete website for a fictional property. Pick the one closest to yours and I'll tailor it to your brand, photos and details.",
  },
  processIntro: {
    label: 'How it works',
    headline: 'A simple process, with the design work handled personally.',
    body: "You won't be left assembling a site in a page builder. The sample sets the direction, and I build your website around your content.",
  },
  pricing: {
    label: 'Pricing',
    headline: 'A quotation shaped around the website you need.',
    body: 'Every website is quoted to fit your property: the pages, features and content you need, agreed before any work begins.',
    note: 'Share your property type and preferred sample to get started.',
    action: { label: 'Request a Quote', href: '#contact' },
  },
  contact: {
    label: 'Contact',
    headline: "Let's discuss a website for your property.",
    body: 'To get started, have your property type, preferred sample, a few photos and the details guests should know ready.',
    note: 'Messenger and email contact details will be added here soon.',
  },
  footerNote: 'All sample websites feature fictional properties.',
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
        brand: 'Noir Residence',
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
      availability: { status: 'live', href: '/designs/resort-villa/', siteName: 'Tide House' },
      category: 'Resort & Villa',
      title: 'Spacious and experience-led.',
      description:
        'A photo-first concept where full-screen images lead and the details sit on calm cards, for properties guests choose by how they feel.',
      fit: 'Best suited to private resorts, villas, and destination properties.',
      variant: 'open',
      preview: {
        brand: 'Tide House',
        nav: ['The Villas', 'Gallery', 'Inquire'],
        eyebrow: 'Private pool villas',
        headline: 'Slow days by the water.',
        supporting: 'Three private pool villas on a quiet stretch of the Philippine coast.',
        facts: ['3 pool villas', 'From ₱9,000', 'Up to 6 guests'],
        action: 'Explore the villas',
      },
    },
    {
      id: 'staycation-house',
      availability: { status: 'live', href: '/designs/staycation-house/', siteName: 'Weekend Home' },
      category: 'Staycation House',
      title: 'Warm, useful, and easy to explore.',
      description:
        'A welcoming concept for homes that need flexible sections for spaces, guest information, house rules, and direct inquiries.',
      fit: 'Best suited to vacation homes, family stays, and group properties.',
      variant: 'layered',
      preview: {
        brand: 'Weekend Home',
        nav: ['The House', 'Gallery', 'Inquire'],
        eyebrow: 'Whole garden house',
        headline: 'Bring everyone.',
        supporting: 'A whole garden house for up to 12 of your people. From ₱14,000 a night.',
        facts: ['Up to 12 guests', '4 bedrooms', 'From ₱14,000'],
        action: 'See who fits',
      },
    },
  ] satisfies readonly StudioDesignPreview[],
  process: [
    {
      number: '01',
      title: 'Choose a sample design',
      description:
        'Start with the sample closest to your property. It sets the look and structure for your own site.',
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
        'Clear photos of your property that you own or have permission to publish. Once the design and sections are agreed, we will confirm a simple shot list together.',
    },
    {
      question: 'Can the sample design be customized?',
      answer:
        'Yes. Each sample is a starting point: your branding, colors, content and sections are tailored to your property. There is no page builder to learn; I handle the build.',
    },
    {
      question: 'What is a static website?',
      answer:
        'A static website is a set of ready-made pages with no database or login. It loads quickly and is simple to host, which suits property information and links to the inquiry channels you already use.',
    },
    {
      question: 'Can guests inquire through the website?',
      answer:
        'Yes. Your site links straight to the channels you already use, such as Messenger, WhatsApp, phone, email or an external booking page.',
    },
    {
      question: 'Is maintenance included?',
      answer:
        'Maintenance options are set out in your quotation, so you know exactly what ongoing support covers before work begins.',
    },
  ] satisfies readonly StudioFaqItem[],
} as const;
