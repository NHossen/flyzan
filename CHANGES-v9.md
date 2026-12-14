# v9 changes
- Home carousel: mixed Student Visa / Tourist Visa / Scholarships / Tour Packages / Flights, with category filter. Edit cards in src/config/homeCards.ts.
- Hover panel per category in brand colours (Sky, Orange, Yellow, Navy, Amber) with Details button, title, description, price.
- One-time welcome popup with photo carousel + offer. Edit in src/config/intro.ts (put photos in public/intro/ and set `image`).
- SEO: homepage now has a single H1 (it had none).
- Speed: removed full-screen loader on every load/navigation (now a thin progress bar); hero banners load only current + neighbours; fonts converted to WOFF2 (~800 KB -> ~255 KB); search index fetched on first open instead of embedded in every page; cache headers for banners/images.

# v10 changes
- Error handling: new src/app/error.tsx (try again / home / WhatsApp) and global-error.tsx; 404 page kept.
- Home search panel now sits 60% over the hero and 40% below (OverlapPanel, stays exact on every screen size).
- Mobile only: white top bar (dark navy in dark theme); icons blue on white, brand yellow on dark.
- Fixed tabs cut off on tablets (768px) and Japan guide overflow on 320px phones.
- Speed: removed root loading.tsx (it caused a 0.9 layout shift on the home page), lazy-loaded menu/search/cursor/intro, stopped mass link prefetch from sidebar/footer/sections.
