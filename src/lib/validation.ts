/**
 * Reusable form validation patterns.
 * Small, dependency-free helpers usable directly or with react-hook-form.
 */

export type Validator<T = string> = (value: T) => string | null;

export const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[0-9\s\-()]{7,}$/,
  url: /^https?:\/\/[^\s]+$/i,
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  postalCode: /^[A-Za-z0-9\s-]{3,10}$/,
} as const;

export const required =
  (message = "This field is required"): Validator =>
  (v) =>
    v == null || String(v).trim() === "" ? message : null;

export const minLength =
  (n: number, message?: string): Validator =>
  (v) =>
    String(v ?? "").length < n ? (message ?? `Must be at least ${n} characters`) : null;

export const maxLength =
  (n: number, message?: string): Validator =>
  (v) =>
    String(v ?? "").length > n ? (message ?? `Must be at most ${n} characters`) : null;

export const matches =
  (regex: RegExp, message: string): Validator =>
  (v) =>
    regex.test(String(v ?? "")) ? null : message;

export const email = (message = "Enter a valid email"): Validator =>
  matches(patterns.email, message);

export const strongPassword = (message = "8+ chars with upper, lower, and a number"): Validator =>
  matches(patterns.strongPassword, message);

export const sameAs =
  (other: string, message = "Values do not match"): Validator =>
  (v) =>
    String(v ?? "") === other ? null : message;

/** Compose multiple validators; returns the first error or null. */
export const compose =
  <T = string>(...vs: Validator<T>[]): Validator<T> =>
  (v) => {
    for (const fn of vs) {
      const err = fn(v);
      if (err) return err;
    }
    return null;
  };

/** Validate a plain object against a validator map. */
export function validateObject<T extends Record<string, unknown>>(
  values: T,
  schema: Partial<Record<keyof T, Validator<T[keyof T]>>>,
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};
  for (const key in schema) {
    const fn = schema[key];
    if (!fn) continue;
    const err = fn(values[key] as T[keyof T]);
    if (err) errors[key] = err;
  }
  return errors;
}
