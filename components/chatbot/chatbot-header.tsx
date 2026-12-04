"use client";

import React from "react";
import { BotMessageSquare, Trash2, X } from "lucide-react";

interface ChatbotHeaderProps {
  isStreaming: boolean;
  hasUserMessages: boolean;
  onRequestClear: () => void;
  onClose: () => void;
}

export function ChatbotHeader({
  isStreaming,
  hasUserMessages,
  onRequestClear,
  onClose,
}: ChatbotHeaderProps) {
  return (
    <header className="shrink-0 border-b border-[var(--accent-gold)]/45 bg-[var(--bg-sandstone)]/90 px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-gold)]">
            <BotMessageSquare className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display truncate text-base font-bold tracking-wide text-[var(--text-primary)]">
              Abhi Creation AI Assistant
            </h2>
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
              <span
                aria-hidden="true"
                className={`inline-block h-2 w-2 rounded-full ${
                  isStreaming ? "bg-[var(--accent-gold)] motion-safe:animate-pulse" : "bg-emerald-500"
                }`}
              />
              <span>{isStreaming ? "Typing..." : "Online · Ready"}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onRequestClear}
            disabled={!hasUserMessages && !isStreaming}
            aria-label="Clear conversation"
            title="Clear chat"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--accent-terracotta)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] md:h-8 md:w-8 md:rounded-sm"
          >
            <Trash2 className="h-5 w-5 md:h-4 md:w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat panel"
            title="Close"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] md:h-8 md:w-8 md:rounded-sm md:text-[var(--text-secondary)] md:hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5 md:h-4 md:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
