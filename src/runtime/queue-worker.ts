// src/runtime/queue-worker.ts
import { runPipeline } from "./pipeline.ts";
import { openKvSafe } from "./kv.ts";

export function startQueueWorker() {
  (async () => {
    console.log("Queue worker started");
    while (true) {
      try {
        const kv = await openKvSafe();
        for await (const entry of kv.list({ prefix: ["queue"], limit: 50 })) {
          try {
            const key = entry.key as string[];
            const value = entry.value as { update: any; enqueuedAt: number; attempts?: number };
            if (!value?.update) {
              await kv.delete(key);
              continue;
            }
            try {
              await runPipeline(value.update);
              await kv.delete(key);
            } catch (procErr) {
              console.error("Pipeline error", procErr);
              // TODO: implement retry/backoff and dead-letter handling
            }
          } catch (e) {
            console.error("Error processing queue entry", e);
          }
        }
      } catch (err) {
        console.error("Queue worker loop error", err);
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
  })();
}
