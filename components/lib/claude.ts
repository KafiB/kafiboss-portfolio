// ============================================================
//  KafiBot client — calls /api/chat (our own Next.js route)
//  API key stays on server, never exposed to browser
// ============================================================

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
};

export async function* sendMessageStream(messages: Message[]) {
  // Format for Anthropic API
  const formatted = messages.map((m) => ({
    role: m.role === "user" ? "user" : "assistant",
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
    yield "⚠️ Network error. Please check your connection.";
    return;
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = (err as any)?.error?.message ?? `Error ${res.status}`;
    yield `⚠️ ${msg}`;
    return;
  }

  // Parse SSE stream from our API route
  const reader  = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer    = "";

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
        if (
          json.type === "content_block_delta" &&
          json.delta?.type === "text_delta"
        ) {
          yield json.delta.text as string;
        }
      } catch {
        // skip malformed chunks
      }
    }
  }
}