"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  CHAT_STORAGE_KEY,
  MAX_STORED_MESSAGES,
  createWelcomeMessage,
  type ChatMessage,
  type StoredChatState,
} from "@/lib/chatbot-utils";

const STORAGE_CHANGE_EVENT = "abhi:chat-storage-change";

const SERVER_FALLBACK_STATE: StoredChatState = {
  messages: [
    {
      id: "welcome-message",
      role: "assistant",
      content:
        "Namaste! Welcome to Abhi Creation Fiber Work. I'm here to help you with our architectural fiber work, banquet hall decoration and project enquiries. How can I assist you today?",
      timestamp: 0,
      showWhatsapp: false,
    },
  ],
  summary: "",
  updatedAt: 0,
};

let cachedRaw: string | null | undefined = undefined;
let cachedParsed: StoredChatState = SERVER_FALLBACK_STATE;

function subscribeStorage(callback: () => void) {
  const handleStorage = (e: StorageEvent) => {
    if (!e.key || e.key === CHAT_STORAGE_KEY) {
      cachedRaw = undefined;
      callback();
    }
  };
  const handleCustom = () => {
    cachedRaw = undefined;
    callback();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(STORAGE_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(STORAGE_CHANGE_EVENT, handleCustom);
  };
}

function getStorageSnapshot(): StoredChatState {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }

    if (!raw) {
      const fresh: StoredChatState = {
        messages: [createWelcomeMessage()],
        summary: "",
        updatedAt: Date.now(),
      };
      cachedRaw = null;
      cachedParsed = fresh;
      return cachedParsed;
    }

    const parsed = JSON.parse(raw) as Partial<StoredChatState>;
    if (
      parsed &&
      Array.isArray(parsed.messages) &&
      parsed.messages.length > 0
    ) {
      const validMessages = parsed.messages.filter(
        (m): m is ChatMessage =>
          Boolean(m) &&
          typeof m.id === "string" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          typeof m.timestamp === "number"
      );

      if (validMessages.length > 0) {
        cachedRaw = raw;
        cachedParsed = {
          messages: validMessages,
          summary: typeof parsed.summary === "string" ? parsed.summary : "",
          updatedAt:
            typeof parsed.updatedAt === "number"
              ? parsed.updatedAt
              : Date.now(),
        };
        return cachedParsed;
      }
    }
  } catch {
    // Ignore storage parse or access errors
  }

  return SERVER_FALLBACK_STATE;
}

function getServerSnapshot(): StoredChatState {
  return SERVER_FALLBACK_STATE;
}

export function writeChatStorage(
  messages: ChatMessage[],
  summary?: string
): StoredChatState {
  const trimmed = messages.slice(-MAX_STORED_MESSAGES);
  const nextState: StoredChatState = {
    messages: trimmed,
    summary: summary ?? "",
    updatedAt: Date.now(),
  };

  const serialized = JSON.stringify(nextState);
  cachedRaw = serialized;
  cachedParsed = nextState;

  try {
    window.localStorage.setItem(CHAT_STORAGE_KEY, serialized);
  } catch {
    // If quota exceeded, keep only the most recent 25 messages
    try {
      const compactState: StoredChatState = {
        messages: trimmed.slice(-25),
        summary: summary ?? "",
        updatedAt: Date.now(),
      };
      const compactSerialized = JSON.stringify(compactState);
      cachedRaw = compactSerialized;
      cachedParsed = compactState;
      window.localStorage.setItem(CHAT_STORAGE_KEY, compactSerialized);
    } catch {
      // Ignore unrecoverable storage quota errors
    }
  }

  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  return nextState;
}

export function useChatStorage() {
  const state = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getServerSnapshot
  );

  const saveConversation = useCallback(
    (messages: ChatMessage[], summary?: string) => {
      return writeChatStorage(messages, summary);
    },
    []
  );

  const clearConversation = useCallback((lang: "en" | "hinglish" = "hinglish") => {
    const welcome = createWelcomeMessage(lang);
    return writeChatStorage([welcome], "");
  }, []);

  return {
    messages: state.messages,
    summary: state.summary ?? "",
    saveConversation,
    clearConversation,
  };
}
