import Groq from "groq-sdk";
import { CHATBOT_SYSTEM_PROMPT } from "@/lib/chatbot-system-prompt";
import { createGroqClient, GROQ_MODEL } from "@/lib/groq-client";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestPayload {
  messages: IncomingMessage[];
  summary?: string;
}

const MAX_MESSAGES_IN_PAYLOAD = 20;
const MAX_SINGLE_CONTENT_CHARS = 16000;
const MAX_TOTAL_PAYLOAD_CHARS = 32000;

function jsonError(message: string, status: number, code: string) {
  return Response.json({ error: message, code }, { status });
}

function validatePayload(body: unknown): ChatRequestPayload | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return null;
  }
  if (record.messages.length > MAX_MESSAGES_IN_PAYLOAD) {
    return null;
  }

  let totalChars = 0;
  const validated: IncomingMessage[] = [];

  for (const item of record.messages) {
    if (!item || typeof item !== "object") return null;
    const msg = item as Record<string, unknown>;
    if (msg.role !== "user" && msg.role !== "assistant") return null;
    if (typeof msg.content !== "string") return null;

    const trimmed = msg.content.trim();
    if (!trimmed || trimmed.length > MAX_SINGLE_CONTENT_CHARS) return null;

    totalChars += trimmed.length;
    if (totalChars > MAX_TOTAL_PAYLOAD_CHARS) return null;

    validated.push({ role: msg.role, content: trimmed });
  }

  const last = validated[validated.length - 1];
  if (!last || last.role !== "user") {
    return null;
  }

  const summary =
    typeof record.summary === "string" && record.summary.trim().length <= 1500
      ? record.summary.trim()
      : undefined;

  return { messages: validated, summary };
}

function detectTurnLanguageHint(latestUserMessage: string): string | null {
  if (/[\u0900-\u097F]/.test(latestUserMessage)) {
    return "LANGUAGE RULE FOR THIS REPLY: The customer wrote in Devanagari Hindi. Reply strictly in clear Hindi using Devanagari script.";
  }

  // Common Roman-script Hinglish words (word-boundary check)
  const hinglishPattern =
    /\b(aap|aapka|aapki|aapke|kya|kaise|kaisa|kaisi|kitna|kitne|kitni|kaam|karte|karti|karna|karwana|banwana|banega|banegi|banate|hai|hain|ho|hoon|hum|hamara|hamari|hamare|mein|mai|nahi|nahin|haan|ji|bhi|chahiye|batao|bataye|bataiye|bahar|se|ke|ki|ko|ka|par|aur|ya|kuch|abhi|pehle|baad|waqt|samay|paisa|paise|kharch|lagta|lagti|milega|milegi|sakta|sakti|sakte)\b/i;

  if (hinglishPattern.test(latestUserMessage)) {
    return "LANGUAGE RULE FOR THIS REPLY: The customer wrote in Hinglish (Hindi language written in Roman/ABC letters). You MUST reply in conversational Hinglish — Hindi grammar and vocabulary written in Roman letters (example style: 'Haan ji, hum banquet hall elevation aur decorative domes ka kaam karte hain. Quotation ke liye kripya apna city/state aur lagbhag size share karein.'). Do NOT reply in pure English and do NOT use Devanagari script.";
  }

  return "LANGUAGE RULE FOR THIS REPLY: Match the exact language and script of the customer's latest message (English if written in English).";
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonError(
      "Invalid request format. Please try sending your message again.",
      400,
      "INVALID_JSON"
    );
  }

  const payload = validatePayload(rawBody);
  if (!payload) {
    return jsonError(
      "Your message is empty or exceeds the supported conversation limit. Please shorten your message or clear older chat history.",
      400,
      "INVALID_PAYLOAD"
    );
  }

  let groq: Groq;
  try {
    groq = createGroqClient();
  } catch {
    return jsonError(
      "AI service is temporarily unavailable. Please contact Abhi Creation directly on WhatsApp: +91 91231 35505.",
      503,
      "SERVICE_UNCONFIGURED"
    );
  }

  const systemMessages: { role: "system"; content: string }[] = [
    { role: "system", content: CHATBOT_SYSTEM_PROMPT },
  ];

  if (payload.summary) {
    systemMessages.push({
      role: "system",
      content: `LOCAL CONVERSATION CONTEXT SUMMARY:\n${payload.summary}`,
    });
  }

  const latestUserText = payload.messages[payload.messages.length - 1]?.content ?? "";
  const turnLanguageHint = detectTurnLanguageHint(latestUserText);
  if (turnLanguageHint) {
    systemMessages.push({
      role: "system",
      content: turnLanguageHint,
    });
  }

  try {
    const completionStream = await groq.chat.completions.create(
      {
        model: GROQ_MODEL,
        messages: [...systemMessages, ...payload.messages],
        temperature: 0.5,
        max_completion_tokens: 1024,
        top_p: 1,
        reasoning_effort: "medium",
        stream: true,
        stop: null,
      },
      { signal: request.signal }
    );

    const encoder = new TextEncoder();

    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        let emittedAnyText = false;
        try {
          for await (const chunk of completionStream) {
            if (request.signal.aborted) break;
            const delta = chunk.choices?.[0]?.delta?.content;
            if (typeof delta === "string" && delta.length > 0) {
              emittedAnyText = true;
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ delta })}\n\n`)
              );
            }
          }

          if (!emittedAnyText && !request.signal.aborted) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  error:
                    "No response was generated. You can reach Abhi Creation directly on WhatsApp: +91 91231 35505.",
                })}\n\n`
              )
            );
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (streamError) {
          if (request.signal.aborted) {
            controller.close();
            return;
          }
          const isRateLimit =
            streamError instanceof Groq.APIError && streamError.status === 429;
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                error: isRateLimit
                  ? "Too many requests right now. Please wait a moment or message us on WhatsApp: +91 91231 35505."
                  : "Connection was interrupted while responding. Please try again or contact +91 91231 35505.",
              })}\n\n`
            )
          );
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        }
      },
      cancel() {
        completionStream.controller?.abort();
      },
    });

    return new Response(readable, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    if (request.signal.aborted) {
      return new Response(null, { status: 499 });
    }

    if (err instanceof Groq.APIError) {
      if (err.status === 401 || err.status === 403) {
        return jsonError(
          "AI assistant credentials need attention. Please contact Abhi Creation directly on WhatsApp: +91 91231 35505.",
          401,
          "AUTH_ERROR"
        );
      }
      if (err.status === 429) {
        return jsonError(
          "We are receiving high message volume right now. Please try again in a few seconds or message on WhatsApp: +91 91231 35505.",
          429,
          "RATE_LIMITED"
        );
      }
      if (err.status === 400 || err.status === 413) {
        return jsonError(
          "Your message exceeded the supported AI context size. Please shorten your question or clear older chat history.",
          400,
          "CONTEXT_TOO_LARGE"
        );
      }
      if (err.status && err.status >= 500) {
        return jsonError(
          "The AI service is temporarily busy. Please try again shortly or reach us on WhatsApp: +91 91231 35505.",
          503,
          "PROVIDER_UNAVAILABLE"
        );
      }
    }

    return jsonError(
      "Unable to connect right now. Please try again or contact Abhi Creation on WhatsApp: +91 91231 35505.",
      502,
      "UPSTREAM_ERROR"
    );
  }
}
