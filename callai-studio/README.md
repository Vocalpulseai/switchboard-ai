# Switchboard

A free, self-hosted starter for building AI **chat widget** and **phone call**
agents — the same category of product as Call AI Studio, Vapi, or Bland AI,
but as code you own and run yourself instead of a paid subscription.

You write a system prompt once per agent. Switchboard uses it to answer:

- messages from an embeddable chat widget (`<script src="…/widget.js">`)
- real inbound phone calls, via a Twilio webhook + Claude

## What's actually free vs. what costs money

The app itself — the dashboard, the agent builder, the chat widget, the
call-handling logic — is free and yours to run. Two things it *calls out to*
are not free, because they're infrastructure run by other companies:

| Piece | Who charges | Typical cost |
|---|---|---|
| AI replies | Anthropic (Claude API) | Fractions of a cent to a few cents per message |
| Phone number + call minutes | Twilio | A monthly number fee + per-minute call rate; new accounts get a small free trial credit |

There is no third markup on top of those — you use your own API keys and
pay Anthropic/Twilio directly at their published rates.

## Setup

```bash
npm install
cp .env.example .env.local
# then fill in .env.local:
#   ANTHROPIC_API_KEY   — from console.anthropic.com
#   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER — only needed for phone agents
npm run dev
```

Open http://localhost:3000, click **New agent**, and fill in a name, a
system prompt, and an opening line.

### Turning on the chat widget

Every agent's page has a copyable `<script>` snippet. Paste it near the end
of `<body>` on any site and a chat bubble appears, wired to that agent.

### Turning on phone calls

1. Buy a phone number in the [Twilio console](https://console.twilio.com).
2. On the agent's page, copy the **phone call webhook** URL.
3. On the Twilio number's config page, set "A call comes in" → Webhook
   (HTTP POST) → paste that URL.
4. Testing on `localhost`? Twilio can't reach your laptop directly — run
   `ngrok http 3000`, and use the `https://…ngrok…` URL as your base instead
   (update `NEXT_PUBLIC_BASE_URL` in `.env.local` and re-copy the webhook URL).

Call flow: Twilio answers → speaks the agent's greeting → transcribes what
the caller says → sends it to Claude with the agent's system prompt →
speaks the reply → listens again, looping until the caller hangs up or says
goodbye.

## How it's built

```
app/
  page.js                      landing page
  dashboard/                   agent list, create, edit
  api/agents/                  CRUD for agents
  api/chat/                    chat widget + preview endpoint
  api/voice/, api/voice/gather/  Twilio webhooks
lib/
  db.js            JSON-file storage (data/agents.json) — swap for a real DB later
  claude.js        thin wrapper around the Anthropic Messages API
  callSessions.js  in-memory per-call transcript, keyed by Twilio CallSid
public/widget.js   the embeddable chat bubble, no dependencies
```

### Known limitations (it's a starter, not a finished SaaS)

- **Storage** is a flat JSON file — fine for one person testing, not for
  concurrent writers. Swap `lib/db.js` for Postgres/SQLite/etc. before
  relying on it.
- **Call memory** lives in server process memory, so it only works with a
  single long-running `next start` process. Move it to Redis or a DB if you
  deploy to a multi-instance/serverless platform.
- **No auth** — anyone with access to `/dashboard` can edit any agent. Add
  a login before putting this on the open internet.
- **No billing** — this doesn't meter usage or charge your own customers;
  it's built for one operator running their own agents.

## Deploying

It's a standard Next.js app — deploy it to Vercel, Render, Railway, or your
own server the normal way, then set the same environment variables there.
Note the call-memory limitation above if you deploy to a serverless target.
