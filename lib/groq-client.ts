import Groq from "groq-sdk";

export const GROQ_MODEL = "openai/gpt-oss-20b";

export function createGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("MISSING_GROQ_API_KEY");
  }
  return new Groq({ apiKey });
}
