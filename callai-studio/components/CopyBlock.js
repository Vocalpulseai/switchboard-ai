"use client";

import { useState } from "react";

export default function CopyBlock({ text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable — user can still select the text manually
    }
  }

  return (
    <div style={{ position: "relative" }}>
      <pre className="code-block" style={{ margin: 0 }}>
        {text}
      </pre>
      <button
        type="button"
        onClick={copy}
        className="btn btn-outline"
        style={{ position: "absolute", top: 10, right: 10, padding: "4px 10px", fontSize: 12 }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
