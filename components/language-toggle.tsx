"use client";

import React from "react";
import { useLanguage } from "./providers";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.controls.languageLabel}
      className="inline-flex h-9 items-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-sm px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-gold)] ${
          language === "en"
            ? "bg-[var(--accent-gold)] text-white dark:text-[#12100e]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("hinglish")}
        aria-pressed={language === "hinglish"}
        className={`rounded-sm px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-gold)] ${
          language === "hinglish"
            ? "bg-[var(--accent-gold)] text-white dark:text-[#12100e]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        Hinglish
      </button>
    </div>
  );
}
