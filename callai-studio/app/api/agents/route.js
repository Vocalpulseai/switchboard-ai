import { NextResponse } from "next/server";
import { listAgents, createAgent } from "@/lib/db";

export async function GET() {
  return NextResponse.json(listAgents());
}

export async function POST(req) {
  const body = await req.json();
  if (!body.name) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }
  const agent = createAgent(body);
  return NextResponse.json(agent, { status: 201 });
}
