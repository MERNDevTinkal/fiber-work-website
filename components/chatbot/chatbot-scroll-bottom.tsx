"use client";

import React from "react";
import { ArrowDown } from "lucide-react";

interface ChatbotScrollBottomProps {
  visible: boolean;
  onClick: () => void;
}

export function ChatbotScrollBottom({
  visible,
  onClick,
}: ChatbotScrollBottomProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to latest message"
      className="absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-gold)] shadow-md transition-transform hover:scale-105 hover:bg-[var(--accent-gold)] hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] dark:hover:text-[#12100e]"
    >
      <ArrowDown className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
