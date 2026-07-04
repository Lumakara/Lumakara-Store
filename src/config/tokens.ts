/**
 * Centralized design tokens.
 * Source of truth for non-CSS consumers (JS animations, charts, canvas, etc.).
 * Visual tokens live in `src/styles.css` (@theme) — keep values in sync.
 */

export const colors = {
  brand: {
    50: "hsl(160 40% 96%)",
    100: "hsl(160 35% 90%)",
    300: "hsl(160 30% 70%)",
    500: "hsl(160 40% 40%)",
    800: "hsl(163 82% 8%)",
    900: "hsl(163 90% 5%)",
  },
  semantic: {
    success: "hsl(142 71% 45%)",
    warning: "hsl(38 92% 50%)",
    danger: "hsl(0 84% 60%)",
    info: "hsl(217 91% 60%)",
  },
} as const;

export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
  "3xl": "4rem",
} as const;

export const radius = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  full: "9999px",
} as const;

export const shadow = {
  sm: "0 1px 2px rgb(0 0 0 / 0.05)",
  md: "0 4px 12px rgb(0 0 0 / 0.08)",
  lg: "0 12px 32px rgb(0 0 0 / 0.12)",
  xl: "0 24px 64px rgb(0 0 0 / 0.16)",
} as const;

export const typography = {
  fontFamily: {
    sans: "Inter, ui-sans-serif, system-ui, sans-serif",
  },
  size: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
  },
  weight: { regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
} as const;

export const motion = {
  duration: { fast: 150, base: 250, slow: 400, slower: 700 },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
    inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  },
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const zIndex = {
  base: 0,
  dropdown: 20,
  sticky: 30,
  banner: 35,
  overlay: 40,
  modal: 50,
  popover: 55,
  toast: 60,
  tooltip: 70,
} as const;

export const tokens = { colors, spacing, radius, shadow, typography, motion, breakpoints, zIndex };
export type Tokens = typeof tokens;
