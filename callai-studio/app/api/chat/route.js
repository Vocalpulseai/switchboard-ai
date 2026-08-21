import { NextResponse } from "next/server";
import { getAgent } from "@/lib/db";
import { askClaude } from "@/lib/claude";

// CORS: the chat widget is meant to be embedded on other sites, so allow
// cross-origin requests to this one endpoint.
function withCors(res) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 204 }));
}

export async function POST(req) {
  const { agentId, messages } = await req.json();

  const agent = getAgent(agentId);
  if (!agent) {
    return withCors(NextResponse.json({ error: "Unknown agent" }, { status: 404 }));
  }
  if (!agent.chatEnabled) {
    return withCors(
      NextResponse.json({ error: "Chat is turned off for this agent" }, { status: 403 })
    );
  }

  try {
    const reply = await askClaude({
      systemPrompt: agent.systemPrompt,
      history: messages,
    });
    return withCors(NextResponse.json({ reply }));
  } catch (err) {
    return withCors(NextResponse.json({ error: err.message }, { status: 500 }));
  }
}
