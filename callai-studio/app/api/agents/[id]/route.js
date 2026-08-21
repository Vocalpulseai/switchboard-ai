import { NextResponse } from "next/server";
import { getAgent, updateAgent, deleteAgent } from "@/lib/db";

export async function GET(_req, { params }) {
  const agent = getAgent(params.id);
  if (!agent) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(agent);
}

export async function PUT(req, { params }) {
  const body = await req.json();
  const agent = updateAgent(params.id, body);
  if (!agent) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(agent);
}

export async function DELETE(_req, { params }) {
  const ok = deleteAgent(params.id);
  if (!ok) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
