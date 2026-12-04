import { createGroqClient, GROQ_MODEL } from "@/lib/groq-client";

export interface GeneratedMediaMeta {
  titleEn: string;
  titleHinglish: string;
  captionEn: string;
  captionHinglish: string;
  altEn: string;
  altHinglish: string;
}

function buildFallbackMeta(
  section: string,
  filename: string
): GeneratedMediaMeta {
  const cleanName = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\d{10,}/g, "")
    .trim();

  const subject = cleanName.length > 2 ? cleanName : "Architectural Fiber Work";

  if (section === "video") {
    return {
      titleEn: `Work Showcase: ${subject}`,
      titleHinglish: `Kaam ka Demo: ${subject}`,
      captionEn: `Site and decorative architectural fiber work showcase — ${subject}`,
      captionHinglish: `Site aur decorative fiber work ka showcase — ${subject}`,
      altEn: `Architectural fiber work video showcase by Abhi Creation Fiber Work`,
      altHinglish: `Abhi Creation Fiber Work ka site showcase video`,
    };
  }

  return {
    titleEn: subject,
    titleHinglish: subject,
    captionEn: `${subject} — Abhi Creation Fiber Work`,
    captionHinglish: `${subject} — Abhi Creation Fiber Work`,
    altEn: `${subject} architectural fiber and decorative work by Abhi Creation Fiber Work, Sheikhpura, Bihar`,
    altHinglish: `Abhi Creation Fiber Work, Sheikhpura Bihar dwara ${subject} decorative fiber work`,
  };
}

export async function generateMediaMetadata(params: {
  section: string;
  filename: string;
}): Promise<GeneratedMediaMeta> {
  const fallback = buildFallbackMeta(params.section, params.filename);

  try {
    const client = createGroqClient();
    const prompt = `You are generating concise, SEO-friendly metadata for Abhi Creation Fiber Work (Sheikhpura, Bihar — architectural & FRP decorative fiber work for banquet halls, marriage halls, domes, chhatris, arches, pillars, relief panels).

Section: ${params.section}
Uploaded filename: ${params.filename}

Return ONLY valid JSON with these exact 6 string keys:
{
  "titleEn": "short 3-6 word English title",
  "titleHinglish": "short 3-6 word Hinglish title in Roman script",
  "captionEn": "1 short English caption (6-12 words)",
  "captionHinglish": "1 short Hinglish caption in Roman script (6-12 words)",
  "altEn": "descriptive English alt text for SEO (10-16 words)",
  "altHinglish": "descriptive Hinglish alt text in Roman script (10-16 words)"
}

Rules:
- Hinglish MUST be in Roman script (never Devanagari).
- Keep it natural, professional, and relevant to fiber/FRP/banquet/marriage hall work.`;

    const completion = await client.chat.completions.create({
      model: GROQ_MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 300,
    });

    const raw = completion.choices[0]?.message?.content?.trim() || "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return fallback;

    const parsed = JSON.parse(jsonMatch[0]) as Partial<GeneratedMediaMeta>;
    return {
      titleEn: parsed.titleEn?.trim() || fallback.titleEn,
      titleHinglish: parsed.titleHinglish?.trim() || fallback.titleHinglish,
      captionEn: parsed.captionEn?.trim() || fallback.captionEn,
      captionHinglish: parsed.captionHinglish?.trim() || fallback.captionHinglish,
      altEn: parsed.altEn?.trim() || fallback.altEn,
      altHinglish: parsed.altHinglish?.trim() || fallback.altHinglish,
    };
  } catch {
    return fallback;
  }
}
