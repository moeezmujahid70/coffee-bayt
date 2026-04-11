"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import { i18n } from "@/lib/i18n/client";
import {
  defaultLanguage,
  languageStorageKey,
  supportedLanguages,
  type SupportedLanguage,
} from "@/lib/i18n/resources";

type I18nProviderProps = {
  children: React.ReactNode;
};

const isSupportedLanguage = (value: string | null): value is SupportedLanguage => {
  return value !== null && supportedLanguages.includes(value as SupportedLanguage);
};

const getInitialLanguage = (): SupportedLanguage => {
  if (typeof window === "undefined") {
    return defaultLanguage;
  }

  const storedLanguage = window.localStorage.getItem(languageStorageKey);
  if (isSupportedLanguage(storedLanguage)) {
    return storedLanguage;
  }

  const browserLanguage = window.navigator.language.slice(0, 2);
  if (isSupportedLanguage(browserLanguage)) {
    return browserLanguage;
  }

  return defaultLanguage;
};

const syncDocumentLanguage = (language: SupportedLanguage) => {
  document.documentElement.lang = language;
  window.localStorage.setItem(languageStorageKey, language);
};

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    const initialLanguage = getInitialLanguage();
    void i18n.changeLanguage(initialLanguage);
    syncDocumentLanguage(initialLanguage);

    const handleLanguageChanged = (language: string) => {
      if (isSupportedLanguage(language)) {
        syncDocumentLanguage(language);
      }
    };

    i18n.on("languageChanged", handleLanguageChanged);

    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
