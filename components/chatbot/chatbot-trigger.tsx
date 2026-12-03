"use client";

import React from "react";
import { MessageCircleMore, X } from "lucide-react";

interface ChatbotTriggerProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function ChatbotTrigger({ isOpen, onToggle }: ChatbotTriggerProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="abhi-chatbot-panel"
      aria-label={isOpen ? "Close Abhi Creation AI Assistant" : "Chat with us"}
      className={`group fixed right-3 bottom-[74px] z-[39] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold tracking-wide text-[var(--text-primary)] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:hover:text-[#12100e] md:right-6 md:bottom-[76px] md:px-4 md:py-3 ${
        isOpen ? "hidden md:inline-flex" : "inline-flex"
      }`}
    >
      <span className="relative flex items-center justify-center text-[var(--accent-gold)] transition-colors group-hover:text-white dark:group-hover:text-[#12100e]">
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageCircleMore className="h-4 w-4" aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]"
        />
      </span>
      <span>Chat with us</span>
    </button>
  );
}
