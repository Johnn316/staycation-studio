/** The twelve drawn guests. Home stands them in a line; The House puts the same twelve to bed, in the same order. */
export const hair = {
  short: 'M15 18c0-13 18-13 18 0-5-4-13-4-18 0z',
  long: 'M14 30c-3-26 23-26 20 0l-4-2c2-8 0-12-6-12s-8 4-6 12z',
  bun: 'M15 18c0-13 18-13 18 0-5-4-13-4-18 0zM24 8a4 4 0 1 1 .1 0z',
  cap: 'M14 16c0-12 20-12 20 0h7v2H14z',
  curly: 'M14 20c-4-4 0-8 2-8 0-5 7-6 8-3 2-3 8-1 8 3 3 0 5 5 2 8-4-5-16-5-20 0z',
} as const;

export interface WeekendPerson {
  /** Kids are shorter. */
  scale: number;
  hair: keyof typeof hair;
  top: 'plain' | 'navy' | 'butter';
}

export const people: readonly WeekendPerson[] = [
  { scale: 1, hair: 'long', top: 'plain' },
  { scale: 1.06, hair: 'short', top: 'navy' },
  { scale: 0.68, hair: 'curly', top: 'plain' },
  { scale: 0.6, hair: 'cap', top: 'navy' },
  { scale: 0.92, hair: 'bun', top: 'butter' },
  { scale: 0.98, hair: 'cap', top: 'plain' },
  { scale: 1.04, hair: 'curly', top: 'navy' },
  { scale: 0.96, hair: 'long', top: 'butter' },
  { scale: 1.08, hair: 'short', top: 'plain' },
  { scale: 0.94, hair: 'bun', top: 'navy' },
  { scale: 0.72, hair: 'long', top: 'butter' },
  { scale: 1.02, hair: 'curly', top: 'plain' },
];
