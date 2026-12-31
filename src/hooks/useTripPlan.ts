import { useCallback, useEffect, useState } from 'react';

export interface TripStop {
  slug: string;
  note: string;
}

const STORAGE_KEY = 'jharkhand_explorer_trip_v1';
const SYNC_EVENT = 'jharkhand-trip-updated';

function readStops(): TripStop[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TripStop =>
        Boolean(item) && typeof item.slug === 'string' && typeof item.note === 'string',
    );
  } catch {
    return [];
  }
}

function writeStops(stops: TripStop[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stops));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Instant, zero-login trip itinerary stored in localStorage.
 */
export function useTripPlan() {
  const [stops, setStops] = useState<TripStop[]>(() => readStops());

  useEffect(() => {
    const sync = () => setStops(readStops());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const hasStop = useCallback(
    (slug: string) => stops.some((s) => s.slug === slug),
    [stops],
  );

  const toggleStop = useCallback((slug: string) => {
    const current = readStops();
    const exists = current.some((s) => s.slug === slug);
    const next = exists
      ? current.filter((s) => s.slug !== slug)
      : [...current, { slug, note: '' }];
    writeStops(next);
    setStops(next);
    return !exists;
  }, []);

  const removeStop = useCallback((slug: string) => {
    const next = readStops().filter((s) => s.slug !== slug);
    writeStops(next);
    setStops(next);
  }, []);

  const moveStop = useCallback((index: number, direction: -1 | 1) => {
    const current = readStops();
    const target = index + direction;
    if (target < 0 || target >= current.length) return;
    const next = [...current];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    writeStops(next);
    setStops(next);
  }, []);

  const updateNote = useCallback((slug: string, note: string) => {
    const next = readStops().map((s) => (s.slug === slug ? { ...s, note } : s));
    writeStops(next);
    setStops(next);
  }, []);

  const replaceStops = useCallback((nextStops: TripStop[]) => {
    writeStops(nextStops);
    setStops(nextStops);
  }, []);

  const clearStops = useCallback(() => {
    writeStops([]);
    setStops([]);
  }, []);

  return {
    stops,
    count: stops.length,
    hasStop,
    toggleStop,
    removeStop,
    moveStop,
    updateNote,
    replaceStops,
    clearStops,
  };
}
