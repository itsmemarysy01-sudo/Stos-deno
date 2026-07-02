// src/runtime/invariants.ts
export const INVARIANTS = {
  INV_01: "All mutations commit in one atomic transaction",
  INV_09: "Webhook always returns 200 to Telegram",
  INV_10: "Secret token validated on every incoming request",
};
