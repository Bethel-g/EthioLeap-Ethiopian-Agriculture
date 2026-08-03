"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import en from "@/lib/translations/en.json";
import am from "@/lib/translations/am.json";

type Locale = "en" | "am";

const translations: Record<Locale, typeof en> = { en, am };

interface LanguageContextType {
  locale: Locale;
  t: typeof en;
  setLocale: (locale: Locale) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("ethioleap_locale") as Locale | null;
    if (stored && (stored === "en" || stored === "am")) {
      setLocaleState(stored);
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("ethioleap_locale", newLocale);
    document.documentElement.lang = newLocale;
  }, []);

  const toggleLanguage = useCallback(() => {
    setLocale(locale === "en" ? "am" : "en");
  }, [locale, setLocale]);

  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = locale;
    }
  }, [locale, mounted]);

  return (
    <LanguageContext.Provider value={{ locale, t: translations[locale], setLocale, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    return { locale: "en" as Locale, t: en, setLocale: () => {}, toggleLanguage: () => {} };
  }
  return context;
}
