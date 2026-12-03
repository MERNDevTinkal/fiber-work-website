import {
  MAX_SINGLE_MESSAGE_AI_CHARS,
  type ChatMessage,
} from "./chatbot-utils";

export interface ContextPayloadMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_RECENT_MESSAGES = 14;
const MAX_TOTAL_CONTEXT_CHARS = 14000;

/**
 * Builds a concise local summary of older messages that fall outside the active window
 * so follow-ups like "What did I ask earlier?" remain grounded without exceeding Groq context limits.
 */
export function buildLocalConversationSummary(olderMessages: ChatMessage[]): string {
  const userTopics = olderMessages
    .filter((m) => m.role === "user" && !m.error && m.content.trim().length > 0)
    .map((m) => {
      const cleaned = m.content.replace(/\s+/g, " ").trim();
      return cleaned.length > 140 ? `${cleaned.slice(0, 140)}...` : cleaned;
    });

  if (userTopics.length === 0) return "";

  const recentTopics = userTopics.slice(-6);
  return `Earlier in this conversation, the customer asked about: ${recentTopics
    .map((topic, idx) => `(${idx + 1}) "${topic}"`)
    .join("; ")}.`;
}

/**
 * Prepares a bounded context window from stored localStorage messages.
 * Keeps the most recent messages within character budget and summarizes older turns locally.
 */
export function prepareGroqContext(
  allMessages: ChatMessage[],
  existingSummary?: string
): {
  contextMessages: ContextPayloadMessage[];
  summary: string;
  wasTrimmed: boolean;
  latestMessageTruncated: boolean;
} {
  // Exclude welcome placeholder and failed error messages from model history
  const validMessages = allMessages.filter(
    (msg) =>
      msg.id !== "welcome-message" &&
      !msg.error &&
      msg.content.trim().length > 0
  );

  if (validMessages.length === 0) {
    return {
      contextMessages: [],
      summary: existingSummary ?? "",
      wasTrimmed: false,
      latestMessageTruncated: false,
    };
  }

  let runningChars = 0;
  const selectedReversed: ContextPayloadMessage[] = [];
  let cutoffIndex = validMessages.length;
  let latestMessageTruncated = false;

  for (let i = validMessages.length - 1; i >= 0; i--) {
    if (selectedReversed.length >= MAX_RECENT_MESSAGES) break;

    const msg = validMessages[i];
    let text = msg.content.trim();

    if (text.length > MAX_SINGLE_MESSAGE_AI_CHARS) {
      if (i === validMessages.length - 1) {
        latestMessageTruncated = true;
      }
      text = `${text.slice(0, MAX_SINGLE_MESSAGE_AI_CHARS)}\n[Message truncated for AI context window]`;
    }

    if (
      selectedReversed.length > 0 &&
      runningChars + text.length > MAX_TOTAL_CONTEXT_CHARS
    ) {
      break;
    }

    selectedReversed.push({ role: msg.role, content: text });
    runningChars += text.length;
    cutoffIndex = i;
  }

  const contextMessages = selectedReversed.reverse();
  const olderMessages = validMessages.slice(0, cutoffIndex);
  const wasTrimmed = olderMessages.length > 0;

  let summary = existingSummary ?? "";
  if (wasTrimmed) {
    const generated = buildLocalConversationSummary(olderMessages);
    if (generated) {
      summary = generated;
    }
  }

  return {
    contextMessages,
    summary,
    wasTrimmed,
    latestMessageTruncated,
  };
}
