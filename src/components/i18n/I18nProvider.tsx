"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getDictionary, type TranslationKey } from "@/lib/i18n/dictionaries";
import { isLocale, isRtlLocale, type Locale } from "@/lib/i18n/config";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
  dir: "ltr" | "rtl";
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("skillpath.locale");
    if (stored && isLocale(stored)) {
      setLocaleState(stored);
    }
  }, []);

  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.body.dataset.locale = locale;
  }, [dir, locale]);

  const value = useMemo<I18nContextValue>(() => {
    const dictionary = getDictionary(locale);
    return {
      locale,
      dir,
      setLocale(nextLocale) {
        setLocaleState(nextLocale);
        window.localStorage.setItem("skillpath.locale", nextLocale);
      },
      t(key) {
        return dictionary[key];
      },
    };
  }, [dir, locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
}

