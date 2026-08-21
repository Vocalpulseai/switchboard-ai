import AgentForm from "@/components/AgentForm";

export default function NewAgentPage() {
  return (
    <main className="shell" style={{ paddingTop: 48, paddingBottom: 100, maxWidth: 640 }}>
      <p className="eyebrow">New patch</p>
      <h1 style={{ fontSize: 28, marginTop: 8, marginBottom: 28 }}>Build an agent</h1>
      <AgentForm mode="create" />
    </main>
  );
}
