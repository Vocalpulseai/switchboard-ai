"use client";

import { useState } from "react";

export default function ChatPreview({ agentId, greeting }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const next = [...messages, { role: "user", content: input }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ agentId, messages: next }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply || data.error }]);
    } catch (err) {
      setMessages([...next, { role: "assistant", content: "Could not reach the agent." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column", height: 380 }}>
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              background: m.role === "user" ? "var(--wire)" : "var(--ink-soft)",
              color: m.role === "user" ? "#06211c" : "var(--text)",
              padding: "8px 12px",
              borderRadius: 12,
              maxWidth: "80%",
              fontSize: 14,
              lineHeight: 1.5,
            }}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: "flex-start", color: "var(--text-dim)", fontSize: 13 }}>thinking…</div>
        )}
      </div>
      <form onSubmit={send} style={{ display: "flex", borderTop: "1px solid var(--surface-line)" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try the agent…"
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            padding: "12px 14px",
            color: "var(--text)",
            fontFamily: "var(--font-body)",
            fontSize: 14,
          }}
        />
        <button type="submit" className="btn btn-amber" style={{ margin: 6, borderRadius: 8 }} disabled={loading}>
          Send
        </button>
      </form>
    </div>
  );
}
