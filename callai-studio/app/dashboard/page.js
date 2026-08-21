import Link from "next/link";
import { listAgents } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function Dashboard() {
  const agents = listAgents();

  return (
    <main className="shell" style={{ paddingTop: 48, paddingBottom: 100 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <p className="eyebrow">Panel</p>
          <h1 style={{ fontSize: 30, marginTop: 8 }}>Your agents</h1>
        </div>
        <Link href="/dashboard/agents/new" className="btn btn-amber">
          + New agent
        </Link>
      </div>

      {agents.length === 0 ? (
        <div className="card" style={{ marginTop: 32, textAlign: "center", padding: 48 }}>
          <h3 style={{ marginBottom: 8 }}>No agents patched in yet</h3>
          <p style={{ color: "var(--text-dim)", marginBottom: 20 }}>
            Create one to get a chat embed snippet and a phone webhook URL.
          </p>
          <Link href="/dashboard/agents/new" className="btn btn-amber">
            Build your first agent
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 18,
            marginTop: 32,
          }}
        >
          {agents.map((agent) => (
            <Link
              key={agent.id}
              href={`/dashboard/agents/${agent.id}`}
              className="card"
              style={{ textDecoration: "none", display: "block" }}
            >
              <h3 style={{ fontSize: 17, marginBottom: 6 }}>{agent.name}</h3>
              <p style={{ color: "var(--text-dim)", fontSize: 13, minHeight: 36, lineHeight: 1.5 }}>
                {agent.description || "No description yet."}
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <Badge on={agent.chatEnabled} label="Chat" />
                <Badge on={agent.voiceEnabled} label="Phone" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

function Badge({ on, label }) {
  return (
    <span
      className="mono"
      style={{
        fontSize: 11,
        padding: "3px 8px",
        borderRadius: 999,
        border: `1px solid ${on ? "var(--wire)" : "var(--surface-line)"}`,
        color: on ? "var(--wire)" : "var(--text-dim)",
      }}
    >
      {label} {on ? "ON" : "OFF"}
    </span>
  );
}
