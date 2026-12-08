/**
 * Locale list. To add a language: append the id here and add
 * `src/lib/i18n/messages/{id}.json`. Category/tool JSON is optional
 * (falls back to Portuguese).
 */
export const locales = ["pt", "en", "es", "fr", "de", "it"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export type LocaleMeta = {
  nativeName: string;
  /** Two-letter support label in the locale switcher (e.g. BR for pt-BR). */
  shortCode: string;
  htmlLang: string;
  ogLocale: string;
  bcp47: string;
};

/** Switcher labels + document language. One object per locale id. */
export const localeMeta = {
  pt: {
    nativeName: "Português",
    shortCode: "BR",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    bcp47: "pt-BR",
  },
  en: {
    nativeName: "English",
    shortCode: "EN",
    htmlLang: "en",
    ogLocale: "en_US",
    bcp47: "en",
  },
  es: {
    nativeName: "Español",
    shortCode: "ES",
    htmlLang: "es",
    ogLocale: "es_ES",
    bcp47: "es",
  },
  fr: {
    nativeName: "Français",
    shortCode: "FR",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    bcp47: "fr",
  },
  de: {
    nativeName: "Deutsch",
    shortCode: "DE",
    htmlLang: "de",
    ogLocale: "de_DE",
    bcp47: "de",
  },
  it: {
    nativeName: "Italiano",
    shortCode: "IT",
    htmlLang: "it",
    ogLocale: "it_IT",
    bcp47: "it",
  },
} as const satisfies Record<Locale, LocaleMeta>;

export const prefixedLocales: Locale[] = locales.filter(
  (locale) => locale !== defaultLocale,
);

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && (locales as readonly string[]).includes(value));
}

export function isPrefixedLocale(value: string | undefined): value is Locale {
  return isLocale(value) && value !== defaultLocale;
}
