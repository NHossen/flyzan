# Brand Kit Integration

The official **Flyzan Holidays brand kit ZIP has already been applied**. This guide shows where each asset lives so future updates need **zero component changes**.

## 1. File mapping (ZIP → project)

| ZIP file | Project path | Used by |
|---|---|---|
| `11-Website-Assets/logo-header.svg` | `public/brand-kit/logos/flyzan-logo-light.svg` | `<BrandLogo variant="light">` (light backgrounds) |
| `11-Website-Assets/logo-header-white.svg` | `public/brand-kit/logos/flyzan-logo-dark.svg` | `<BrandLogo variant="dark">` (dark header, sidebar, footer) |
| `02-Logo-Variations/SVG/Flyzan-Symbol-Paper-Plane.svg` | `public/brand-kit/logos/flyzan-logo-mark.svg` | `<BrandLogo variant="mark">` (collapsed sidebar) |
| `logo-header-64h.png` / `-white.png` | `public/brand-kit/logos/flyzan-logo-light.png` / `logo-dark.png` | raster fallbacks |
| `favicon.ico` | `src/app/favicon.ico` + `public/brand-kit/icons/` | browser tab |
| `favicon-512x512.png` | `src/app/icon.png` | Next.js icon convention |
| `apple-touch-icon.png` | `src/app/apple-icon.png` | iOS home screen |
| `og-image-1200x630.jpg` | `public/brand-kit/icons/og-default.jpg` | Open Graph / Twitter default |
| `site.webmanifest` | `public/manifest.webmanifest` | PWA manifest (icon paths rewritten) |
| `01-Brand-Guidelines/*.pdf` | `public/brand-kit/guidelines/` | reference |
| `13-Editable-Source-Files/fonts/Poppins-*.ttf` | `src/app/fonts/` | `next/font/local` in `src/app/layout.tsx` |

## 2. Updating the logo
1. Replace the files in `public/brand-kit/logos/` keeping the same names.
2. If the aspect ratio changes, update `width` / `height` (the SVG `viewBox`) for that logo in `src/config/brand.ts` → `logos`. The component derives sizes from this so the logo is never distorted.
3. To fall back to the typographic wordmark, set `logos.useTextFallback: true`.

## 3. Updating colours
Edit the `@theme` block in `src/app/globals.css` (`--color-primary`, `--color-accent`, `--color-secondary`, `--color-surface-dark`, …). `brandConfig.colors` references those CSS variables, so Tailwind utilities (`bg-primary`, `text-accent`) and JS stay in sync. Also update `paletteHex` in `brand.ts` and `themeColor` follows automatically.

## 4. Updating typography
Fonts are wired in `src/app/layout.tsx` (one `localFont` block exposing `--font-poppins`). `globals.css` maps it into `--font-sans` and `--font-heading` via `@theme inline`. To change family, edit only that block (e.g. switch to `next/font/google`) and keep the variable names.

## 5. Checklist for a new ZIP
- [ ] Logos copied to `public/brand-kit/logos/` (light, dark, mark; SVG + PNG)
- [ ] Favicons copied to `src/app/` (`favicon.ico`, `icon.png`, `apple-icon.png`)
- [ ] OG image replaced at `public/brand-kit/icons/og-default.jpg` (1200×630)
- [ ] `brand.ts` dimensions, `legalName`, `socialLinks` updated
- [ ] Colours in `globals.css` updated
- [ ] Fonts replaced and `layout.tsx` updated
- [ ] `npm run build` passes

## 6. Notes on the supplied kit
- The kit's hero/promo banners have **text baked into the image**, so they are not used as backgrounds (the hero uses original, text-free illustrated scenes in `src/components/hero/HeroScene.tsx`). Replace the scenes with licensed photography when available.
- The kit contains no social-media URLs or addresses; none are invented.

## 7. Theming (light / dark)
- Light is the default; dark is the `.dark` class on `<html>`. The saved choice (`localStorage["flyzan-theme"]`) or the OS preference is applied by an inline script in `layout.tsx` **before first paint**, so there is no flash. The switch is `components/theme/ThemeToggle.tsx` (header and mobile drawer).
- All colours come from tokens in `src/app/globals.css`: `--t-page / --t-alt / --t-card / --t-fg / --t-muted / --t-line / --t-brand / --t-brand-fg / --t-link / --t-header / --t-field`. Tailwind utilities: `bg-page`, `bg-alt`, `bg-card`, `bg-field`, `text-fg`, `text-muted`, `text-link`, `border-line`, `bg-brand text-brand-fg`. Opacity modifiers work (`text-fg/70`, `bg-brand/15`).
- **Never hard-code `text-white`, `bg-white`, `bg-slate-*` on page surfaces.** Use the tokens. White text is only used on the intentionally fixed brand panels (hero scenes, flight promo, consultation CTA) and on the WhatsApp green button.
- Sky Blue (`#1882ff`) is the primary. Buttons use navy text on Sky Blue (`--t-brand-fg`) because white on `#1882ff` fails WCAG AA contrast. Sky Blue text on white would also fail, so text/links on light surfaces use `--t-link` (`#1882ff`); in dark mode it lightens to `#5CC5FF`.
- Menu button styles are shared in `components/header/navStyles.ts` (desktop nav, dropdowns, mobile drawer).
- Header height is the `--header-h` variable (3rem) on `.app-shell`; page content is offset by it automatically.
- The Sky Blue logo (`logo-light.svg`) is used in both themes.
