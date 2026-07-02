# PR: Add STOS V2.3.2 scaffold + FINAL SYSTEM BLUEPRINT

This pull request adds the STOS V2.3.2 scaffold (runtime pipeline, KV atomic commit helper, queue-worker with retry/backoff + dead-letter handling, and /stats endpoint) and the FINAL SYSTEM BLUEPRINT specification.

Files added/changed:
- src/runtime/models.ts (ExecutionPlan, AuditEntry, OutboxEntry, QueueItem types)
- src/runtime/kv.ts (atomicCommit helper)
- src/runtime/pipeline.ts (full 13-step pipeline template)
- src/runtime/queue-worker.ts (retry/backoff + DLQ)
- src/runtime/queue.ts (enqueue)
- main.ts (webhook handler, /health, /stats)
- scripts/setup-webhook.ts
- src/types, src/engines, src/utils
- STOS-V2.3.2-FINAL-SYSTEM-BLUEPRINT.md

How to review (focus areas):
1. Pipeline correctness: ensure the 13-step template meets business requirements and replace stubs/TODOs with concrete logic.
2. Atomic commit behavior: verify atomicCommit uses Deno KV atomic API appropriately in your runtime.
3. Queue worker resilience: review retry/backoff params and dead-letter handling.
4. /stats endpoint: validate the meta keys (worker_heartbeat, last_processed_update_id) and that they are written in pipeline/worker flows.
5. Security: confirm webhook path and secret handling in main.ts (X-Telegram-Bot-Api-Secret-Token header) and that no secrets are committed.

TODO (must complete before production):
- Implement idempotency checks early in pipeline (Step 12 placeholder).
- Implement lock acquisition/release around FSM processing (Step 13 placeholder).
- Implement outbox delivery workers that read outbox/ and call Telegram sendMessage safely.
- Add monitoring/alerting around queue depth and repeated failures.

Deployment notes are included in README.md. Use the provided scripts/setup-webhook.ts to register your webhook after deploying and setting Deno Deploy environment variables.

