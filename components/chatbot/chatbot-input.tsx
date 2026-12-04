"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { MAX_INPUT_LENGTH } from "@/lib/chatbot-utils";

interface ChatbotInputProps {
  isStreaming: boolean;
  focusTrigger: boolean;
  onSend: (text: string) => Promise<boolean>;
}

const MIN_TEXTAREA_HEIGHT = 48;
const MAX_TEXTAREA_HEIGHT = 130;

export function ChatbotInput({
  isStreaming,
  focusTrigger,
  onSend,
}: ChatbotInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = `${MIN_TEXTAREA_HEIGHT}px`;
    const nextHeight = Math.min(
      Math.max(el.scrollHeight, MIN_TEXTAREA_HEIGHT),
      MAX_TEXTAREA_HEIGHT
    );
    el.style.height = `${nextHeight}px`;
  }, []);

  useEffect(() => {
    if (focusTrigger) {
      textareaRef.current?.focus();
    }
  }, [focusTrigger]);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  const handleSubmit = async () => {
    const trimmed = value.trim();
    if (!trimmed || isStreaming) return;
    const prevValue = value;
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = `${MIN_TEXTAREA_HEIGHT}px`;
    }
    const sent = await onSend(prevValue);
    if (!sent) {
      setValue(prevValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !isStreaming;
  const showCounter = value.length >= 250;

  return (
    <div className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5">
      <div className="flex items-end gap-2">
        <label htmlFor="abhi-chatbot-input" className="sr-only">
          Ask us about fiber work, designs or projects
        </label>
        <textarea
          ref={textareaRef}
          id="abhi-chatbot-input"
          rows={1}
          value={value}
          maxLength={MAX_INPUT_LENGTH}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask us about fiber work, designs or projects..."
          aria-label="Message Abhi Creation AI Assistant"
          className="min-h-[48px] max-h-[130px] w-full flex-1 resize-none overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-3 text-base leading-snug text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none md:text-sm"
        />

        <button
          type="button"
          onClick={() => void handleSubmit()}
          disabled={!canSend}
          aria-label="Send message"
          title="Send message"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)] text-white transition-colors hover:bg-[var(--accent-gold-hover)] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-1.5 flex items-center justify-between px-1 text-[10.5px] text-[var(--text-muted)]">
        <span>Enter to send · Shift+Enter for new line</span>
        {showCounter && (
          <span
            className={
              value.length >= MAX_INPUT_LENGTH
                ? "font-semibold text-red-600 dark:text-red-400"
                : ""
            }
          >
            {value.length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}
