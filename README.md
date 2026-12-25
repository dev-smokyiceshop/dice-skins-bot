# DiceSkins v0.3 — Cloudflare Worker + Telegram Inline Bot

Production Worker: `dice-skins-bot` / `https://dice-skins-bot.dev-smokyiceshop.workers.dev/`.

This is a development release, **not** a native Telegram dice replacement. The current inline implementation sends a temporary text message, attempts a post-send server-side roll and edits that message to a short generated GIF animation with a fixed result. It falls back to a text-only result if Telegram rejects editing media. A callback button is available as fallback if chosen-inline feedback is unavailable. Telegram does not guarantee immediate delivery of chosen-inline feedback or playback of custom animation across every client.

## Project files

- `worker.js`: generated deployable Worker (bundled web UI, GIF generator and backend).
- `backend-v02.js`: backend and roll algorithm, editable source.
- `gif.js`: non-looping transparent GIF generator with 18 skin/face combinations, served by Worker.
- `index.html`: web UI.
- `build.mjs`: generates `worker.js` from `index.html` and `backend-v02.js`.
- `schema.sql`: D1 schema, creates unique roll keys and update-processing registry.
- `test.mjs`: Node built-in test suite.
- `legacy/original-v0.1.zip`: original supplied v0.1 archive, before the refactor.

## Setup

1. Configure Cloudflare Worker `dice-skins-bot` only. Do not touch `smoky-ice-digital-hub` or its D1 database.
2. Use D1 database `dice-skins-db` UUID `96797368-c834-4c05-aae9-b52e0d22ac2f` binding `DB`.
3. Set the plain text variable `PUBLIC_URL=https://dice-skins-bot.dev-smokyiceshop.workers.dev`.
4. Add **Worker secrets** `BOT_TOKEN` and `WEBHOOK_SECRET`; never place their values in a repository.
5. Register `https://dice-skins-bot.dev-smokyiceshop.workers.dev/telegram/webhook` with Telegram `setWebhook` and matching `secret_token`. The webhook handler accepts only the matching `X-Telegram-Bot-Api-Secret-Token` header.
6. Enable Telegram Inline Mode through BotFather (`/setinline`) or Bot API `setMySettings`. Enable **inline feedback** with 100% sampling so `chosen_inline_result` updates include `inline_message_id`. Until enabled, fallback callback can finalize a roll when tapped.
7. `npm run build && npm run check && npm test` to validate. Deploy `worker.js` through the Cloudflare dashboard/API using ES module format.

## Behavior and fairness

- Each roll uses `crypto.getRandomValues` with 32-bit rejection sampling to eliminate modulo bias; outcomes 1–6 are equiprobable in the cryptographic model.
- Rolls are persisted once in D1 using `INSERT OR IGNORE` with a unique key. Repeated calls get the original result.
- Web rolls require a client-provided idempotency key. This blocks accidental repeats for the same key, but callers can request new rolls using new keys; rate limiting is planned.
- Webhook updates are deduplicated in a D1 table, with stale processing updates recoverable and error retries.
- The server-generated value is independent of user identity and rarity/skin.
- **Important**: This is not independently provably fair. A public commitment/reveal audit protocol is not implemented. The UI animation is not yet equivalent to native Telegram dice. GIF playback on every Telegram client cannot be guaranteed.
- Telegram edit and callback failures must be tested end-to-end with a configured bot and an actual chat. `sendAnimation` is not interchangeable with selecting an inline result because the bot cannot send into arbitrary private chats.

## Risks / follow-up

- `chosen_inline_result` notifications are dependent on Telegram feedback settings and delivery. Callback button is a fallback; automatic completion cannot be guaranteed.
- Current in-chat result is Unicode/text, not premium animation; transition to hosted media and `editMessageMedia` still requires real-world client checks.
- Missing bot secrets means inline/webhook features remain unavailable even though web UI can function.
- There is no login on the public web roll endpoint, and server-side throttling/anti-abuse is not yet installed.
- The archive may differ from the immediately previous live Worker source. The deployment was updated by reading the Cloudflare Worker API, while this portable ZIP uses the supplied `index.html` front end as its source for reproducible builds.
