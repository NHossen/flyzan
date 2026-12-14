# Flyzan Holidays: flyzan.com

Next.js (App Router) · React · TypeScript strict · Tailwind CSS v4 · react-hook-form + zod · MongoDB/Mongoose (optional).

## Run it
```bash
npm install
cp .env.example .env.local   # optional: MONGODB_URI enables saving inquiries
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint && npm run build && npm start
```

## Where things live
| Need to change | File |
|---|---|
| Logo, colours, contact, social links | `src/config/brand.ts` (+ `@theme` in `src/app/globals.css`) |
| Menus, sidebar, footer links | `src/config/navigation.ts` |
| Homepage sections order / toggles / slides | `src/config/homepage.ts` |
| Offices, accreditations, payment slots | `src/config/offices.ts` (`status: "pending_verification"` → `"verified"`) |
| Languages / hreflang | `src/config/i18n.ts` |
| Page copy for services & hubs | `src/data/services/catalog.ts` |
| Countries, blog, guides | `src/data/countries/*`, `src/data/content/*` |

## Honest-data rules
No prices, ratings, reviews, addresses, licence numbers or processing times are published. Office, accreditation and payment slots render clearly-marked placeholders until verified. Inquiries are saved only when `MONGODB_URI` is set; otherwise the API validates, logs, and tells the user it was not stored.

## Notes
- Poppins (the brand typeface) is bundled via `next/font/local`, so builds work offline.
- Policy pages are sensible drafts: have a lawyer review them before launch.
- Currency / language selectors are UI state only (BN/AR are marked "Ready" but disabled until translated).
