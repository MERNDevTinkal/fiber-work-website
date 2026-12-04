"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { TRANSLATIONS, type Language, type TranslationSchema } from "@/lib/translations";

const STORAGE_KEY = "abhi-creation-language";
const LANG_EVENT = "abhi:language-change";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "hinglish",
  setLanguage: () => {},
  t: TRANSLATIONS.hinglish,
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "hinglish" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return "hinglish";
}

function getServerLanguageSnapshot(): Language {
  return "hinglish";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const setLanguage = (next: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <LanguageContext.Provider
        value={{
          language,
          setLanguage,
          t: TRANSLATIONS[language],
        }}
      >
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LanguageContext.Provider>
    </NextThemesProvider>
  );
}
