import type { Locale } from "../config";
import { en, type TranslationKey } from "./en";
import { de } from "./de";
import { uk } from "./uk";
import { ru } from "./ru";
import { ar } from "./ar";
import { es } from "./es";
import { tr } from "./tr";
import { fa } from "./fa";
import { ps } from "./ps";
import { fr } from "./fr";

const overrides: Record<Locale, Partial<Record<TranslationKey, string>>> = {
  en: {},
  de,
  uk,
  ru,
  ar,
  es,
  tr,
  fa,
  ps,
  fr,
};

export type { TranslationKey };

export function getDictionary(locale: Locale) {
  return { ...en, ...overrides[locale] };
}

