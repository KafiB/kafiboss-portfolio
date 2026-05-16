// ============================================================
//  KafiBot client — calls /api/chat (our own Next.js route)
//  Backend talks to local Ollama running Gemma 4
//  No API key needed — 100% free, runs on your PC
// ============================================================

export type Message = {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: number;
};

export async function* sendMessageStream(messages: Message[]) {
  // Format for our API route
  const formatted = messages.map((m) => ({
    role: m.role === "model" ? "assistant" : "user",
    content: m.content,
  }));

  let res: Response;
  try {
    res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: formatted }),
    });
  } catch {
    yield "⚠️ Cannot connect. Make sure Ollama is running: open terminal and type `ollama serve`";
    return;
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    yield `⚠️ ${(err as any)?.error ?? `Error ${res.status}`}`;
    return;
  }

  const data = await res.json();
  // Ollama returns full reply at once (not streaming) — yield it all
  if (data.reply) {
    yield data.reply;
  } else if (data.error) {
    yield `⚠️ ${data.error}`;
  }
}