import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/analytics/Analytics";
import { AppShell } from "@/components/layout/AppShell";
import { Footer } from "@/components/footer/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { defaultLocale } from "@/config/i18n";
import { isSectionEnabled } from "@/config/homepage";
import { fullNav, sidebarNav } from "@/config/navigation";
import { organizationSchema, travelAgencySchema, websiteSchema } from "@/lib/seo/schema";
import { rootMetadata } from "@/lib/seo/metadata";
import { THEME_KEY } from "@/config/theme";
import "./globals.css";

/** Runs before first paint: applies the saved theme (or the OS preference) so there is no light/dark flash. */
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;if(d){r.classList.add("dark");}r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

/**
 * Poppins is the official Flyzan brand typeface (shipped in the brand kit), so it is
 * loaded locally with next/font. To swap fonts, change this one block (or use next/font/google)
 * and keep the `--font-poppins` variable name, or update @theme inline in globals.css.
 */
const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Poppins-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1424" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale.htmlLang} dir={defaultLocale.dir} className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <AppShell
          drawerNav={fullNav}
          sidebarNav={sidebarNav}
          footer={isSectionEnabled("footer") ? <Footer /> : null}
        >
          {children}
        </AppShell>
        <Analytics />
        <JsonLd data={[organizationSchema(), travelAgencySchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
