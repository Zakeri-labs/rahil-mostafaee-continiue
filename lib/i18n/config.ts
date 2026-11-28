export const SUPPORTED_LOCALES = ["fa", "en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/**
 * Default locale of the URL-based routes: English routes are unprefixed, Persian
 * routes live below `/fa`. Old `/en/*` URLs redirect permanently (next.config.mjs).
 */
export const DEFAULT_LOCALE: Locale = "en";

/**
 * Transitional default used by the existing localStorage-based client provider.
 * Keep this separate from DEFAULT_LOCALE until URL-based routing is introduced.
 */
export const LEGACY_CLIENT_DEFAULT_LOCALE: Locale = "en";

export type LocaleDirection = "ltr" | "rtl";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && SUPPORTED_LOCALES.some((locale) => locale === value);
}

export function getLocaleDirection(locale: Locale): LocaleDirection {
  return locale === "fa" ? "rtl" : "ltr";
}
