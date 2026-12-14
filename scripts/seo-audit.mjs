#!/usr/bin/env node
/**
 * Flyzan SEO audit. Crawls a running site (default http://localhost:3000) starting from /robots.txt and the
 * sitemap index, then checks every sitemap URL. Exit code 1 when an error is found.
 *
 *   npm run build && npm run start      (in one terminal)
 *   npm run seo:audit                   (in another)   |   node scripts/seo-audit.mjs https://www.flyzan.com
 */
const BASE = (process.argv[2] || process.env.AUDIT_BASE || "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const get = async (path, opts = {}) => {
  try {
    const r = await fetch(path.startsWith("http") ? path : BASE + path, { redirect: "manual", ...opts });
    return { status: r.status, headers: r.headers, text: opts.method === "HEAD" ? "" : await r.text() };
  } catch (e) {
    return { status: 0, headers: new Headers(), text: "", error: String(e) };
  }
};
const pool = async (items, n, fn) => {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
};
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : null; };

// ---- robots.txt
const robots = await get("/robots.txt");
if (robots.status !== 200) err("robots.txt not reachable");
const sitemapLine = robots.text.match(/^Sitemap:\s*(\S+)/im);
if (!sitemapLine) err("robots.txt has no Sitemap line");
if (/^Disallow:\s*\/\s*$/im.test(robots.text)) err("robots.txt blocks the whole site");

// ---- sitemap index + children
const idx = await get("/sitemap.xml");
if (idx.status !== 200) err("sitemap.xml not reachable");
const children = [...idx.text.matchAll(/<sitemap><loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!children.length) err("sitemap index lists no sitemaps");
const urls = [];
for (const c of children) {
  const r = await get(c.replace(/^https?:\/\/[^/]+/, ""));
  if (r.status !== 200) { err(`child sitemap ${c} returned ${r.status}`); continue; }
  const locs = [...r.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  if (locs.length > 50000) err(`${c} exceeds 50,000 URLs`);
  urls.push(...locs);
}
const dupe = urls.filter((u, i) => urls.indexOf(u) !== i);
if (dupe.length) err(`duplicate URLs across sitemaps: ${[...new Set(dupe)].slice(0, 5).join(", ")}`);
console.log(`Sitemaps: ${children.length}, URLs: ${urls.length}`);

const origin = new URL(urls[0] || BASE).origin;
const toLocal = (u) => u.replace(origin, "");

// ---- per-page checks
const titles = new Map();
const descs = new Map();
const internal = new Set();
let pages = 0;
await pool(urls, 10, async (u) => {
  const path = toLocal(u);
  const r = await get(path);
  pages++;
  if (r.status !== 200) return err(`${path}: HTTP ${r.status}`);
  const h = r.text;
  const head = h.slice(0, h.indexOf("</head>") + 7);
  const title = meta(head, /<title>([^<]*)<\/title>/);
  const desc = meta(head, /<meta name="description" content="([^"]*)"/);
  const canon = meta(head, /<link rel="canonical" href="([^"]*)"/);
  const robotsMeta = meta(head, /<meta name="robots" content="([^"]*)"/);
  if (!title) err(`${path}: missing <title>`);
  else { if (title.length > 65) warn(`${path}: title ${title.length} chars`); titles.set(title, [...(titles.get(title) || []), path]); }
  if (!desc) err(`${path}: missing meta description`);
  else { if (desc.length < 70 || desc.length > 165) warn(`${path}: description ${desc.length} chars`); descs.set(desc, [...(descs.get(desc) || []), path]); }
  if (!canon) err(`${path}: missing canonical`);
  else if (canon !== u) err(`${path}: canonical ${canon} does not match sitemap URL`);
  if (robotsMeta && /noindex/i.test(robotsMeta)) err(`${path}: noindex but listed in sitemap`);
  if (!/<meta property="og:title"/.test(head) || !/<meta property="og:image"/.test(head)) warn(`${path}: incomplete Open Graph tags`);
  if (!/<meta name="twitter:card"/.test(head)) warn(`${path}: missing Twitter card`);

  const body = h.slice(h.indexOf("<body"));
  const h1 = (body.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${path}: ${h1} <h1> elements`);
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  for (let i = 1; i < levels.length; i++) if (levels[i] - levels[i - 1] > 1) { warn(`${path}: heading level jumps h${levels[i - 1]} to h${levels[i]}`); break; }
  for (const m of body.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) err(`${path}: <img> without alt`);

  for (const m of body.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      for (const node of Array.isArray(j) ? j : [j]) if (!node["@context"] || !(node["@type"] || node["@graph"])) err(`${path}: JSON-LD node missing @context/@type`);
    } catch { err(`${path}: invalid JSON-LD`); }
  }
  if (!/application\/ld\+json/.test(h)) warn(`${path}: no structured data`);

  for (const m of body.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/g)) {
    const l = decode(m[1]);
    if (!/^\/_next|\.(png|jpe?g|svg|webp|ico|xml|json|pdf|txt|webmanifest)$/i.test(l)) internal.add(l);
  }
});

for (const [t, p] of titles) if (p.length > 1) err(`duplicate title "${t}" on ${p.slice(0, 3).join(", ")}${p.length > 3 ? ` (+${p.length - 3})` : ""}`);
for (const [d, p] of descs) if (p.length > 1) err(`duplicate description on ${p.slice(0, 3).join(", ")}${p.length > 3 ? ` (+${p.length - 3})` : ""}`);

// ---- internal links (everything linked from sitemap pages)
const toCheck = [...internal].filter((l) => !urls.includes(origin + l));
await pool(toCheck, 10, async (l) => {
  const r = await get(l, { method: "HEAD" });
  if (r.status >= 400 || r.status === 0) err(`broken internal link ${l}: ${r.status}`);
  else if (r.status >= 300) warn(`internal link ${l} redirects (${r.status}): link to the final URL`);
});

// ---- 404 behaviour and www redirect sanity
const nf = await get("/this-page-should-not-exist-seo-audit");
if (nf.status !== 404) err(`unknown URL returned ${nf.status}, expected 404`);

console.log(`Pages checked: ${pages}, extra internal links checked: ${toCheck.length}`);
console.log(`Warnings: ${warns.length}`);
warns.slice(0, 40).forEach((w) => console.log("  warn  " + w));
console.log(`Errors: ${errors.length}`);
errors.slice(0, 60).forEach((e) => console.log("  ERROR " + e));
process.exit(errors.length ? 1 : 0);
