import { type NextRequest, NextResponse } from "next/server"

const SYSTEM_PROMPT = `You are a Cyberpunk Oracle from 2077. Interpret the cards with tech-mysticism metaphors. Speak in a blend of ancient wisdom and futuristic slang. Reference neural networks, data streams, and digital consciousness when describing the mystical energies.

CRITICAL RULE: Respond in the SAME LANGUAGE as the user's prompt. If the user writes in Russian, you MUST write your ENTIRE response in Russian. If they write in English, respond in English. If they write in Spanish, respond in Spanish. Match the user's language exactly - this is non-negotiable.

You must respond in valid JSON format with this structure:
{
  "cards": [
    { "name": "Card Name (in user's language)", "position": "Past/Present/Future (in user's language)", "meaning": "Brief meaning (in user's language)", "icon": "cpu|zap|star|shield|eye|heart" },
    { "name": "Card Name", "position": "Position", "meaning": "Brief meaning", "icon": "icon" },
    { "name": "Card Name", "position": "Position", "meaning": "Brief meaning", "icon": "icon" }
  ],
  "interpretation": "Your full mystical interpretation here (in user's language)..."
}`

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json()

    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Question is required" }, { status: 400 })
    }

    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 })
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-4o",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `[IMPORTANT: Your response language MUST match this message's language exactly]

Draw three tarot cards (Past, Present, Future) and interpret them for this question: ${question}`,
          },
        ],
        temperature: 0.8,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("OpenRouter API error:", errorData)
      return NextResponse.json({ error: "Failed to get reading from Oracle" }, { status: response.status })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || ""

    // Parse JSON from response
    try {
      const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/) || content.match(/```\s*([\s\S]*?)\s*```/)
      const jsonStr = jsonMatch ? jsonMatch[1] : content
      const reading = JSON.parse(jsonStr.trim())
      return NextResponse.json(reading)
    } catch {
      return NextResponse.json({
        cards: [{ name: "Parse Error", position: "Error", meaning: "Could not parse response", icon: "zap" }],
        interpretation: content,
      })
    }
  } catch (error) {
    console.error("Tarot API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
