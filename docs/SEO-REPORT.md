# Flyzan Holidays: SEO, content and performance report (v11)

Date: 14 December 2026. Design is unchanged: no CSS, layout, colour, typography or component styling was edited. All checks below were run on a production build.

## 1. Audit summary (what was already good)
- Next.js App Router, Metadata API on every route, canonicals, Open Graph and Twitter tags, hreflang correctly OFF (only Bangla/Arabic would need it, and those locales are not live).
- JSON-LD already avoided invented data (no ratings, reviews, prices, registrations). Breadcrumbs, FAQ, HowTo, Service, Article, Organization, TravelAgency, WebSite were present.
- Thin tourist-visa topic pages were already `noindex` and kept out of the sitemap until their content exists (`publishedTopics`). Kept as is.
- Redirects: bare domain to www, and old `/visa/tourist-visa/<country>` to `/tourist-visa/<country>`. Extended to the six new countries.

## 2. Gaps found and fixed
| Gap | Fix |
|---|---|
| Homepage had no H1 (v9) | One H1 in the hero (fixed earlier, verified) |
| Single flat sitemap | Sitemap index + 6 logical sitemaps (`/sitemap.xml`, `/sitemaps/*.xml`), unique URLs, real `lastmod` |
| `/blog` and new pages in sitemap | Included |
| `search-index.json` crawlable | Disallowed in robots.txt |
| No analytics readiness | Env-driven GA4 / GTM, lazy-loaded, no code shipped until IDs are set |
| No automated SEO checks | `npm run seo:audit` (see section 9) |
| 6 target study countries missing | Added Czech Republic, Bulgaria, Romania, Latvia, Malta, Cyprus |
| No Dubai / Bangladesh market pages | Added `/visa/from-dubai`, `/visa/from-bangladesh` |
| No editorial / E-E-A-T page | Added `/editorial-guidelines` |
| `.env.example` had the old brand and domain | Now `flyzan.com` |

## 3. Branding replacement report
Searched the whole project (source, content, metadata, config, public text files). The only "Flyzay" occurrence was `.env.example` (`https://www.flyzay.com`), now `https://www.flyzan.com`. No "FlyZay" or "FlyZan" variants exist. "Flyzan Holidays" is the existing trading name used site-wide and was kept. Logo files were not changed. Note: image files could contain baked-in text; the banner JPGs show "flyzan.com".

## 4. URL architecture report
No existing URL was changed or removed. Existing patterns kept: `/visa/<country>` (destination guide), `/visa/student-visa/<country>` (student process), `/tourist-visa/<country>` (tourist process), `/study-abroad/<country>`. To avoid cannibalisation, intent is split: destination guide vs student process vs tourist process vs study-abroad overview. New country pages follow the same patterns automatically.

## 5. New pages and content
- 6 countries x (student visa page + tourist visa page + requirements/application-process/refusal topic pages + scholarships block) = new indexable pages, all built from officially sourced data in `src/data/visa/europeC.ts`. Sitemap grew from 250 to 294 URLs.
- `/visa/from-dubai` (UAE residents, including Bangladeshi residents in the UAE) and `/visa/from-bangladesh` (applicants in Bangladesh), each with unique highlights, checklist, steps and 6 FAQs.
- `/editorial-guidelines` (sourcing, updating, corrections, what is never published).
- Travel guides: Canada, Armenia, Turkey. Articles: bank statements for visa applications, proof of funds for student visas.

### Facts policy
Facts came from official pages (Czech MFA, Latvian MFA and PMLP, Identità Malta, Cyprus CRMD, Bulgarian MFA, Romanian Ministries and IGI, EU Immigration Portal). Fees, fund amounts and processing times that change were left out, except the Czech 60-day legal processing time for the study purpose. Every page tells readers to use the current official figure. Nothing guarantees admission, a scholarship or a visa.

## 6. Dubai strategy (UAE)
Primary page `/visa/from-dubai` targets: travel agency Dubai, visa help for UAE residents, Schengen/UK/USA/Canada visa from Dubai, Bangladeshi residents in UAE. Supporting: `/contact/dubai` (office, local intent), `/visa/schengen`, `/visa/united-kingdom`, `/visa/canada`, `/flights/international`, `/tours/international`, `/activities/*`. Content rule: residence decides where and with what documents you apply; passport decides whether you need a visa.
Next steps (needs your data): Google Business Profile for Business Bay, UAE-specific testimonials with consent, Arabic landing page if you want Arabic search.

## 7. Bangladesh strategy
Primary page `/visa/from-bangladesh` targets: travel agency Bangladesh/Dhaka, tourist visa from Bangladesh, student visa, Umrah and tours. Supporting: `/contact/bangladesh`, the 64-page Japan study guide for Bangladeshi students (already strong), `/study-abroad/*`, `/scholarships/*`.
Next steps: Bangla-language pages (hreflang is already prepared in `src/config/i18n.ts`, flip `enabled` only when real translated routes exist), Google Business Profile for the Dhaka office.

## 8. Keyword architecture (one primary intent per page)
| Intent cluster | Primary page | Supporting |
|---|---|---|
| Visa help from UAE | /visa/from-dubai | /visa/schengen, /visa/united-kingdom, /visa/canada |
| Visa help from Bangladesh | /visa/from-bangladesh | /tourist-visa/*, /visa/student-visa/* |
| `<country>` student visa process | /visa/student-visa/`<country>` | /study-abroad/`<country>`, scholarships |
| `<country>` tourist visa requirements | /tourist-visa/`<country>` and /requirements | /visa/`<country>` |
| Bank statement / proof of funds | /blog/bank-statements-for-visa-applications, /blog/proof-of-funds-for-student-visas | country pages |
| Destination planning | /travel-guides/`<destination>` | /tours/international, /flights/international |
| Trust | /about, /editorial-guidelines, /visa-disclaimer | all pages |

## 9. Internal linking report
- Both market pages are linked from /visa (hub), /visa/tourist-visa, /about, /contact/dubai and /contact/bangladesh, and each links back to destination guides, flights, tours and the office page.
- New guides and articles are linked from /blog, the site map page, the search index and the "more guides" block. The footer was deliberately kept to the same 8 links so it looks identical.
- Audit: 294 sitemap pages crawled, 0 broken internal links, 0 orphan pages among sitemap URLs.

## 10. Structured data report
Every page has valid JSON-LD (verified by parsing). Organization, TravelAgency (verified offices only), WebSite, WebPage, BreadcrumbList, Service, FAQPage, HowTo, Article, ItemList. Not added on purpose: reviews, ratings, prices, awards, certifications (none are verified). `Course` and `TouristDestination` were evaluated and skipped because the pages do not describe a specific course or a destination entity Google supports.

## 11. Sitemap and robots report
- `/sitemap.xml` is a sitemap index. Children: core, services, visa-guides, student-visa, tourist-visa, content. Submit only `/sitemap.xml`.
- robots.txt allows the site, disallows `/api/`, `/admin/`, `/login`, `/signup`, `/search-index.json`, and lists the sitemap.
- All sitemap URLs return 200, are canonical to themselves and are not `noindex`.

## 12. Performance report
Changes (design untouched): fonts converted to WOFF2 (~800 KB to ~255 KB); hero loads only current and neighbouring banners; removed the root `loading.tsx` Suspense fallback that caused a 0.91 layout shift; menu, search, plane cursor and welcome popup are loaded on demand; viewport prefetch of ~25 routes removed from nav, footer and cards; search index fetched on first search; cache headers for images; analytics scripts `lazyOnload`.

Lighthouse (mobile settings, CPU 4x slowdown, local production server, median of 3 runs):
| Page | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| Home | 77 | 1.7 s | ~1.0 s | 0 |
| Tourist visa page | 81 | 0.9 s | ~0.8 s | 0 |
| Student visa (Malta) | 74-94 (varies run to run) | 0.9 s | 0.3-1.5 s | 0 |
Accessibility 92-93, Best practices 100, SEO 100 on every audited page.
Honest note: the 90+ target is NOT reached on this sandbox for the home page; LCP and CLS meet the targets. Scores in this environment swing by 10+ points between runs. Measure on production with PageSpeed Insights and Search Console Core Web Vitals (field data) before judging INP. The main remaining cost is hydrating the interactive home page; the next step would be splitting the search form into a lazily loaded component.

## 13. Automated checks (`npm run seo:audit`)
Run against a running build: `npm run build && npm run start`, then `node scripts/seo-audit.mjs http://localhost:3000` (or your live URL). It checks robots.txt, sitemap index and children, HTTP 200 for every sitemap URL, title and description presence and length, duplicate titles/descriptions, canonical equals own URL, `noindex` accidentally in sitemap, single H1, heading jumps, images without alt, JSON-LD parsing, Open Graph and Twitter tags, broken internal links, and 404 behaviour. Latest result: 294 pages, 0 errors, 0 warnings.

## 14. Remaining issues (need your input or time)
1. **Refund policy**: not created, because it must reflect your real terms. Send the text and it can be added as a policy page.
2. **Author bylines / reviewers**: content is published as Flyzan Holidays. Add real named editors only if they exist.
3. **Visa data review**: the new country pages were checked against official pages on 14 Dec 2026. Visa rules change; review them on a schedule (suggest quarterly).
4. **Tour package prices**: none published (not verified). The home carousel prices are indicative placeholders you asked for; review before launch.
5. **Welcome popup offer** is sample text.
6. **Analytics and verification IDs** are empty by design.
7. **Cookie consent**: if you target EU/UK visitors, add a consent banner before enabling analytics.
8. **Thin tourist-visa topic pages** stay `noindex` until real country-specific content is written for each topic.
9. **Study-abroad pages** exist for only 8 countries; the student-visa pages cover all 26. Consider study-abroad pages for Italy, Hungary and Malaysia first.
10. No backlinks, Google Business Profile or reviews work is possible from code.

## 15. Google Search Console and analytics setup
1. Deploy with `NEXT_PUBLIC_SITE_URL=https://www.flyzan.com`.
2. Search Console: add a Domain property (DNS TXT) or a URL-prefix property and copy the HTML-tag `content` value into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, click Verify.
3. Submit `https://www.flyzan.com/sitemap.xml` under Sitemaps. Check that the 6 child sitemaps are read.
4. Bing Webmaster Tools: import from Search Console, or set `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
5. GA4: create a property, set `NEXT_PUBLIC_GA_ID=G-...`. Or use GTM (`NEXT_PUBLIC_GTM_ID`) and configure GA4 inside it (do not set both).
6. Conversions: the site already sends `whatsapp_click`, `phone_click`, `email_click` and `generate_lead` (form submit). Mark `generate_lead` and `whatsapp_click` as key events in GA4.
7. Monitor: Pages report (indexing), Performance (queries by country: UAE and Bangladesh), Core Web Vitals.

## 16. Future content recommendations
- Study-abroad overview pages for Italy, Hungary and Malaysia, each with real tuition ranges only when sourced.
- Country pages for Georgia, Armenia and Turkey tourist visas (official e-visa portals).
- Umrah process guide with official Saudi sources.
- Bangla versions of the Bangladesh market page and the top 5 student visa pages.
- Update `publishedTopics` as you write real content for visa fees, photo requirements and visa extension per country.
