#!/usr/bin/env -S deno run --allow-net --allow-env
// scripts/setup-webhook.ts
// One-off script to register Telegram webhook for your deployed STOS instance.

const BOT_TOKEN = Deno.env.get("BOT_TOKEN");
const WEBHOOK_URL = Deno.env.get("WEBHOOK_URL");
const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET");

if (!BOT_TOKEN || !WEBHOOK_URL || !WEBHOOK_SECRET) {
  console.error("Missing BOT_TOKEN, WEBHOOK_URL or WEBHOOK_SECRET in env");
  Deno.exit(1);
}

const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ url: WEBHOOK_URL, secret_token: WEBHOOK_SECRET }),
});

const body = await res.json();
console.log(JSON.stringify(body, null, 2));
