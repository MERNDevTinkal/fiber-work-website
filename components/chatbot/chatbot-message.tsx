"use client";

import React from "react";
import { BotMessageSquare, MessageCircle, RotateCcw } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { formatTime12Hour, type ChatMessage } from "@/lib/chatbot-utils";
import { ChatbotTypingIndicator } from "./chatbot-typing-indicator";

interface ChatbotMessageProps {
  message: ChatMessage;
  isStreamingThis: boolean;
  isWaitingFirstToken: boolean;
  onRetry: (messageId: string) => void;
}

/**
 * Renders safe inline markdown (**bold**, [text](url), URLs, and phone links) without dangerouslySetInnerHTML.
 */
function renderInlineTokens(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|<https?:\/\/[^\s)<>]+>|https?:\/\/[^\s)<>]+|\+91[\s-]?\d{5}[\s-]?\d{5})/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={`b-${match.index}`} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("<http") && token.endsWith(">")) {
      const cleanUrl = token.slice(1, -1).replace(/[.,;!?]+$/, "");
      parts.push(
        <a
          key={`a-${match.index}`}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent-gold)] underline underline-offset-2 hover:text-[var(--accent-gold-hover)]"
        >
          {cleanUrl}
        </a>
      );
    } else if (token.startsWith("[") && token.includes("](")) {
      const mdMatch = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(token);
      if (mdMatch) {
        const [, label, href] = mdMatch;
        parts.push(
          <a
            key={`m-${match.index}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--accent-gold)] underline underline-offset-2 hover:text-[var(--accent-gold-hover)]"
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      const cleanUrl = token.replace(/[.,;!?<>]+$/, "");
      const trailing = token.slice(cleanUrl.length);
      parts.push(
        <a
          key={`u-${match.index}`}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent-gold)] underline underline-offset-2 hover:text-[var(--accent-gold-hover)]"
        >
          {cleanUrl}
        </a>
      );
      if (trailing) {
        parts.push(trailing);
      }
    } else {
      const digits = token.replace(/[\s-]/g, "");
      parts.push(
        <a
          key={`p-${match.index}`}
          href={`tel:${digits}`}
          className="font-medium text-[var(--accent-gold)] underline underline-offset-2 hover:text-[var(--accent-gold-hover)]"
        >
          {token}
        </a>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listItems) return;
    if (listItems.ordered) {
      blocks.push(
        <ol
          key={keyPrefix}
          className="my-1.5 list-decimal space-y-1 pl-5 text-[13.5px] leading-relaxed"
        >
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInlineTokens(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul
          key={keyPrefix}
          className="my-1.5 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed"
        >
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInlineTokens(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    const bulletMatch = /^[-*•]\s+(.*)$/.exec(line);
    const orderedMatch = /^\d+\.\s+(.*)$/.exec(line);

    if (bulletMatch) {
      if (listItems && listItems.ordered) {
        flushList(`list-${idx}`);
      }
      if (!listItems) listItems = { ordered: false, items: [] };
      listItems.items.push(bulletMatch[1]);
    } else if (orderedMatch) {
      if (listItems && !listItems.ordered) {
        flushList(`list-${idx}`);
      }
      if (!listItems) listItems = { ordered: true, items: [] };
      listItems.items.push(orderedMatch[1]);
    } else {
      flushList(`list-${idx}`);
      if (line.length === 0) {
        blocks.push(<div key={`sp-${idx}`} className="h-1.5" />);
      } else if (line.startsWith("### ") || line.startsWith("## ")) {
        const headingText = line.replace(/^#{2,3}\s+/, "");
        blocks.push(
          <p key={`hd-${idx}`} className="mt-1 font-semibold text-[var(--text-primary)]">
            {renderInlineTokens(headingText)}
          </p>
        );
      } else {
        blocks.push(
          <p key={`p-${idx}`} className="text-[13.5px] leading-relaxed">
            {renderInlineTokens(line)}
          </p>
        );
      }
    }
  });

  flushList("list-end");

  return <div className="space-y-1">{blocks}</div>;
}

export function ChatbotMessage({
  message,
  isStreamingThis,
  isWaitingFirstToken,
  onRetry,
}: ChatbotMessageProps) {
  const isUser = message.role === "user";
  const timeText = message.timestamp > 0 ? formatTime12Hour(message.timestamp) : "";

  if (isUser) {
    return (
      <div className="flex flex-col items-end">
        <div className="max-w-[85%] break-words rounded-2xl rounded-br-sm bg-[var(--accent-gold)] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white shadow-sm dark:text-[#12100e]">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        {timeText && (
          <span className="mt-1 px-1 text-[10px] font-medium text-[var(--text-muted)]">
            {timeText}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      {/* AI Avatar */}
      <div
        aria-hidden="true"
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-sandstone)] text-[var(--accent-gold)]"
      >
        <BotMessageSquare className="h-3.5 w-3.5" />
      </div>

      <div className="min-w-0 max-w-[86%]">
        <div
          className={`break-words rounded-2xl rounded-tl-sm border px-3.5 py-2.5 shadow-sm ${
            message.error
              ? "border-red-400/50 bg-red-50/70 text-[var(--text-primary)] dark:bg-red-950/30"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          }`}
        >
          {isStreamingThis && isWaitingFirstToken && !message.content ? (
            <ChatbotTypingIndicator />
          ) : (
            <FormattedMarkdown content={message.content} />
          )}

          {/* Action buttons inside relevant or failed assistant messages */}
          {!isStreamingThis && (message.error || message.showWhatsapp) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)]/70 pt-2">
              {message.error && (
                <button
                  type="button"
                  onClick={() => onRetry(message.id)}
                  className="inline-flex items-center gap-1 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-sandstone)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]"
                >
                  <RotateCcw className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}

              {message.showWhatsapp && (
                <a
                  href={BUSINESS_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--accent-gold)] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] dark:text-[#12100e]"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              )}
            </div>
          )}
        </div>

        {timeText && (
          <span className="mt-1 inline-block px-1 text-[10px] font-medium text-[var(--text-muted)]">
            {timeText}
          </span>
        )}
      </div>
    </div>
  );
}
