export interface LocaleConfig {
  code: "en" | "bn" | "ar";
  label: string;
  nativeLabel: string;
  dir: "ltr" | "rtl";
  htmlLang: string;
  /** Interface is translated and routes exist for this locale. */
  enabled: boolean;
}

export const locales: LocaleConfig[] = [
  { code: "en", label: "English", nativeLabel: "English", dir: "ltr", htmlLang: "en", enabled: true },
  { code: "bn", label: "Bangla", nativeLabel: "বাংলা", dir: "ltr", htmlLang: "bn", enabled: false },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", dir: "rtl", htmlLang: "ar", enabled: false },
];

export const defaultLocale = locales[0];

/**
 * Only emit hreflang when at least two locales are really live.
 * Enable a locale (and ship its routes) by flipping `enabled`; no component changes are needed.
 */
export function getLanguageAlternates(path: string, base: string): Record<string, string> | undefined {
  const live = locales.filter((l) => l.enabled);
  if (live.length < 2) return undefined;
  const clean = path === "/" ? "" : path;
  const entries = live.map((l) => [l.htmlLang, l.code === defaultLocale.code ? `${base}${clean}` : `${base}/${l.code}${clean}`] as const);
  return { ...Object.fromEntries(entries), "x-default": `${base}${clean}` };
}
