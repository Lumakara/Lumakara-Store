# Services Layer (Placeholder)

This folder holds thin API adapters. Each service exports typed functions
that today return mock data from `src/lib/*-data.ts` or `src/lib/*-store.ts`,
and tomorrow will call real endpoints (REST / server functions / Supabase).

Rules:

- Services never touch React state or the DOM.
- Services return typed promises; consumers handle loading/error.
- Keep signatures stable so swapping mock ↔ real API is a one-file change.
