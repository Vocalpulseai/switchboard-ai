import Link from "next/link";

export default function Home() {
  return (
    <main className="shell" style={{ paddingBottom: 100 }}>
      {/* HERO */}
      <section style={{ paddingTop: 64, paddingBottom: 40 }}>
        <p className="eyebrow" style={{ marginBottom: 14 }}>
          01 — CHAT &nbsp;·&nbsp; 02 — PHONE &nbsp;·&nbsp; PATCHED INTO ONE AGENT
        </p>
        <h1 style={{ fontSize: "clamp(34px, 5vw, 56px)", lineHeight: 1.05, maxWidth: 760 }}>
          One agent. Patched into your website and your phone number.
        </h1>
        <p style={{ color: "var(--text-dim)", fontSize: 18, maxWidth: 560, marginTop: 20, lineHeight: 1.6 }}>
          Write a system prompt once. Switchboard answers chat widget messages and
          real inbound phone calls with it — no subscription, no per-seat pricing.
          You bring your own Anthropic and Twilio keys and pay those bills directly.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
          <Link href="/dashboard/agents/new" className="btn btn-amber">
            Build your first agent
          </Link>
          <Link href="/dashboard" className="btn btn-outline">
            View dashboard
          </Link>
        </div>
      </section>

      {/* PATCHBAY DIAGRAM */}
      <section className="card" style={{ padding: 32, marginTop: 12 }}>
        <PatchbayDiagram />
      </section>

      {/* FEATURES */}
      <section style={{ marginTop: 80 }}>
        <p className="eyebrow">What's on the panel</p>
        <h2 style={{ fontSize: 30, marginTop: 10, marginBottom: 36 }}>
          Everything a call-center-in-a-box needs, without the markup
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          <Feature
            title="Unlimited agents"
            body="Spin up one agent per client, product line, or department. Storage is just JSON on disk — swap in a real database whenever you outgrow it."
          />
          <Feature
            title="Embeddable chat widget"
            body="Drop a single <script> tag on any site. It talks to your agent's system prompt through your own Claude API key."
          />
          <Feature
            title="Real inbound calls"
            body="Point a Twilio number's webhook at your agent. Callers speak, Twilio transcribes, Claude answers, Twilio speaks it back — looped until they hang up."
          />
          <Feature
            title="Editable personality"
            body="Every agent has its own system prompt, greeting line, and voice. Change tone, scope, or business info in seconds."
          />
          <Feature
            title="No resale markup"
            body="Call AI Studio and similar tools charge a subscription on top of the AI and telephony costs. Here you pay Anthropic and Twilio directly, at their rates."
          />
          <Feature
            title="Yours to run"
            body="It's a normal Next.js app. Deploy it to Vercel, Render, or your own server — there's no vendor lock-in."
          />
        </div>
      </section>

      {/* COST TRANSPARENCY */}
      <section className="card" style={{ marginTop: 80, padding: 28 }}>
        <p className="eyebrow">Honest math</p>
        <h2 style={{ fontSize: 24, marginTop: 10 }}>What this actually costs</h2>
        <p style={{ color: "var(--text-dim)", lineHeight: 1.7, marginTop: 12, maxWidth: 640 }}>
          The software itself is free and open for you to run. Two things still cost
          real money, because they're infrastructure this app calls out to:
          Anthropic's API (a few cents per conversation) and, if you want phone
          calls, a Twilio phone number plus per-minute call charges. There's no
          third fee layered on top for using this dashboard.
        </p>
      </section>
    </main>
  );
}

function Feature({ title, body }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: 17, marginBottom: 8 }}>{title}</h3>
      <p style={{ color: "var(--text-dim)", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{body}</p>
    </div>
  );
}

function PatchbayDiagram() {
  return (
    <svg viewBox="0 0 700 220" width="100%" role="img" aria-label="Diagram showing website chat and phone calls both patched into one AI agent">
      <style>{`
        .cable {
          fill: none;
          stroke: var(--wire);
          stroke-width: 2;
          stroke-dasharray: 6 6;
          animation: dash 3s linear infinite;
        }
        @keyframes dash {
          to { stroke-dashoffset: -120; }
        }
        .node-label {
          font-family: var(--font-mono);
          font-size: 12px;
          fill: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .node-title {
          font-family: var(--font-body);
          font-weight: 600;
          font-size: 14px;
          fill: var(--text);
        }
      `}</style>

      {/* cables */}
      <path className="cable" d="M 140 60 C 260 60, 260 110, 350 110" />
      <path className="cable" d="M 140 170 C 260 170, 260 110, 350 110" />

      {/* left jack: website */}
      <circle cx="120" cy="60" r="10" fill="var(--amber)" />
      <text x="145" y="47" className="node-label">Channel</text>
      <text x="145" y="65" className="node-title">Website chat</text>

      {/* left jack: phone */}
      <circle cx="120" cy="170" r="10" fill="var(--amber)" />
      <text x="145" y="157" className="node-label">Channel</text>
      <text x="145" y="175" className="node-title">Phone number</text>

      {/* center jack: agent */}
      <circle cx="365" cy="110" r="14" fill="var(--ink)" stroke="var(--amber)" strokeWidth="2" />
      <circle cx="365" cy="110" r="5" fill="var(--amber)" />
      <text x="390" y="98" className="node-label">Your agent</text>
      <text x="390" y="118" className="node-title">One system prompt</text>
    </svg>
  );
}
