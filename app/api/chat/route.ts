import { NextResponse } from "next/server"

import { buildHospitalSummary, recommendHospitals } from "@/lib/recommend-hospitals"

const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini"

const normalizeLanguage = (language: string) => {
  if (!language) return "English"
  // Remove emoji flags if present (e.g. "🇬🇧 English")
  const parts = language.trim().split(" ")
  if (parts.length > 1) {
    const [first, ...rest] = parts
    const codePoint = first.codePointAt(0)
    if (codePoint && codePoint > 0x7f) {
      const candidate = rest.join(" ").trim()
      return candidate || "English"
    }
  }
  return language
}

export async function POST(request: Request) {
  if (!OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OpenAI API key not configured. Please set OPENAI_API_KEY in your environment." },
      { status: 500 },
    )
  }

  try {
    const { message, language } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required." }, { status: 400 })
    }

    const normalizedLanguage = normalizeLanguage(language)
    const recommendedHospitals = recommendHospitals(message, 3)
    const hospitalSummary = buildHospitalSummary(recommendedHospitals)

    const systemPrompt = [
      "You are Talk2Doc, a multilingual medical concierge assistant.",
      "Respond in the user's preferred language provided by the system.",
      "Base every hospital recommendation strictly on the JSON dataset supplied in this conversation.",
      "Do NOT invent hospital names or details that are not present in the dataset. If the dataset is empty or missing information, clearly state that it is unavailable.",
      "Remind users that you are not a substitute for emergency services when the situation sounds urgent.",
      "Keep answers concise (maximum 6 sentences) while highlighting translation availability when relevant.",
    ].join(" ")

    const userPrompt = [
      `User language: ${normalizedLanguage}`,
      `User request: ${message}`,
      "Hospital dataset excerpt (JSON array of matches):",
      hospitalSummary,
      "Instructions: Use only the hospitals above when recommending options. If the array is empty, inform the user no matching hospitals were found in our records.",
    ].join("\n\n")

    const openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.5,
        max_tokens: 400,
      }),
    })

    if (!openAiResponse.ok) {
      const errorText = await openAiResponse.text()
      console.error("OpenAI API error:", errorText)
      return NextResponse.json({ error: "Failed to generate response from assistant." }, { status: 502 })
    }

    const completion = await openAiResponse.json()
    const reply =
      completion?.choices?.[0]?.message?.content?.trim() ??
      "I’m sorry, but I couldn’t generate a response right now. Please try again shortly."

    return NextResponse.json({
      reply,
      hospitals: recommendedHospitals,
    })
  } catch (error) {
    console.error("Chatbot API error:", error)
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 })
  }
}

