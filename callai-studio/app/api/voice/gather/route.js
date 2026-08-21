import twilio from "twilio";
import { getAgent } from "@/lib/db";
import { askClaude } from "@/lib/claude";
import { appendTurn, endSession } from "@/lib/callSessions";

const { VoiceResponse } = twilio.twiml;

export async function POST(req) {
  const url = new URL(req.url);
  const agentId = url.searchParams.get("agentId");
  const form = await req.formData();
  const callSid = form.get("CallSid");
  const speechResult = form.get("SpeechResult");

  const agent = agentId ? getAgent(agentId) : null;
  const twiml = new VoiceResponse();

  if (!agent) {
    twiml.say("Something went wrong on our end. Goodbye.");
    twiml.hangup();
    return xmlResponse(twiml);
  }

  if (!speechResult) {
    twiml.say({ voice: agent.voice }, "I didn't catch that. Thanks for calling — goodbye.");
    twiml.hangup();
    if (callSid) endSession(callSid);
    return xmlResponse(twiml);
  }

  const lower = speechResult.toLowerCase();
  const wantsToEnd = ["bye", "goodbye", "that's all", "hang up", "no thanks"].some((phrase) =>
    lower.includes(phrase)
  );

  const history = appendTurn(callSid, "user", speechResult);

  try {
    const reply = await askClaude({ systemPrompt: agent.systemPrompt, history });
    appendTurn(callSid, "assistant", reply);

    if (wantsToEnd) {
      twiml.say({ voice: agent.voice }, reply);
      twiml.hangup();
      endSession(callSid);
      return xmlResponse(twiml);
    }

    const gather = twiml.gather({
      input: "speech",
      action: `/api/voice/gather?agentId=${agent.id}`,
      method: "POST",
      speechTimeout: "auto",
    });
    gather.say({ voice: agent.voice }, reply);

    // No further input -> end the call gracefully instead of hanging silently.
    twiml.say({ voice: agent.voice }, "Thanks for calling. Goodbye!");
    twiml.hangup();
    endSession(callSid);
  } catch (err) {
    twiml.say({ voice: agent.voice }, "I'm having trouble thinking right now. Please try again later.");
    twiml.hangup();
    endSession(callSid);
  }

  return xmlResponse(twiml);
}

function xmlResponse(twiml) {
  return new Response(twiml.toString(), {
    headers: { "Content-Type": "text/xml" },
  });
}
