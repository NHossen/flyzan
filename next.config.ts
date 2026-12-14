import type { NextConfig } from "next";

const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.flyzan.com").replace(/\/$/, "");
const host = new URL(site).hostname;
const apex = host.replace(/^www\./, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async redirects() {
    const toNew = "japan malaysia south-korea united-kingdom france italy hungary canada netherlands united-states australia germany ireland finland sweden denmark new-zealand poland lithuania serbia czech-republic bulgaria romania latvia malta cyprus"
      .split(" ")
      // The new guides replace the older tourist visa pages for these countries.
      .map((c) => ({ source: `/visa/tourist-visa/${c}`, destination: `/tourist-visa/${c}`, permanent: true }));
    // One canonical host: the bare domain 301s to the configured site URL (www by default).
    const canonicalHost = host !== apex
      ? [{ source: "/:path*", has: [{ type: "host" as const, value: apex }], destination: `${site}/:path*`, permanent: true }]
      : [];
    return [...canonicalHost, ...toNew];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      { source: "/(banners|cards|intro)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
      { source: "/brand-kit/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2592000 },
};

export default nextConfig;
