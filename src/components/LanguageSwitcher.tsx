"use client";

import { useTranslation } from "react-i18next";
import {
  languageLabels,
  supportedLanguages,
  type SupportedLanguage,
} from "@/lib/i18n/resources";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const activeLanguage = (supportedLanguages.includes(i18n.language as SupportedLanguage)
    ? i18n.language
    : "en") as SupportedLanguage;

  return (
    <div
      aria-label={t("languageSwitcher.label")}
      className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur"
      role="group"
    >
      {supportedLanguages.map((language) => {
        const isActive = language === activeLanguage;

        return (
          <button
            aria-pressed={isActive}
            className={`min-h-10 rounded-full px-2.5 py-2 text-[0.68rem] font-semibold tracking-[0.14em] transition-colors duration-200 sm:px-3 sm:py-1.5 sm:text-xs sm:tracking-[0.2em] ${
              isActive
                ? "bg-white text-brown"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
            key={language}
            onClick={() => void i18n.changeLanguage(language)}
            type="button"
          >
            {languageLabels[language]}
          </button>
        );
      })}
    </div>
  );
}
