"use client";

import React from "react";

export function ChatbotTypingIndicator() {
  return (
    <div
      aria-label="Assistant is typing"
      className="inline-flex items-center gap-1.5 py-1"
    >
      <span
        className="h-2 w-2 rounded-full bg-[var(--accent-gold)] motion-safe:animate-bounce"
        style={{ animationDelay: "0ms" }}
      />
      <span
        className="h-2 w-2 rounded-full bg-[var(--accent-gold)] motion-safe:animate-bounce"
        style={{ animationDelay: "150ms" }}
      />
      <span
        className="h-2 w-2 rounded-full bg-[var(--accent-gold)] motion-safe:animate-bounce"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
}
