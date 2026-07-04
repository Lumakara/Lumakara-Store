# Backend Integration Points

This document lists every place the frontend expects to talk to a
backend. Today those calls resolve to mock data in `src/lib/mock-data.ts`
via `src/services/*`. To go live, replace the mocks inside each service
with real HTTP calls — component code should not need to change.

## Service surfaces

| Domain             | Service module                      | Mock source                      |
| ------------------ | ----------------------------------- | -------------------------------- |
| Auth               | `services/auth.service.ts`          | `mockUsers`                      |
| Products           | `services/products.service.ts`      | `mockProducts`, `mockCategories` |
| Orders             | `services/orders.service.ts`        | `mockOrders`                     |
| Notifications      | `services/notifications.service.ts` | `mockNotifications`              |
| Services (catalog) | _(add `services.service.ts`)_       | `mockServices`                   |
| Licenses           | _(add `licenses.service.ts`)_       | `mockLicenses`                   |
| Downloads          | _(add `downloads.service.ts`)_      | `mockDownloads`                  |
| Reviews            | _(add `reviews.service.ts`)_        | `mockReviews`                    |
| Blog               | _(add `blog.service.ts`)_           | `mockArticles`                   |
| Vouchers           | _(add `vouchers.service.ts`)_       | `mockVouchers`                   |
| Rewards            | _(add `rewards.service.ts`)_        | `mockRewardBalance`              |
| Dashboard stats    | _(add `dashboard.service.ts`)_      | `mockDashboardStats`             |
| Support tickets    | _(add `tickets.service.ts`)_        | `mockTickets`                    |

## Expected endpoints

Suggested REST surface — server functions (`createServerFn`) or Cloud
routes (`src/routes/api/*`) can implement any of these.

### Auth

- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET  /api/auth/me`
- `POST /api/auth/oauth/google/callback`
- `POST /api/auth/oauth/apple/callback`

### Catalog & search

- `GET  /api/products` — filters: `category`, `q`, `sort`, `page`
- `GET  /api/products/:id`
- `GET  /api/categories`
- `GET  /api/services`
- `GET  /api/search?q=` — cross-domain search API
- `GET  /api/recommendations?userId=`

### Commerce

- `POST /api/cart` (server-persisted cart, optional)
- `POST /api/checkout/session` → returns payment intent / redirect URL
- `POST /api/orders`
- `GET  /api/orders/:id`
- `POST /api/invoices/:id/pdf` — returns signed URL

### Payments (webhook placeholders)

- `POST /api/public/webhooks/stripe`
- `POST /api/public/webhooks/paddle`
- `POST /api/public/webhooks/xendit`

All webhook routes MUST verify signatures before processing (see
`public-api-endpoints` knowledge).

### Downloads & uploads

- `POST /api/uploads/sign` — returns signed URL for direct-to-S3 upload
- `GET  /api/downloads/:id` — returns short-lived signed URL

### User area

- `GET  /api/me/licenses`
- `GET  /api/me/downloads`
- `GET  /api/me/wishlist`
- `POST /api/me/wishlist/:productId`
- `DELETE /api/me/wishlist/:productId`
- `GET  /api/me/vouchers`
- `POST /api/me/vouchers/redeem`
- `GET  /api/me/rewards`
- `GET  /api/me/notifications`
- `POST /api/me/notifications/:id/read`
- `GET  /api/me/tickets`
- `POST /api/me/tickets`
- `POST /api/me/tickets/:id/messages`
- `PATCH /api/me/profile` — profile synchronization

### Analytics

- `POST /api/analytics/event` — batched client event ingest
- Recommended providers: PostHog, Plausible, or a Cloud pipeline.

## Route access matrix

`src/config/route-guards.ts` declares `public`, `guest-only`, and
`authenticated` for every route. Wire this into a `_authenticated`
layout `beforeLoad` gate when auth ships.

## Async UI contract

Every async surface renders four states in order of appearance:

1. **Loading** — `Skeleton` primitives, or `<InlineLoader />` / `<LoadingScreen />`
2. **Success** — the feature UI
3. **Empty** — `<EmptyState />`
4. **Error** — `<ErrorState onRetry={…} />`

Use `useAsync` + `renderAsync` from `src/lib/async-state.ts` for a
consistent transition between them.

## SEO, i18n, theming, PWA

- SEO: each route sets `head()` with title, description, `og:*`, and
  canonical (leaf only). See `head-meta`.
- i18n: `src/lib/i18n.ts` (en / id) + `src/locales/keys.ts` catalogue.
- Theming: `ThemeProvider` in `__root.tsx` (light / dark / system).
- PWA: `public/manifest.webmanifest`, `OfflineBanner`, `InstallPrompt`
  in `__root.tsx`.
