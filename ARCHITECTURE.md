# Lumakara Store — Frontend Architecture

Production-oriented layout for long-term maintainability. Nothing here
changes the UI — it organizes the code around it.

## Folder map

```
src/
├── routes/            # TanStack Start file-based routing (pages)
├── components/
│   ├── ui/            # shadcn primitives (Button, Input, Dialog, …)
│   ├── common/        # cross-feature widgets (ErrorBoundary, LoadingScreen, EmptyState)
│   ├── sections/      # marketing sections (hero, categories, reviews, footer, …)
│   └── *.tsx          # feature-scoped components (product-card, checkout-steps, …)
├── config/            # design tokens, route table, navigation config
├── services/          # API adapters (mock today, real endpoints later)
├── stores/            # global state barrel (auth, cart, orders, history)
├── lib/               # utilities, formatters, validation, i18n, icons
├── locales/           # localization key catalogue
├── types/             # cross-feature TypeScript types
├── hooks/             # reusable React hooks
└── styles.css         # Tailwind v4 theme + design tokens
```

## Guiding rules

1. **UI primitives** live in `components/ui/`. Never fork a primitive —
   compose it.
2. **Feature components** own their local state and read data through
   services or stores, never through direct fetch calls.
3. **Services** (`src/services/*`) return typed promises. Today they wrap
   mock data; swapping to a real backend is a single-file change.
4. **Stores** are re-exported from `src/stores/index.ts`. Migrating to
   Zustand/Redux/Signals only touches this barrel.
5. **Tokens** are declared once in `src/styles.css` (@theme) and mirrored
   in `src/config/tokens.ts` for JS consumers (charts, canvas, animation).
6. **Routes** are addressed through `src/config/routes.ts` — no hard-coded
   path literals in features.
7. **Icons** are imported from `src/lib/icons.ts` to keep provider
   swaps trivial.
8. **Validation** is composed from `src/lib/validation.ts` helpers; no
   inline regex duplication.
9. **Localization keys** live in `src/locales/keys.ts`; string catalogues
   remain in `src/lib/i18n.ts`.

## Error & loading strategy

- Route-level: TanStack Router `errorComponent` / `notFoundComponent`
  in `src/routes/__root.tsx`.
- Widget-level: wrap risky subtrees with `<ErrorBoundary>` from
  `src/components/common/`.
- Suspense fallback: `<LoadingScreen />` for full-viewport,
  `<InlineLoader />` for inline, and `Skeleton` primitives for
  content-shape loading.

## Backend integration checklist

When wiring a real backend:

1. Fill `BASE_URL` and auth headers in `src/services/http.ts`.
2. Replace `mock(...)` calls inside each `*.service.ts` with real
   `http(...)` calls; keep the signatures identical.
3. Point stores at services (e.g. call `authService.me()` from
   `auth-store` on hydration).
4. Add server functions under `src/routes/api/` for webhooks /
   server-only logic (see project system prompt).
