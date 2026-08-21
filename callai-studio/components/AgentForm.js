"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const VOICE_OPTIONS = [
  { value: "Polly.Joanna-Neural", label: "Joanna (US, warm)" },
  { value: "Polly.Matthew-Neural", label: "Matthew (US, calm)" },
  { value: "Polly.Amy-Neural", label: "Amy (UK, clear)" },
  { value: "Polly.Arthur-Neural", label: "Arthur (UK, formal)" },
];

export default function AgentForm({ mode, agent }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: agent?.name || "",
    description: agent?.description || "",
    systemPrompt: agent?.systemPrompt || "",
    greeting: agent?.greeting || "",
    chatEnabled: agent?.chatEnabled ?? true,
    voiceEnabled: agent?.voiceEnabled ?? true,
    voice: agent?.voice || VOICE_OPTIONS[0].value,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const url = mode === "create" ? "/api/agents" : `/api/agents/${agent.id}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Save failed");
      const saved = await res.json();
      router.push(`/dashboard/agents/${saved.id}`);
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: 28 }}>
      <div className="field">
        <label htmlFor="name">Agent name</label>
        <input
          id="name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="e.g. Front Desk Assistant"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="description">Short description</label>
        <input
          id="description"
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="What this agent is for (shown only to you)"
        />
      </div>

      <div className="field">
        <label htmlFor="systemPrompt">System prompt</label>
        <textarea
          id="systemPrompt"
          value={form.systemPrompt}
          onChange={(e) => update("systemPrompt", e.target.value)}
          placeholder="You are the front desk assistant for Acme Dental. Answer questions about hours, services, and booking. Keep answers under three sentences..."
          required
        />
        <span className="field-hint">This defines the agent's knowledge, tone, and boundaries on every channel.</span>
      </div>

      <div className="field">
        <label htmlFor="greeting">Opening line</label>
        <input
          id="greeting"
          value={form.greeting}
          onChange={(e) => update("greeting", e.target.value)}
          placeholder="Thanks for calling Acme Dental — how can I help?"
          required
        />
        <span className="field-hint">Said first on a phone call, and shown first in the chat widget.</span>
      </div>

      <div className="field">
        <label htmlFor="voice">Call voice</label>
        <select id="voice" value={form.voice} onChange={(e) => update("voice", e.target.value)}>
          {VOICE_OPTIONS.map((v) => (
            <option key={v.value} value={v.value}>
              {v.label}
            </option>
          ))}
        </select>
      </div>

      <div className="toggle-row">
        <div>
          <strong style={{ fontSize: 14 }}>Chat widget</strong>
          <p className="field-hint" style={{ margin: 0 }}>Answer messages from the embeddable widget</p>
        </div>
        <Switch checked={form.chatEnabled} onChange={(v) => update("chatEnabled", v)} />
      </div>
      <div className="toggle-row">
        <div>
          <strong style={{ fontSize: 14 }}>Phone calls</strong>
          <p className="field-hint" style={{ margin: 0 }}>Answer calls routed from a Twilio number</p>
        </div>
        <Switch checked={form.voiceEnabled} onChange={(v) => update("voiceEnabled", v)} />
      </div>

      {error && (
        <p style={{ color: "var(--danger)", fontSize: 13, marginTop: 16 }}>{error}</p>
      )}

      <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
        <button type="submit" className="btn btn-amber" disabled={saving}>
          {saving ? "Saving…" : mode === "create" ? "Create agent" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

function Switch({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        width: 42,
        height: 24,
        borderRadius: 999,
        border: "1px solid var(--surface-line)",
        background: checked ? "var(--wire)" : "var(--ink-soft)",
        position: "relative",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 2,
          left: checked ? 20 : 2,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "var(--paper)",
          transition: "left 0.15s ease",
        }}
      />
    </button>
  );
}
