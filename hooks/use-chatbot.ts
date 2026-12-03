"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prepareGroqContext } from "@/lib/chatbot-context";
import {
  createMessageId,
  shouldOfferWhatsapp,
  type ChatMessage,
} from "@/lib/chatbot-utils";
import { useChatStorage, writeChatStorage } from "./use-chat-storage";
import { useLanguage } from "@/components/providers";

export interface ChatToast {
  id: number;
  message: string;
  tone: "info" | "success" | "error";
}

const DEFAULT_FALLBACK_MESSAGE =
  "I'm having trouble connecting right now. You can contact Abhi Creation directly on WhatsApp: +91 91231 35505.";

export function useChatbot() {
  const { language } = useLanguage();
  const { messages, summary, saveConversation, clearConversation } =
    useChatStorage();
  const [isOpen, setIsOpen] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isWaitingFirstToken, setIsWaitingFirstToken] = useState(false);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
  const [toast, setToast] = useState<ChatToast | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const wasOfflineRef = useRef(false);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const summaryRef = useRef<string>(summary);

  useEffect(() => {
    messagesRef.current = messages;
    summaryRef.current = summary;
  }, [messages, summary]);

  const showToast = useCallback(
    (message: string, tone: ChatToast["tone"] = "info") => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  // Monitor browser online/offline transitions
  useEffect(() => {
    const handleOffline = () => {
      wasOfflineRef.current = true;
      showToast("Unable to connect. Please check your internet connection.", "error");
    };
    const handleOnline = () => {
      if (wasOfflineRef.current) {
        wasOfflineRef.current = false;
        showToast("Connection restored.", "success");
      }
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [showToast]);

  // Cleanup active streams and timers on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const streamAssistantReply = useCallback(
    async (
      workingMessages: ChatMessage[],
      assistantMessageId: string,
      activeSummary: string
    ) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const updateAssistantBubble = (
        content: string,
        opts?: { error?: boolean; showWhatsapp?: boolean },
        nextSummary?: string
      ) => {
        const nextList = messagesRef.current.map((m) =>
          m.id === assistantMessageId
            ? {
                ...m,
                content,
                error: opts?.error ?? false,
                showWhatsapp: opts?.showWhatsapp ?? false,
              }
            : m
        );
        messagesRef.current = nextList;
        writeChatStorage(nextList, nextSummary ?? summaryRef.current);
      };

      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        wasOfflineRef.current = true;
        updateAssistantBubble(DEFAULT_FALLBACK_MESSAGE, {
          error: true,
          showWhatsapp: true,
        });
        showToast("Unable to connect. Please try again.", "error");
        return;
      }

      const {
        contextMessages,
        summary: computedSummary,
        latestMessageTruncated,
      } = prepareGroqContext(workingMessages, activeSummary);

      if (latestMessageTruncated) {
        showToast(
          "Your message was very long, so a supported excerpt was sent to AI.",
          "info"
        );
      }

      setIsStreaming(true);
      setIsWaitingFirstToken(true);

      const timeoutId = window.setTimeout(() => {
        controller.abort();
      }, 45000);

      let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
      let accumulatedText = "";
      let streamErrorMessage: string | null = null;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: contextMessages,
            summary: computedSummary || undefined,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          let errMsg = DEFAULT_FALLBACK_MESSAGE;
          try {
            const errJson = (await response.json()) as { error?: string };
            if (errJson?.error) {
              errMsg = errJson.error;
            }
          } catch {
            // Keep default safe message
          }
          updateAssistantBubble(
            errMsg,
            { error: true, showWhatsapp: true },
            computedSummary
          );
          showToast("Unable to connect. Please try again.", "error");
          return;
        }

        if (!response.body) {
          updateAssistantBubble(
            DEFAULT_FALLBACK_MESSAGE,
            { error: true, showWhatsapp: true },
            computedSummary
          );
          showToast("Unable to connect. Please try again.", "error");
          return;
        }

        reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const rawEvent of events) {
            const lines = rawEvent.split("\n");
            for (const line of lines) {
              if (!line.startsWith("data:")) continue;
              const data = line.slice(5).trim();
              if (!data || data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data) as {
                  delta?: string;
                  error?: string;
                };
                if (parsed.error) {
                  streamErrorMessage = parsed.error;
                  break;
                }
                if (typeof parsed.delta === "string" && parsed.delta.length > 0) {
                  setIsWaitingFirstToken(false);
                  accumulatedText += parsed.delta;
                  updateAssistantBubble(
                    accumulatedText,
                    {
                      error: false,
                      showWhatsapp: shouldOfferWhatsapp(accumulatedText),
                    },
                    computedSummary
                  );
                }
              } catch {
                // Ignore incomplete SSE line fragments
              }
            }
          }
        }

        if (streamErrorMessage) {
          const finalMsg = accumulatedText.trim()
            ? `${accumulatedText}\n\n${streamErrorMessage}`
            : streamErrorMessage;
          updateAssistantBubble(
            finalMsg,
            { error: true, showWhatsapp: true },
            computedSummary
          );
          showToast("Unable to connect. Please try again.", "error");
          return;
        }

        if (!accumulatedText.trim()) {
          updateAssistantBubble(
            DEFAULT_FALLBACK_MESSAGE,
            { error: true, showWhatsapp: true },
            computedSummary
          );
          showToast("Unable to connect. Please try again.", "error");
          return;
        }

        updateAssistantBubble(
          accumulatedText,
          {
            error: false,
            showWhatsapp: shouldOfferWhatsapp(accumulatedText),
          },
          computedSummary
        );
      } catch (error) {
        const isAbort =
          error instanceof DOMException && error.name === "AbortError";
        if (isAbort && accumulatedText.trim()) {
          updateAssistantBubble(
            accumulatedText,
            {
              error: false,
              showWhatsapp: shouldOfferWhatsapp(accumulatedText),
            },
            computedSummary
          );
        } else {
          updateAssistantBubble(
            DEFAULT_FALLBACK_MESSAGE,
            { error: true, showWhatsapp: true },
            computedSummary
          );
          showToast("Unable to connect. Please try again.", "error");
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (reader) {
          try {
            await reader.cancel();
          } catch {
            // Ignore reader cancel cleanup errors
          }
        }
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        setIsStreaming(false);
        setIsWaitingFirstToken(false);
      }
    },
    [showToast]
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed) {
        showToast("Please enter a message.", "info");
        return false;
      }
      if (isStreaming) return false;

      const userMessage: ChatMessage = {
        id: createMessageId("user"),
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };

      const assistantPlaceholder: ChatMessage = {
        id: createMessageId("assistant"),
        role: "assistant",
        content: "",
        timestamp: Date.now(),
      };

      const historyWithUser = [...messagesRef.current, userMessage];
      const nextStored = [...historyWithUser, assistantPlaceholder];
      messagesRef.current = nextStored;
      saveConversation(nextStored, summaryRef.current);

      await streamAssistantReply(
        historyWithUser,
        assistantPlaceholder.id,
        summaryRef.current
      );
      return true;
    },
    [isStreaming, saveConversation, showToast, streamAssistantReply]
  );

  const retryFailedMessage = useCallback(
    async (failedAssistantId: string) => {
      if (isStreaming) return;
      const current = messagesRef.current;
      const failedIdx = current.findIndex((m) => m.id === failedAssistantId);
      if (failedIdx === -1) return;

      // Remove failed bubble and retry using conversation up to preceding user message
      const historyWithoutFailed = current.filter(
        (m) => m.id !== failedAssistantId
      );
      const lastUser = [...historyWithoutFailed]
        .reverse()
        .find((m) => m.role === "user");
      if (!lastUser) return;

      const assistantPlaceholder: ChatMessage = {
        id: createMessageId("assistant"),
        role: "assistant",
        content: "",
        timestamp: Date.now(),
      };

      const nextStored = [...historyWithoutFailed, assistantPlaceholder];
      messagesRef.current = nextStored;
      saveConversation(nextStored, summaryRef.current);

      await streamAssistantReply(
        historyWithoutFailed,
        assistantPlaceholder.id,
        summaryRef.current
      );
    },
    [isStreaming, saveConversation, streamAssistantReply]
  );

  const confirmClearChat = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setIsWaitingFirstToken(false);
    const cleared = clearConversation(language);
    messagesRef.current = cleared.messages;
    summaryRef.current = "";
    setIsClearDialogOpen(false);
    showToast("Chat cleared successfully.", "success");
  }, [clearConversation, language, showToast]);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeChatbot = useCallback(() => {
    setIsOpen(false);
    setIsClearDialogOpen(false);
  }, []);

  const hasUserMessages = messages.some((m) => m.role === "user");

  return {
    messages,
    isOpen,
    isStreaming,
    isWaitingFirstToken,
    isClearDialogOpen,
    hasUserMessages,
    toast,
    setIsClearDialogOpen,
    toggleOpen,
    closeChatbot,
    sendMessage,
    retryFailedMessage,
    confirmClearChat,
    dismissToast,
  };
}
