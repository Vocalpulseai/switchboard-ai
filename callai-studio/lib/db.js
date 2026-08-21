import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

const DATA_FILE = path.join(process.cwd(), "data", "agents.json");

function readAll() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw || "[]");
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

function writeAll(agents) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(agents, null, 2));
}

export function listAgents() {
  return readAll().sort((a, b) => b.createdAt - a.createdAt);
}

export function getAgent(id) {
  return readAll().find((a) => a.id === id) || null;
}

export function createAgent(input) {
  const agents = readAll();
  const agent = {
    id: randomUUID(),
    name: input.name?.trim() || "Untitled agent",
    description: input.description?.trim() || "",
    systemPrompt:
      input.systemPrompt?.trim() ||
      "You are a helpful, friendly assistant for this business. Keep replies short and natural, as if speaking on the phone or in a chat window.",
    greeting: input.greeting?.trim() || "Hi! Thanks for reaching out — how can I help you today?",
    chatEnabled: input.chatEnabled !== false,
    voiceEnabled: input.voiceEnabled !== false,
    voice: input.voice || "Polly.Joanna-Neural",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  agents.push(agent);
  writeAll(agents);
  return agent;
}

export function updateAgent(id, updates) {
  const agents = readAll();
  const idx = agents.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  agents[idx] = {
    ...agents[idx],
    ...updates,
    id: agents[idx].id,
    createdAt: agents[idx].createdAt,
    updatedAt: Date.now(),
  };
  writeAll(agents);
  return agents[idx];
}

export function deleteAgent(id) {
  const agents = readAll();
  const next = agents.filter((a) => a.id !== id);
  writeAll(next);
  return next.length !== agents.length;
}
