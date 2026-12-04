"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ChatMessage } from "@/lib/chatbot-utils";
import type { ChatToast } from "@/hooks/use-chatbot";
import { ChatbotHeader } from "./chatbot-header";
import { ChatbotMessages } from "./chatbot-messages";
import { ChatbotInput } from "./chatbot-input";
import { ChatbotClearDialog } from "./chatbot-clear-dialog";

interface ChatbotPanelProps {
  isOpen: boolean;
  messages: ChatMessage[];
  isStreaming: boolean;
  isWaitingFirstToken: boolean;
  isClearDialogOpen: boolean;
  hasUserMessages: boolean;
  toast: ChatToast | null;
  onClose: () => void;
  onRequestClear: () => void;
  onCancelClear: () => void;
  onConfirmClear: () => void;
  onSend: (text: string) => Promise<boolean>;
  onRetry: (messageId: string) => void;
  onDismissToast: () => void;
}

export function ChatbotPanel({
  isOpen,
  messages,
  isStreaming,
  isWaitingFirstToken,
  isClearDialogOpen,
  hasUserMessages,
  toast,
  onClose,
  onRequestClear,
  onCancelClear,
  onConfirmClear,
  onSend,
  onRetry,
  onDismissToast,
}: ChatbotPanelProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isClearDialogOpen) {
          onCancelClear();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isClearDialogOpen, onCancelClear, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          id="abhi-chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Abhi Creation AI Assistant"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          style={{
            paddingTop: "env(safe-area-inset-top, 0px)",
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
          }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg-page)] shadow-2xl md:inset-auto md:right-6 md:bottom-[134px] md:z-[39] md:h-[min(560px,calc(100dvh-154px))] md:w-[380px] md:rounded-2xl md:border md:border-[var(--border-strong)]"
        >
          <ChatbotHeader
            isStreaming={isStreaming}
            hasUserMessages={hasUserMessages}
            onRequestClear={onRequestClear}
            onClose={onClose}
          />

          {/* Accessible Toast Banner */}
          {toast && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-center justify-between gap-2 border-b px-3.5 py-2 text-xs font-medium ${
                toast.tone === "error"
                  ? "border-red-400/40 bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-100"
                  : toast.tone === "success"
                    ? "border-emerald-400/40 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100"
                    : "border-[var(--border-strong)] bg-[var(--bg-sandstone)] text-[var(--text-primary)]"
              }`}
            >
              <span className="truncate">{toast.message}</span>
              <button
                type="button"
                onClick={onDismissToast}
                aria-label="Dismiss notification"
                className="shrink-0 opacity-70 hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <ChatbotMessages
            messages={messages}
            isOpen={isOpen}
            isStreaming={isStreaming}
            isWaitingFirstToken={isWaitingFirstToken}
            hasUserMessages={hasUserMessages}
            onSelectSuggestion={(q) => void onSend(q)}
            onRetry={(id) => void onRetry(id)}
          />

          <ChatbotInput
            isStreaming={isStreaming}
            focusTrigger={isOpen && !isClearDialogOpen}
            onSend={onSend}
          />

          <ChatbotClearDialog
            open={isClearDialogOpen}
            onCancel={onCancelClear}
            onConfirm={onConfirmClear}
          />
        </motion.section>
      )}
    </AnimatePresence>
  );
}
