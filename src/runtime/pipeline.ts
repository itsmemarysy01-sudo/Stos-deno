// src/runtime/pipeline.ts
// 13-step pipeline stub. Replace TODOs with real implementations.
import type { TelegramUpdate } from "../types/index.ts";

export async function runPipeline(update: TelegramUpdate): Promise<void> {
  console.log("runPipeline: received update", update?.update_id ?? "(no id)");
  // STEP 1: normalize
  // STEP 2: identity resolution
  // STEP 3: permission validation (policy hooks)
  // STEP 4: route resolution
  // STEP 5: execution planning
  // STEP 6: FSM processing
  // STEP 7: KV atomic commit
  // STEPS 8-13: outbox, queue processing, delivery, audit, idempotency, locks
  return;
}
