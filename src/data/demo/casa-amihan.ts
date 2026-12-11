export interface PrototypeNavigationItem {
  label: string;
  href: `#${string}`;
}

export interface PrototypeMediaItem {
  assetId: `CA-PH-${string}`;
  label: string;
  description: string;
  variant: 'landscape' | 'portrait' | 'detail';
}

export interface PrototypeStudyItem {
  number: string;
  title: string;
  description: string;
}

export interface CasaAmihanPrototypeContent {
  statusLabel: string;
  disclosure: string;
  name: string;
  direction: string;
  pageTitle: string;
  description: string;
  navigation: readonly PrototypeNavigationItem[];
  hero: {
    eyebrow: string;
    headline: string;
    supportingCopy: string;
    primaryAction: PrototypeNavigationItem;
    secondaryAction: PrototypeNavigationItem;
  };
  introduction: {
    eyebrow: string;
    heading: string;
    body: readonly string[];
  };
  mediaSection: {
    eyebrow: string;
    heading: string;
    description: string;
    items: readonly PrototypeMediaItem[];
  };
  studySection: {
    eyebrow: string;
    heading: string;
    description: string;
    items: readonly PrototypeStudyItem[];
  };
  closing: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryAction: PrototypeNavigationItem;
    secondaryAction: PrototypeNavigationItem;
  };
}

export const casaAmihanPrototype = {
  statusLabel: 'Internal fictional prototype',
  disclosure:
    'Casa Amihan is not a real or bookable property. This page exists only for local visual review.',
  name: 'Casa Amihan',
  direction: 'Coastal Luxury',
  pageTitle: '[Internal Draft] Casa Amihan — Fictional Coastal Luxury Prototype',
  description:
    'A fictional, non-bookable private-villa website concept created by Staycation Studio for local visual review.',
  navigation: [
    { label: 'Concept', href: '#concept' },
    { label: 'Visual study', href: '#visual-study' },
    { label: 'Prototype notes', href: '#prototype-notes' }
  ],
  hero: {
    eyebrow: 'Fictional demonstration · Not a real or bookable property',
    headline: 'Where quiet takes shape.',
    supportingCopy:
      'Casa Amihan is a fictional private-villa concept created by Staycation Studio to demonstrate a refined, mobile-first hospitality website.',
    primaryAction: { label: 'Explore the prototype', href: '#concept' },
    secondaryAction: { label: 'View media placeholders', href: '#visual-study' }
  },
  introduction: {
    eyebrow: 'The concept',
    heading: 'A measured study in calm, clarity, and coastal restraint.',
    body: [
      'This representative page tests how generous spacing, editorial typography, and a disciplined information hierarchy can give hospitality content room to breathe.',
      'No property facts are being presented. Photography, amenities, rates, location, policies, and availability remain deliberately absent until their use is approved.'
    ]
  },
  mediaSection: {
    eyebrow: 'Visual study',
    heading: 'Composition before photography.',
    description:
      'These labeled frames reserve the intended rhythm and crop behavior without inventing or borrowing property imagery.',
    items: [
      {
        assetId: 'CA-PH-002',
        label: 'Primary editorial frame',
        description: 'Licensed architectural image pending',
        variant: 'landscape'
      },
      {
        assetId: 'CA-PH-003',
        label: 'Vertical detail frame',
        description: 'Licensed architectural image pending',
        variant: 'portrait'
      },
      {
        assetId: 'CA-PH-004',
        label: 'Material detail frame',
        description: 'Licensed detail image pending',
        variant: 'detail'
      }
    ]
  },
  studySection: {
    eyebrow: 'Prototype notes',
    heading: 'What this first rendering is designed to prove.',
    description:
      'The page is intentionally narrow in scope. It establishes the visual and technical foundation before any wider template or Studio build begins.',
    items: [
      {
        number: '01',
        title: 'Editorial hierarchy',
        description:
          'System serif display type and readable sans-serif body copy create distinction without a remote font request.'
      },
      {
        number: '02',
        title: 'Responsive rhythm',
        description:
          'The composition moves from a single-column mobile flow to an intentional, asymmetrical desktop grid.'
      },
      {
        number: '03',
        title: 'Honest presentation',
        description:
          'Visible disclosures and labeled placeholders prevent this fictional study from being mistaken for a live accommodation.'
      }
    ]
  },
  closing: {
    eyebrow: 'Local visual review only',
    heading: 'Designed to be reviewed, not reserved.',
    description:
      'This controlled prototype demonstrates a potential design language. It includes no booking, inquiry, availability, price, address, or real-property claim.',
    primaryAction: { label: 'Review prototype notes', href: '#prototype-notes' },
    secondaryAction: { label: 'Return to the top', href: '#top' }
  }
} as const satisfies CasaAmihanPrototypeContent;
