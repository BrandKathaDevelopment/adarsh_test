// cloudStore.js
// Installs a global `window.storage` with the SAME async API the Brand Katha app
// already uses (get / set / delete / list), but backed by the Supabase `app_state`
// table instead of the browser. Importing this file (for its side effect) BEFORE the
// app mounts is all that's needed — the app keeps calling window.storage as before.
//
// The whole agency shares one document (this is an internal single-tenant ERP), stored
// as a row in `app_state` keyed by the app's storage key. Reads/writes require a logged-in
// session and are protected by RLS.
import { supabase } from "../supabaseClient";

// --- debounced writer so we don't hit the network on every tiny state change ---
let pending = null;
let timer = null;

async function flush() {
  const p = pending;
  pending = null;
  if (!p) return;
  try {
    await supabase
      .from("app_state")
      .upsert({ key: p.key, value: p.value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  } catch (e) {
    console.error("cloudStore: save failed", e);
  }
}

// best-effort flush when the tab is hidden/closed so the last change isn't lost
if (typeof window !== "undefined") {
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  window.addEventListener("pagehide", () => flush());
}

const storage = {
  // get(key) -> { key, value, shared } | null   (value is the JSON string the app stored)
  async get(key) {
    const { data, error } = await supabase
      .from("app_state")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const value = typeof data.value === "string" ? data.value : JSON.stringify(data.value);
    return { key, value, shared: true };
  },

  // set(key, value) -> resolves immediately (optimistic); the write is debounced ~600ms
  async set(key, value) {
    pending = { key, value };
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, 600);
    return { key, value, shared: true };
  },

  async delete(key) {
    const { error } = await supabase.from("app_state").delete().eq("key", key);
    if (error) throw error;
    return { key, deleted: true, shared: true };
  },

  async list(prefix) {
    let q = supabase.from("app_state").select("key");
    if (prefix) q = q.like("key", `${prefix}%`);
    const { data, error } = await q;
    if (error) throw error;
    return { keys: (data || []).map((r) => r.key), prefix: prefix || "", shared: true };
  },
};

if (typeof window !== "undefined") {
  window.storage = storage;
}

export default storage;
