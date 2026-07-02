// src/runtime/queue.ts
import { v4 } from "https://deno.land/std@0.203.0/uuid/mod.ts";
import type { TelegramUpdate } from "../types/index.ts";
import { openKvSafe } from "./kv.ts";

export async function enqueueUpdate(update: TelegramUpdate) {
  const id = `${Date.now()}-${v4.generate()}`;
  const kv = await openKvSafe();
  await kv.set(["queue", id], { update, enqueuedAt: Date.now(), attempts: 0 });
  return id;
}
