"use client";

import React, { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

interface ChatbotClearDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ChatbotClearDialog({
  open,
  onCancel,
  onConfirm,
}: ChatbotClearDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      cancelRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="clear-chat-title"
      className="absolute inset-0 z-20 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-[300px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-xl">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3
              id="clear-chat-title"
              className="text-sm font-semibold text-[var(--text-primary)]"
            >
              Are you sure you want to clear this conversation?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              This will erase your saved chat history from this browser.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-sandstone)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-sm bg-[var(--accent-terracotta)] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
          >
            Clear Chat
          </button>
        </div>
      </div>
    </div>
  );
}
