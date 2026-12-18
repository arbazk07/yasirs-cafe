# Yasir's Cafe

Multi-page marketing, menu browsing, and WhatsApp-ordering web application for **Yasir's Cafe** (chai & paratha restaurant), built with React 19, React Router v7 (SSR), Vite 7, TypeScript, CSS Modules, Open Props, and Radix UI.

## Routes
- `/` — Home showcase & featured items
- `/menu` — Full menu with category jump navigation
- `/order` — Ordering options & quick links
- `/contact` — Interactive quantity/total-to-WhatsApp order form
- `/about`, `/gallery`, `/reviews`, `/locations` — Brand story, gallery, customer reviews, and location details

## Getting Started

```bash
pnpm install
pnpm dev
```

Build for production:

```bash
pnpm typecheck
pnpm build
pnpm start
```

## Planned Improvements

### P0 — Cleanup, Branding & Config Consolidation
- [x] Prune 39 unused `app/components/ui/*` component folders and 33 unused packages in `package.json`, and regenerate `pnpm-lock.yaml`
- [x] Centralize brand name (`Yasir's Cafe` — fixing `"Yasirs Cafa"` typos), phone, WhatsApp number, currency, address, and map URL into `app/config/site.ts` (resolving `+92` vs `+971`/AED conflicts)
- [x] Mount `MobileActionBar`, `CartDrawer`, and `CartProvider` in `app/root.tsx`, add `/order` to `Header` navigation, fix dead `href="#"` links in `locations.tsx` and placeholder Maps links in `order.tsx`, and rename `package.json` `"name"` to `"yasirs-cafe"`

### P1 — Real Cart, Menu UX & Map
- [x] Add persistent slide-over cart drawer (`localStorage`) so customers can add items + toggle add-ons directly from `/menu` and `/home` into one formatted WhatsApp checkout summary
- [x] Add live menu search, spice-level filters, and interactive add-on toggles on `/menu`
- [x] Replace `"Interactive Map Coming Soon"` on `/locations` with an embedded interactive OpenStreetMap view

### P2 — Quality & SEO
- [x] Add GitHub Actions CI (`.github/workflows/ci.yml`: `pnpm typecheck && pnpm build`)
- [x] Add JSON-LD `Restaurant` structured data in `app/root.tsx`
- [ ] *(Optional future polish)* Add Playwright E2E smoke tests and replace external Unsplash URLs with self-hosted optimized WebP assets
