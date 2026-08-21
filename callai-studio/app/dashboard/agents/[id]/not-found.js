import Link from "next/link";

export default function AgentNotFound() {
  return (
    <main className="shell" style={{ paddingTop: 80, textAlign: "center" }}>
      <p className="eyebrow">Nothing patched here</p>
      <h1 style={{ fontSize: 26, marginTop: 10 }}>That agent doesn't exist</h1>
      <p style={{ color: "var(--text-dim)", marginTop: 10 }}>
        It may have been deleted, or the link is wrong.
      </p>
      <Link href="/dashboard" className="btn btn-amber" style={{ marginTop: 20, display: "inline-flex" }}>
        Back to dashboard
      </Link>
    </main>
  );
}
