import { useSyncExternalStore } from "react";

type Lang = "en" | "id";

const KEY = "lumakara-lang";

function load(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === "id" || raw === "en") return raw;
  } catch {
    /* noop */
  }
  return "en";
}

let current: Lang = load();
const listeners = new Set<() => void>();

function emit() {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(KEY, current);
      document.documentElement.lang = current;
    } catch {
      /* noop */
    }
  }
  listeners.forEach((l) => l());
}

export function setLang(next: Lang) {
  if (current === next) return;
  current = next;
  emit();
}

export function toggleLang() {
  setLang(current === "en" ? "id" : "en");
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => current,
    () => "en" as Lang,
  );
}

/**
 * Centralized translation dictionary. Add keys as pages grow.
 * Missing keys gracefully fall back to English, then to the raw key.
 */
const dict: Record<string, { en: string; id: string }> = {
  "common.home": { en: "Home", id: "Beranda" },
  "common.products": { en: "Products", id: "Produk" },
  "common.services": { en: "Services", id: "Layanan" },
  "common.blog": { en: "Blog", id: "Blog" },
  "common.cart": { en: "Cart", id: "Keranjang" },
  "common.wishlist": { en: "Wishlist", id: "Favorit" },
  "common.search": { en: "Search", id: "Cari" },
  "common.signIn": { en: "Sign in", id: "Masuk" },
  "common.signOut": { en: "Sign out", id: "Keluar" },
  "common.dashboard": { en: "Dashboard", id: "Dasbor" },
  "common.loading": { en: "Loading…", id: "Memuat…" },
  "common.retry": { en: "Try again", id: "Coba lagi" },
  "common.back": { en: "Back", id: "Kembali" },
  "common.empty": { en: "Nothing here yet", id: "Belum ada apa-apa" },
  "install.title": { en: "Install Lumakara", id: "Pasang Lumakara" },
  "install.body": {
    en: "Add to your home screen for a faster, app-like experience.",
    id: "Tambahkan ke layar utama untuk pengalaman lebih cepat.",
  },
  "install.cta": { en: "Install", id: "Pasang" },
  "install.dismiss": { en: "Not now", id: "Nanti saja" },
  "offline.title": { en: "You're offline", id: "Kamu sedang offline" },
  "offline.body": {
    en: "Check your connection and we'll pick up where you left off.",
    id: "Periksa koneksi kamu, dan kami akan lanjutkan.",
  },
};

export function t(key: string): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[current] ?? entry.en ?? key;
}

export function formatCurrency(v: number): string {
  try {
    return new Intl.NumberFormat(current === "id" ? "id-ID" : "en-US", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(v);
  } catch {
    return `Rp ${v}`;
  }
}

export function formatDate(d: Date | string | number): string {
  const date = d instanceof Date ? d : new Date(d);
  try {
    return new Intl.DateTimeFormat(current === "id" ? "id-ID" : "en-US", {
      dateStyle: "medium",
    }).format(date);
  } catch {
    return date.toDateString();
  }
}
