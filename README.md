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
- [ ] Prune 39 unused `app/components/ui/*` component folders and ~20 unused packages in `package.json`, then regenerate `pnpm-lock.yaml`
- [ ] Centralize brand name (`Yasir's Cafe` — fixing `"Yasirs Cafa"` typos), phone, WhatsApp number, currency, address, and map URL into a single `app/config/site.ts` (resolving `+92` vs `+971`/AED placeholder conflicts)
- [ ] Move `Header`, `Footer`, and `MobileActionBar` into a shared React Router layout route; fix dead `href="#"` links in `locations.tsx` and placeholder Maps links in `order.tsx`; rename `package.json` `"name"` to `"yasirs-cafe"`

### P1 — Real Cart, Menu UX & Map
- [ ] Add a persistent slide-over cart drawer (`localStorage`) so customers can add items and add-ons directly from `/menu` and `/home` into one formatted WhatsApp checkout summary
- [ ] Add live menu search, dietary/spice filters, and interactive add-on selection on `/menu`
- [ ] Replace `"Interactive Map Coming Soon"` on `/locations` with an embedded Leaflet or Google Map

### P2 — Quality & SEO
- [ ] Add ESLint, Vitest/Playwright smoke tests, and GitHub Actions CI (`pnpm typecheck && pnpm build`)
- [ ] Add JSON-LD `Restaurant` structured data and replace duplicated external Unsplash URLs with optimized local assets
