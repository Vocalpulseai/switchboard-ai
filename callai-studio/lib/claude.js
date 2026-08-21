const API_URL = "https://api.anthropic.com/v1/messages";

/**
 * Sends a conversation to Claude and returns the assistant's reply text.
 * `history` is an array of { role: "user" | "assistant", content: string }.
 */
export async function askClaude({ systemPrompt, history, maxTokens = 400 }) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Add it to your .env.local file — see .env.example."
    );
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6",
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: history,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Claude API error (${res.status}): ${text}`);
  }

  const data = await res.json();
  const textBlock = data.content?.find((block) => block.type === "text");
  return textBlock?.text?.trim() || "Sorry, I didn't catch that — could you say that again?";
}
