/*
 * The chosen group size, shared by the counter on Home and the drawn house on The House.
 * Kept in sessionStorage: this tab only, gone when it closes, never sent anywhere.
 */
const KEY = 'weekend-home:guests';

/** The stored group size, or the fallback when nothing usable is stored or storage is blocked. */
export function readGroup(min: number, max: number, fallback: number): number {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored === null || !/^\d{1,2}$/.test(stored)) return fallback;
    const guests = Number(stored);
    return guests >= min && guests <= max ? guests : fallback;
  } catch {
    return fallback;
  }
}

export function saveGroup(guests: number): void {
  try {
    sessionStorage.setItem(KEY, String(guests));
  } catch {
    // Storage is blocked or full: the counter still works, it just isn't remembered.
  }
}

/** Fills bedrooms in order; returns how many sleep in each. */
export function fillBeds(guests: number, capacities: readonly number[]): number[] {
  let left = guests;
  return capacities.map((sleeps) => {
    const here = Math.min(left, sleeps);
    left -= here;
    return here;
  });
}

/** Re-reads the group when the browser restores the page from its back/forward cache. */
export function onReturn(update: () => void): void {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) update();
  });
}
