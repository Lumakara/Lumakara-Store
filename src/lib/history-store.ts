import { useSyncExternalStore } from "react";

const KEY = "lumakara-recently-viewed";
const MAX = 8;

let ids: string[] = load();
const listeners = new Set<() => void>();

function load(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string").slice(0, MAX) : [];
  } catch {
    return [];
  }
}

function save() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

function emit() {
  ids = [...ids];
  save();
  listeners.forEach((l) => l());
}

export function useRecentlyViewed() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => ids,
    () => [] as string[],
  );
}

export function pushRecentlyViewed(id: string) {
  ids = [id, ...ids.filter((x) => x !== id)].slice(0, MAX);
  emit();
}

// ------- Recent searches ---------

const SKEY = "lumakara-recent-searches";
const SMAX = 6;

let searches: string[] = loadSearches();
const searchListeners = new Set<() => void>();

function loadSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SKEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string").slice(0, SMAX) : [];
  } catch {
    return [];
  }
}

function emitSearches() {
  searches = [...searches];
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SKEY, JSON.stringify(searches));
    } catch {
      /* ignore */
    }
  }
  searchListeners.forEach((l) => l());
}

export function useRecentSearches() {
  return useSyncExternalStore(
    (l) => {
      searchListeners.add(l);
      return () => {
        searchListeners.delete(l);
      };
    },
    () => searches,
    () => [] as string[],
  );
}

export function pushRecentSearch(q: string) {
  const v = q.trim();
  if (!v) return;
  searches = [v, ...searches.filter((s) => s.toLowerCase() !== v.toLowerCase())].slice(0, SMAX);
  emitSearches();
}

export function clearRecentSearches() {
  searches = [];
  emitSearches();
}
