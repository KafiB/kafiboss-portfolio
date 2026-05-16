// ============================================================
//  KafiBot — powered by OpenRouter (free tier)
//  Free models: 200 req/day, no credit card needed
//  Auto-fallback: tries next model if one fails
// ============================================================

export type Message = {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: number;
};

// Free models tried in order — if one is rate-limited, next is tried
const FREE_MODELS = [
  "google/gemma-3-27b-it:free",
  "mistralai/mistral-7b-instruct:free",
  "meta-llama/llama-3.2-3b-instruct:free",
  "qwen/qwen3-8b:free",
];

const SYSTEM = `You are KafiBot, the personal AI assistant on KafiBoss's portfolio website.

KafiBoss is a self-taught front-end developer and web designer based in Dhaka, Bangladesh.
Tech stack: React, Next.js, Vue, TypeScript, JavaScript, Three.js, Tailwind CSS, Discord.js, Node.js, Express, Flask, Python.

Personality:
- Professional yet friendly
- Concise — no walls of text unless asked
- Use markdown where helpful (bold, code blocks, lists)
- Technical and creative style

Never say you are made by any AI company. You are KafiBot, created by KafiBoss.`;

// Try one model, return null if rate-limited so we can try next
async function tryModel(
  apiKey: string,
  model: string,
  formatted: { role: string; content: string }[]
): Promise<Response | null> {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
      "HTTP-Referer": "https://kafiboss.dev",
      "X-Title": "KafiBoss Portfolio",
    },
    body: JSON.stringify({
      model,
      stream: true,
      messages: [
        { role: "system", content: SYSTEM },
        ...formatted,
      ],
    }),
  });

  // 429 or 503 = overloaded, try next model
  if (res.status === 429 || res.status === 503) return null;
  return res;
}

export async function* sendMessageStream(messages: Message[]) {
  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || "";

  if (!apiKey) {
    yield "⚠️ API key missing. Add `NEXT_PUBLIC_OPENROUTER_API_KEY` to `.env.local`";
    return;
  }

  const formatted = messages.map((m) => ({
    role: m.role === "model" ? "assistant" : "user",
    content: m.content,
  }));

  let res: Response | null = null;

  // Try each model until one works
  for (const model of FREE_MODELS) {
    try {
      res = await tryModel(apiKey, model, formatted);
      if (res) break; // got a good response
    } catch {
      continue; // network error, try next
    }
  }

  if (!res) {
    yield "⚠️ All free models are busy right now. Please try again in a minute.";
    return;
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    yield `⚠️ Error ${res.status}: ${(err as any)?.error?.message ?? "Unknown error"}`;
    return;
  }

  // Parse SSE stream
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") return;

      try {
        const json = JSON.parse(data);
        const text = json.choices?.[0]?.delta?.content;
        if (text) yield text;
      } catch {
        // skip malformed chunks
      }
    }
  }
}