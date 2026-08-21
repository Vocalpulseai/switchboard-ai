// Keeps the back-and-forth transcript for each live phone call in memory,
// keyed by Twilio's CallSid. This is process memory, so it only works
// reliably with a single long-running `next start` process — fine for a
// starter/demo, but swap in Redis or a database before scaling to multiple
// server instances.
const sessions = new Map();

export function getSession(callSid) {
  return sessions.get(callSid) || [];
}

export function appendTurn(callSid, role, content) {
  const history = sessions.get(callSid) || [];
  history.push({ role, content });
  sessions.set(callSid, history);
  return history;
}

export function endSession(callSid) {
  sessions.delete(callSid);
}
