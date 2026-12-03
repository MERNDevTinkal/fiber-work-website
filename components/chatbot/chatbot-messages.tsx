"use client";

import React, { useEffect } from "react";
import { getWelcomeMessageContent, type ChatMessage } from "@/lib/chatbot-utils";
import { useChatScroll } from "@/hooks/use-chat-scroll";
import { useLanguage } from "@/components/providers";
import { ChatbotMessage } from "./chatbot-message";
import { ChatbotSuggestions } from "./chatbot-suggestions";
import { ChatbotScrollBottom } from "./chatbot-scroll-bottom";

interface ChatbotMessagesProps {
  messages: ChatMessage[];
  isOpen: boolean;
  isStreaming: boolean;
  isWaitingFirstToken: boolean;
  hasUserMessages: boolean;
  onSelectSuggestion: (question: string) => void;
  onRetry: (messageId: string) => void;
}

export function ChatbotMessages({
  messages,
  isOpen,
  isStreaming,
  isWaitingFirstToken,
  hasUserMessages,
  onSelectSuggestion,
  onRetry,
}: ChatbotMessagesProps) {
  const { language } = useLanguage();
  const {
    scrollContainerRef,
    showScrollButton,
    handleScroll,
    scrollToBottom,
    scrollIfNearBottom,
  } = useChatScroll();

  useEffect(() => {
    if (isOpen) {
      scrollToBottom("auto");
    }
  }, [isOpen, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    scrollIfNearBottom();
  }, [messages, isOpen, scrollIfNearBottom]);

  const lastMessageId = messages[messages.length - 1]?.id;

  return (
    <div className="relative min-h-0 flex-1 bg-[var(--bg-page)]">
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        className="h-full space-y-4 overflow-y-auto overscroll-contain px-3.5 py-4"
      >
        {messages.map((msg, index) => {
          const isLast = msg.id === lastMessageId;
          const isStreamingThis =
            isStreaming && isLast && msg.role === "assistant";
          const displayMessage =
            !hasUserMessages && msg.id === "welcome-message"
              ? { ...msg, content: getWelcomeMessageContent(language) }
              : msg;

          return (
            <React.Fragment key={msg.id}>
              <ChatbotMessage
                message={displayMessage}
                isStreamingThis={isStreamingThis}
                isWaitingFirstToken={isWaitingFirstToken}
                onRetry={onRetry}
              />

              {index === 0 && msg.id === "welcome-message" && (
                <ChatbotSuggestions
                  visible={!hasUserMessages}
                  disabled={isStreaming}
                  onSelect={(q) => {
                    scrollToBottom("smooth");
                    onSelectSuggestion(q);
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <ChatbotScrollBottom
        visible={showScrollButton}
        onClick={() => scrollToBottom("smooth")}
      />
    </div>
  );
}
