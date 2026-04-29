export const locales = ["en", "de", "uk", "ru", "ar", "es", "tr", "fa", "ps", "fr"] as const;
export const futureLocales = ["pl", "ro", "it"] as const;

export type Locale = (typeof locales)[number];
export type FutureLocale = (typeof futureLocales)[number];

export const rtlLocales: Locale[] = ["ar", "fa", "ps"];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  uk: "Українська",
  ru: "Русский",
  ar: "العربية",
  es: "Español",
  tr: "Türkçe",
  fa: "فارسی / دری",
  ps: "پښتو",
  fr: "Français",
};

export const futureLocaleLabels: Record<FutureLocale, string> = {
  pl: "Polski",
  ro: "Română",
  it: "Italiano",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isRtlLocale(locale: Locale) {
  return rtlLocales.includes(locale);
}

