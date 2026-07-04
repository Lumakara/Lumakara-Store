import { useSyncExternalStore } from "react";

export type User = {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone?: string;
  country: string;
  language: "en" | "id";
  currency: "IDR" | "USD";
  avatarUrl?: string;
  bannerUrl?: string;
  membership: "Free" | "Plus" | "Pro" | "Business";
  verified: boolean;
  createdAt: string;
  bio?: string;
  twoFactorEnabled: boolean;
  notifications: {
    email: boolean;
    promotions: boolean;
    orderUpdates: boolean;
    newsletter: boolean;
    blogUpdates: boolean;
    securityAlerts: boolean;
  };
  privacy: {
    publicProfile: boolean;
    marketing: boolean;
    personalized: boolean;
    analytics: boolean;
  };
  connections: {
    google: boolean;
    apple: boolean;
  };
};

const STORAGE_KEY = "lumakara-auth";

type State = { user: User | null; hydrated: boolean };

let state: State = { user: null, hydrated: false };
const listeners = new Set<() => void>();

function emit() {
  state = { ...state };
  listeners.forEach((l) => l());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    if (state.user) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function hydrateAuth() {
  if (typeof window === "undefined") return;
  if (state.hydrated) return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) state.user = JSON.parse(raw) as User;
  } catch {
    /* ignore */
  }
  state.hydrated = true;
  emit();
}

export function useAuth() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => ({ user: null, hydrated: false }) as State,
  );
}

function makeDemoUser(partial: Partial<User> & { email: string; fullName: string }): User {
  return {
    id: "u_" + Math.random().toString(36).slice(2, 10),
    username: partial.username ?? partial.email.split("@")[0],
    country: partial.country ?? "ID",
    language: partial.language ?? "en",
    currency: partial.currency ?? "IDR",
    membership: "Free",
    verified: false,
    createdAt: new Date().toISOString(),
    twoFactorEnabled: false,
    notifications: {
      email: true,
      promotions: true,
      orderUpdates: true,
      newsletter: false,
      blogUpdates: false,
      securityAlerts: true,
    },
    privacy: {
      publicProfile: false,
      marketing: true,
      personalized: true,
      analytics: true,
    },
    connections: { google: false, apple: false },
    ...partial,
  };
}

export async function signIn(email: string, _password: string) {
  await new Promise((r) => setTimeout(r, 700));
  state.user = makeDemoUser({
    email,
    fullName: email
      .split("@")[0]
      .replace(/\W+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
  });
  persist();
  emit();
}

export async function signUp(input: {
  fullName: string;
  username: string;
  email: string;
  password: string;
  country: string;
  language: "en" | "id";
}) {
  await new Promise((r) => setTimeout(r, 900));
  state.user = makeDemoUser({
    fullName: input.fullName,
    username: input.username,
    email: input.email,
    country: input.country,
    language: input.language,
  });
  persist();
  emit();
}

export async function signInWithGoogle() {
  await new Promise((r) => setTimeout(r, 600));
  state.user = makeDemoUser({
    email: "you@gmail.com",
    fullName: "Google User",
    username: "googleuser",
  });
  state.user.connections.google = true;
  state.user.verified = true;
  persist();
  emit();
}

export async function requestPasswordReset(_email: string) {
  await new Promise((r) => setTimeout(r, 800));
}

export async function updatePassword(_newPassword: string) {
  await new Promise((r) => setTimeout(r, 800));
}

export function updateProfile(patch: Partial<User>) {
  if (!state.user) return;
  state.user = { ...state.user, ...patch };
  persist();
  emit();
}

export function updateNotifications(patch: Partial<User["notifications"]>) {
  if (!state.user) return;
  state.user = { ...state.user, notifications: { ...state.user.notifications, ...patch } };
  persist();
  emit();
}

export function updatePrivacy(patch: Partial<User["privacy"]>) {
  if (!state.user) return;
  state.user = { ...state.user, privacy: { ...state.user.privacy, ...patch } };
  persist();
  emit();
}

export function updateConnections(patch: Partial<User["connections"]>) {
  if (!state.user) return;
  state.user = { ...state.user, connections: { ...state.user.connections, ...patch } };
  persist();
  emit();
}

export function signOut() {
  state.user = null;
  persist();
  emit();
}

// Password strength: 0..4
export function passwordStrength(pw: string): { score: 0 | 1 | 2 | 3 | 4; label: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (pw.length >= 12) s = Math.min(4, s + 0);
  const label = ["Too weak", "Weak", "Fair", "Strong", "Excellent"][s] ?? "Too weak";
  return { score: s as 0 | 1 | 2 | 3 | 4, label };
}

export function computeProfileCompletion(u: User): {
  pct: number;
  missing: { key: string; label: string; done: boolean }[];
} {
  const checks = [
    { key: "avatar", label: "Add profile photo", done: !!u.avatarUrl },
    { key: "phone", label: "Add phone number", done: !!u.phone },
    { key: "bio", label: "Write a short bio", done: !!u.bio },
    { key: "verified", label: "Verify your email", done: u.verified },
    { key: "2fa", label: "Enable two-factor auth", done: u.twoFactorEnabled },
    { key: "google", label: "Connect Google", done: u.connections.google },
  ];
  const done = checks.filter((c) => c.done).length;
  const pct = Math.round((done / checks.length) * 100);
  return { pct, missing: checks };
}
