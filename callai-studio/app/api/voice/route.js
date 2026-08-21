import twilio from "twilio";
import { getAgent } from "@/lib/db";
import { endSession } from "@/lib/callSessions";

const { VoiceResponse } = twilio.twiml;

// Point a Twilio phone number's "A call comes in" webhook at:
//   https://YOUR_DOMAIN/api/voice?agentId=AGENT_ID
export async function POST(req) {
  const url = new URL(req.url);
  const agentId = url.searchParams.get("agentId");
  const form = await req.formData();
  const callSid = form.get("CallSid");

  const agent = agentId ? getAgent(agentId) : null;
  const twiml = new VoiceResponse();

  if (!agent || !agent.voiceEnabled) {
    twiml.say("Sorry, this number isn't connected to an active agent yet. Goodbye.");
    twiml.hangup();
    return xmlResponse(twiml);
  }

  if (callSid) endSession(callSid);

  const gather = twiml.gather({
    input: "speech",
    action: `/api/voice/gather?agentId=${agent.id}`,
    method: "POST",
    speechTimeout: "auto",
  });
  gather.say({ voice: agent.voice }, agent.greeting);

  // If the caller says nothing at all, try once more before hanging up.
  twiml.redirect(`/api/voice?agentId=${agent.id}`);

  return xmlResponse(twiml);
}

function xmlResponse(twiml) {
  return new Response(twiml.toString(), {
    headers: { "Content-Type": "text/xml" },
  });
}
