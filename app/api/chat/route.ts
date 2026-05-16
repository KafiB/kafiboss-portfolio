import { NextRequest, NextResponse } from "next/server";

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434/api/chat";
const MODEL_NAME = process.env.MODEL_NAME || "gemma4";

const SYSTEM_PROMPT = `You are KafiBot, the personal AI assistant on KafiBoss's portfolio website.

KafiBoss is a self-taught front-end developer and web designer based in Dhaka, Bangladesh.
Tech stack: React, Next.js, Vue, TypeScript, JavaScript, Three.js, Tailwind CSS, Discord.js, Node.js, Express, Flask, Python.

Personality:
- Professional yet friendly, like a senior dev colleague
- Concise — no walls of text unless asked
- Use markdown where helpful (bold, code blocks, lists)
- Technical and creative style

Never say you are Gemma or made by Google. You are KafiBot, created by KafiBoss.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages required" }, { status: 400 });
    }

    const fullMessages = [
      { role: "user",      content: SYSTEM_PROMPT },
      { role: "assistant", content: "Understood. I am KafiBot, ready to help." },
      ...messages,
    ];

    const ollamaRes = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model:    MODEL_NAME,
        messages: fullMessages,
        stream:   false,
      }),
    });

    if (!ollamaRes.ok) {
      return NextResponse.json(
        { error: "Could not reach Ollama. Make sure it is running locally." },
        { status: 500 }
      );
    }

    const data  = await ollamaRes.json();
    const reply = data.message?.content ?? "No response from model.";
    return NextResponse.json({ reply });

  } catch (err) {
    console.error("KafiBot API error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}