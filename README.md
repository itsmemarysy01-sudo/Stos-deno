# STOS V2.3.2

Repository scaffold for STOS V2.3.2 (Deno / Deno Deploy). This branch contains a minimal scaffold suitable for import into Deno Deploy. It includes a one-off script to register the Telegram webhook.

Next steps:
1. Add repo to GitHub (if not already present) and push this branch.
2. Import the repo/branch into Deno Deploy and set required environment variables (BOT_TOKEN, OWNER_ID, WEBHOOK_SECRET, WEBHOOK_URL).
3. Run scripts/setup-webhook.ts with Deno to register the webhook.

