"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteAgentButton({ agentId }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    await fetch(`/api/agents/${agentId}`, { method: "DELETE" });
    router.push("/dashboard");
    router.refresh();
  }

  if (!confirming) {
    return (
      <button className="btn btn-danger" onClick={() => setConfirming(true)}>
        Delete agent
      </button>
    );
  }

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span style={{ fontSize: 13, color: "var(--text-dim)" }}>Delete for good?</span>
      <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
        {deleting ? "Deleting…" : "Yes, delete"}
      </button>
      <button className="btn btn-outline" onClick={() => setConfirming(false)} disabled={deleting}>
        Cancel
      </button>
    </div>
  );
}
