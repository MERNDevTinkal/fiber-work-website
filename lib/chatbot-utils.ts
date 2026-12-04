export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: number;
  error?: boolean;
  showWhatsapp?: boolean;
}

export interface StoredChatState {
  messages: ChatMessage[];
  summary?: string;
  updatedAt: number;
}

export const CHAT_STORAGE_KEY = "abhi_creation_chat_history";
export const MAX_INPUT_LENGTH = 99990;
export const MAX_SINGLE_MESSAGE_AI_CHARS = 12000;
export const MAX_STORED_MESSAGES = 100;

export const WELCOME_MESSAGE_CONTENT_EN =
  "Namaste! Welcome to Abhi Creation Fiber Work. I'm here to help you with our architectural fiber work, banquet hall decoration and project enquiries. How can I assist you today?";

export const WELCOME_MESSAGE_CONTENT_HINGLISH =
  "Namaste! Abhi Creation Fiber Work mein aapka swagat hai. Main aapko architectural fiber work, banquet hall decoration aur project enquiries mein madad karne ke liye yahan hoon. Aaj main aapki kya madad kar sakta hoon?";

export const WELCOME_MESSAGE_CONTENT = WELCOME_MESSAGE_CONTENT_EN;

export const QUICK_SUGGESTIONS_EN: string[] = [
  "What services do you provide?",
  "Do you make banquet hall designs?",
  "Do you work across India?",
  "How can I get a quotation?",
  "How do I contact you?",
];

export const QUICK_SUGGESTIONS_HINGLISH: string[] = [
  "Aap kaun-kaun si services dete hain?",
  "Kya aap banquet hall designs banate hain?",
  "Kya aap poore India mein kaam karte hain?",
  "Quotation kaise milega?",
  "Aapse contact kaise karein?",
];

export const QUICK_SUGGESTIONS = QUICK_SUGGESTIONS_EN;

export function getWelcomeMessageContent(lang: "en" | "hinglish" = "hinglish"): string {
  return lang === "hinglish"
    ? WELCOME_MESSAGE_CONTENT_HINGLISH
    : WELCOME_MESSAGE_CONTENT_EN;
}

export function getQuickSuggestions(lang: "en" | "hinglish" = "hinglish"): string[] {
  return lang === "hinglish" ? QUICK_SUGGESTIONS_HINGLISH : QUICK_SUGGESTIONS_EN;
}

export function createWelcomeMessage(lang: "en" | "hinglish" = "hinglish"): ChatMessage {
  return {
    id: "welcome-message",
    role: "assistant",
    content: getWelcomeMessageContent(lang),
    timestamp: Date.now(),
    showWhatsapp: false,
  };
}

export function createMessageId(prefix: ChatRole): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Formats epoch timestamp strictly in 12-hour AM/PM format using local browser timezone.
 */
export function formatTime12Hour(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(timestamp));
  } catch {
    const d = new Date(timestamp);
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, "0")}:${minutes} ${period}`;
  }
}

/**
 * Detects whether an assistant message discusses quotations, enquiries, or contacting Abhi Creation
 * so we can offer a clean manual WhatsApp handoff button.
 */
export function shouldOfferWhatsapp(content: string): boolean {
  const lower = content.toLowerCase();
  return (
    lower.includes("whatsapp") ||
    lower.includes("91231") ||
    lower.includes("wa.me") ||
    lower.includes("quotation") ||
    lower.includes("quote") ||
    lower.includes("contact") ||
    lower.includes("sampark") ||
    lower.includes("enquir")
  );
}
