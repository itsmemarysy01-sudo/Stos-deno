// src/runtime/kv.ts
// Thin wrapper for Deno KV; adjust to your Deno version and policies.

export async function openKvSafe() {
  if (typeof Deno.openKv === "function") {
    return await Deno.openKv();
  }
  throw new Error("Deno KV is not available in this runtime");
}
