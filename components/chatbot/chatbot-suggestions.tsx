"use client";

import React from "react";
import { getQuickSuggestions } from "@/lib/chatbot-utils";
import { useLanguage } from "@/components/providers";

interface ChatbotSuggestionsProps {
  visible: boolean;
  disabled: boolean;
  onSelect: (question: string) => void;
}

export function ChatbotSuggestions({
  visible,
  disabled,
  onSelect,
}: ChatbotSuggestionsProps) {
  const { language } = useLanguage();
  if (!visible) return null;

  const suggestions = getQuickSuggestions(language);

  return (
    <div className="mt-2 flex flex-wrap gap-1.5 pl-9">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(suggestion)}
          className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-left text-[11.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold-soft)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
