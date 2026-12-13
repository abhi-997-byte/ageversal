import { useCallback, useEffect, useState } from 'react';

const RECENT_KEY = 'ageversal_recent_tools';
const FAVOURITES_KEY = 'ageversal_favourite_tools';
const LEGACY_RECENT_KEY = 'ageverse_recent_tools';
const LEGACY_FAVOURITES_KEY = 'ageverse_favourite_tools';
const MAX_RECENT = 6;

function readStringArray(key: string, legacyKey?: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useUserPrefs() {
  const [recentToolIds, setRecentToolIds] = useState<string[]>(() =>
    readStringArray(RECENT_KEY, LEGACY_RECENT_KEY)
  );
  const [favouriteToolIds, setFavouriteToolIds] = useState<string[]>(() =>
    readStringArray(FAVOURITES_KEY, LEGACY_FAVOURITES_KEY)
  );

  const recordToolVisit = useCallback((toolId: string) => {
    setRecentToolIds((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(0, MAX_RECENT);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const toggleFavourite = useCallback((toolId: string) => {
    setFavouriteToolIds((prev) => {
      const exists = prev.includes(toolId);
      const next = exists ? prev.filter((id) => id !== toolId) : [toolId, ...prev];
      try {
        localStorage.setItem(FAVOURITES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const clearAllLocalData = useCallback(() => {
    setRecentToolIds([]);
    setFavouriteToolIds([]);
    try {
      localStorage.removeItem(RECENT_KEY);
      localStorage.removeItem(FAVOURITES_KEY);
      localStorage.removeItem(LEGACY_RECENT_KEY);
      localStorage.removeItem(LEGACY_FAVOURITES_KEY);
      localStorage.removeItem('ageversal_theme');
      localStorage.removeItem('ageverse_theme');
    } catch {}
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === RECENT_KEY) setRecentToolIds(readStringArray(RECENT_KEY));
      if (e.key === FAVOURITES_KEY) setFavouriteToolIds(readStringArray(FAVOURITES_KEY));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return {
    recentToolIds,
    favouriteToolIds,
    recordToolVisit,
    toggleFavourite,
    clearAllLocalData,
  };
}
