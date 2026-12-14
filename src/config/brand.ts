/**
 * SINGLE SOURCE OF TRUTH for brand identity.
 * Components read from here (never hard-code logo paths, colours or contact details).
 * See BRAND_KIT_INTEGRATION.md for how new brand-kit files map into this file.
 */
export type LogoVariant = "light" | "dark" | "mark";

export interface LogoAsset {
  /** Preferred vector asset. */
  svg: string;
  /** Raster fallback (also used for emails/OG tooling). */
  png?: string;
  /** Intrinsic aspect-ratio source (viewBox of the SVG), used to prevent distortion. */
  width: number;
  height: number;
  alt: string;
}

export const brandConfig = {
  name: "Flyzan Holidays",
  shortName: "Flyzan",
  legalName: "Flyzan Holidays", // TODO: replace with the registered legal entity name once verified.
  tagline: "Your World, Your Way",
  domain: "https://www.flyzan.com",

  logos: {
    /**
     * `true`  -> render the typographic wordmark + plane icon (no image files required).
     * `false` -> render the official SVG/PNG files below from /public/brand-kit/logos.
     * The official brand kit is installed, so this is `false`.
     */
    useTextFallback: false,
    /** Official Sky Blue wordmark. Used in both light and dark themes (≥7:1 on the dark navy, strong on white). */
    light: {
      svg: "/brand-kit/logos/flyzan-logo-light.svg",
      png: "/brand-kit/logos/flyzan-logo-light.png",
      width: 555,
      height: 205,
      alt: "Flyzan Holidays",
    },
    /** White wordmark. Kept in the kit but not used by the site: the Sky Blue logo is used on light AND dark backgrounds. */
    dark: {
      svg: "/brand-kit/logos/flyzan-logo-dark.svg",
      png: "/brand-kit/logos/flyzan-logo-dark.png",
      width: 555,
      height: 205,
      alt: "Flyzan Holidays",
    },
    /** Paper-plane symbol only. */
    mark: {
      svg: "/brand-kit/logos/flyzan-logo-mark.svg",
      width: 96,
      height: 82,
      alt: "Flyzan paper-plane mark",
    },
  } satisfies Record<LogoVariant, LogoAsset> & { useTextFallback: boolean },

  /** Rendered heights (px) per size. Width is always derived from the asset aspect ratio. */
  logoSizes: { sm: 30, md: 36, lg: 48 },

  icons: {
    favicon: "/brand-kit/icons/favicon.ico",
    appleTouch: "/brand-kit/icons/apple-touch-icon.png",
    ogDefault: "/brand-kit/icons/og-default.jpg",
    ogWidth: 1200,
    ogHeight: 630,
  },

  /**
   * Semantic colour tokens. Values are CSS custom properties declared in
   * src/app/globals.css (@theme) so Tailwind utilities (bg-primary, text-accent …)
   * and JS consumers stay in sync. Change colours in globals.css only.
   */
  colors: {
    primary: "var(--color-primary)",
    primaryHover: "var(--color-primary-hover)",
    secondary: "var(--color-secondary)",
    accent: "var(--color-accent)",
    surfaceDark: "var(--color-surface-dark)",
    surfaceLight: "var(--color-surface-light)",
    textPrimary: "var(--color-text-primary)",
    textMuted: "var(--color-text-muted)",
    border: "var(--color-border)",
  },
  /** Raw hex values from the official guidelines (reference / non-CSS contexts such as theme-color). */
  paletteHex: {
    sky: "#1882ff",
    yellow: "#FFD54A",
    amber: "#FFB300",
    orange: "#FF8A00",
    navy: "#1B283C",
    white: "#FFFFFF",
  },

  typography: {
    heading: "Poppins",
    body: "Poppins",
    /** CSS variables wired in src/app/layout.tsx via next/font and in globals.css via @theme inline. */
    headingVar: "--font-heading",
    bodyVar: "--font-sans",
  },

  contact: {
    email: "info@flyzan.com",
    helpEmail: "help@flyzan.com",
    bangladeshEmail: "bangladesh@flyzan.com",
    dubaiEmail: "dubai@flyzan.com",
    phone: "+971507078334",
    phoneDisplay: "+971 50 707 8334",
    whatsappDisplay: "+880 1631 312524",
    whatsappNumber: "8801631312524",
    whatsappUrl: "https://wa.me/8801631312524",
  },

  /** Add verified social profile URLs here; the footer and JSON-LD `sameAs` pick them up automatically. */
  socialLinks: [] as { label: string; href: string }[],
} as const;

export function whatsappLink(message?: string): string {
  const base = brandConfig.contact.whatsappUrl;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
