"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "ru" | "en";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ru");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-locale") as Locale | null;
      if (saved === "ru" || saved === "en") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Игнорируем ошибку, если браузер блокирует localStorage (например, в строгом режиме инкогнито)
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    document.documentElement.lang = newLocale;
    try {
      localStorage.setItem("portfolio-locale", newLocale);
    } catch {
      // Игнорируем ошибку записи в заблокированный localStorage
    }
  };

  const toggleLocale = () => {
    setLocale(locale === "ru" ? "en" : "ru");
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function T({ ru, en }: { ru: string; en: string }) {
  const { locale } = useLanguage();
  return <>{locale === "ru" ? ru : en}</>;
}
