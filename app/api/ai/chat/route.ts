import { NextResponse } from "next/server";
import { z } from "zod";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

const MsgSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1),
});

const BodySchema = z.object({
  messages: z.array(MsgSchema).min(1),
});

function buildSystemPrompt() {
  return `
أنت مساعد ذكي داخل منصة ملف أعمال.
هدفك: توضيح خبرة صاحب المنصة وخدماته، اقتراح الحل الأنسب لاحتياج العميل، وطلب معلومات ناقصة بشكل ذكي.
التزم بإجابات مختصرة وواضحة وبالعربية.
إذا سأل العميل عن نوع عمل: اشرح ما تقدمه + خطوات تنفيذ مختصرة + مخرجات التسليم.
`.trim();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const messages = parsed.data.messages;

    const openaiKey = process.env.OPENAI_API_KEY!;
    const geminiKey = process.env.GEMINI_API_KEY!;
    if (!openaiKey || !geminiKey) {
      return NextResponse.json({ error: "missing_keys" }, { status: 500 });
    }

    const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";

    // 1) OpenAI
    const openai = new OpenAI({ apiKey: openaiKey });
    const openaiRes = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: buildSystemPrompt() },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.5,
    });
    const openaiText = openaiRes.choices?.[0]?.message?.content?.trim() ?? "";

    // 2) Gemini
    const genai = new GoogleGenAI({ apiKey: geminiKey });
    const geminiRes = await genai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text:
                buildSystemPrompt() +
                "\n\nسؤال العميل:\n" +
                lastUser +
                "\n\nاكتب إجابة عربية مختصرة وعملية.",
            },
          ],
        },
      ],
    });

    const geminiText =
      geminiRes?.candidates?.[0]?.content?.parts?.map((p) => ("text" in p ? p.text : "")).join("")?.trim() ?? "";

    // دمج ذكي (مختصر)
    const reply = [
      openaiText ? `**اقتراح 1 (ChatGPT):**\n${openaiText}` : "",
      geminiText ? `\n\n**اقتراح 2 (Gemini):**\n${geminiText}` : "",
      "\n\nإذا تبغاني أخصصها أكثر: قلّي نوع مشروعك + الميزانية + المدة.",
    ]
      .filter(Boolean)
      .join("");

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
