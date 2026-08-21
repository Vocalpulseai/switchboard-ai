import { notFound } from "next/navigation";
import { getAgent } from "@/lib/db";
import AgentForm from "@/components/AgentForm";
import ChatPreview from "@/components/ChatPreview";
import CopyBlock from "@/components/CopyBlock";
import DeleteAgentButton from "@/components/DeleteAgentButton";

export const dynamic = "force-dynamic";

export default function AgentPage({ params }) {
  const agent = getAgent(params.id);
  if (!agent) notFound();

  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const embedSnippet = `<script src="${base}/widget.js" data-agent-id="${agent.id}" defer></script>`;
  const webhookUrl = `${base}/api/voice?agentId=${agent.id}`;

  return (
    <main className="shell" style={{ paddingTop: 48, paddingBottom: 100 }}>
      <p className="eyebrow">Patch panel</p>
      <h1 style={{ fontSize: 28, marginTop: 8 }}>{agent.name}</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28, marginTop: 32, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <AgentForm mode="edit" agent={agent} />

          <div className="card">
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>Chat widget embed</h3>
            <p className="field-hint" style={{ marginBottom: 10 }}>
              Paste this before {"</body>"} on any site. It shows a chat bubble that talks to this agent.
            </p>
            <CopyBlock text={embedSnippet} />
          </div>

          <div className="card">
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>Phone call webhook</h3>
            <p className="field-hint" style={{ marginBottom: 10 }}>
              In the Twilio console, open your phone number and set "A call comes in" to
              this URL (Webhook, HTTP POST):
            </p>
            <CopyBlock text={webhookUrl} />
            <p className="field-hint" style={{ marginTop: 10 }}>
              Testing locally? Run <code>ngrok http 3000</code> and use that https URL as
              your base instead of localhost.
            </p>
          </div>

          <div className="card" style={{ borderColor: "var(--danger)" }}>
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>Danger zone</h3>
            <DeleteAgentButton agentId={agent.id} />
          </div>
        </div>

        <div style={{ position: "sticky", top: 24 }}>
          <h3 style={{ fontSize: 15, marginBottom: 10 }}>Try it</h3>
          <ChatPreview agentId={agent.id} greeting={agent.greeting} />
        </div>
      </div>
    </main>
  );
}
