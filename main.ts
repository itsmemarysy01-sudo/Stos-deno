// main.ts
// STOS V2.3.2 main entrypoint (Deno Deploy compatible)
// Validates environment, exposes /health, /stats, and the Telegram webhook path.

import { startQueueWorker } from "./src/runtime/queue-worker.ts";
import { enqueueUpdate } from "./src/runtime/queue.ts";
import { setWebhook, getMe } from "./src/utils/telegram.ts";
import type { TelegramUpdate } from "./src/types/index.ts";

const BOT_TOKEN = Deno.env.get("BOT_TOKEN") ?? "";
const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET") ?? "";
const OWNER_ID = Deno.env.get("OWNER_ID") ?? "";
const WEBHOOK_URL = Deno.env.get("WEBHOOK_URL") ?? ""; // e.g. https://your-project.deno.dev/telegram/webhook

const WEBHOOK_PATH = (() => {
  try {
    return new URL(WEBHOOK_URL).pathname || "/telegram/webhook";
  } catch {
    return "/telegram/webhook";
  }
})();

if (!BOT_TOKEN || !WEBHOOK_SECRET || !OWNER_ID) {
  console.error("Missing required env vars: BOT_TOKEN, WEBHOOK_SECRET, OWNER_ID");
  throw new Error("Missing required env vars");
}

// Start background worker
startQueueWorker();

// Optional: attempt to set webhook once on cold-start if WEBHOOK_URL provided
if (WEBHOOK_URL) {
  (async () => {
    try {
      const me = await getMe(BOT_TOKEN);
      console.log("Bot info:", me?.result?.username ?? "(unknown)");
      const res = await setWebhook(WEBHOOK_URL, BOT_TOKEN, WEBHOOK_SECRET);
      console.log("setWebhook response:", res);
    } catch (err) {
      console.warn("Could not set webhook automatically:", err);
    }
  })();
}

import { serve } from "https://deno.land/std@0.203.0/http/server.ts";

console.log("Starting STOS V2.3.2 server...");

serve(async (req: Request) => {
  const url = new URL(req.url);

  if (req.method === "GET" && url.pathname === "/health") {
    return new Response(JSON.stringify({ status: "healthy" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }

  if (req.method === "GET" && url.pathname === "/stats") {
    // Best-effort stats
    let queued = null;
    try {
      if (typeof Deno.openKv === "function") {
        const kv = await Deno.openKv();
        let count = 0;
        for await (const _ of kv.list({ prefix: ["queue"], limit: 100 })) {
          count++;
        }
        queued = count;
      }
    } catch (err) {
      console.warn("/stats error", err);
    }
    return new Response(JSON.stringify({ queued }), { status: 200, headers: { "content-type": "application/json" } });
  }

  if (req.method === "POST" && url.pathname === WEBHOOK_PATH) {
    const headerName = "x-telegram-bot-api-secret-token";
    const received = req.headers.get(headerName) ?? "";

    try {
      const update = (await req.json()) as TelegramUpdate;
      if (received !== WEBHOOK_SECRET) {
        console.warn("Webhook secret mismatch — dropping update");
        // Per STOS, respond 200 to Telegram but do not process
        return new Response("OK", { status: 200 });
      }

      try {
        await enqueueUpdate(update);
      } catch (err) {
        console.error("Failed to enqueue update", err);
      }

      return new Response("OK", { status: 200 });
    } catch (err) {
      console.error("Failed to parse webhook body", err);
      return new Response("OK", { status: 200 });
    }
  }

  return new Response("Not found", { status: 404 });
});
