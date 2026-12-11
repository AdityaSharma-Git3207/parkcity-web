/**
 * Waitlist storage. SERVER ONLY: imported by app/api/waitlist/route.ts and
 * nothing else. It reads server-side env vars (never NEXT_PUBLIC_), so the
 * key is never sent to the browser.
 *
 * Supabase insert through the PostgREST API with fetch (no SDK). Target
 * table: public.waitlist (columns in the README).
 *
 * Never logs emails, names or request bodies: only status codes.
 */

import type { Signup } from "./waitlist-rules";

export type SaveResult = "saved" | "unconfigured" | "failed";

type Config = { base: string; key: string };

function readConfig(): Config | null {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  try {
    const parsed = new URL(url);
    const local = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    if (parsed.protocol !== "https:" && !(local && parsed.protocol === "http:")) return null;
    return { base: parsed.origin, key };
  } catch {
    return null;
  }
}

export function isStorageConfigured(): boolean {
  return readConfig() !== null;
}

/**
 * Saves one signup. Returns:
 *   "saved"        stored, or the email was already on the list (a unique
 *                  violation counts as saved, so the API can't be used to
 *                  check whether an address is registered)
 *   "unconfigured" SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing/invalid
 *   "failed"       anything else (network, timeout, Supabase error)
 */
export async function saveSignup(signup: Signup): Promise<SaveResult> {
  const config = readConfig();
  if (!config) {
    console.error("[waitlist] storage is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
    return "unconfigured";
  }

  const headers: Record<string, string> = {
    apikey: config.key,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Legacy service_role keys are JWTs and also go in Authorization. The newer
  // sb_secret_… keys are not JWTs and must only be sent as apikey.
  if (config.key.startsWith("eyJ")) headers.Authorization = `Bearer ${config.key}`;

  try {
    const response = await fetch(`${config.base}/rest/v1/waitlist`, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...signup, source: "landing" }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) return "saved";

    if (response.status === 409) {
      // Body is PostgREST's error object; only its code is read, never logged.
      const detail = (await response.json().catch(() => null)) as { code?: unknown } | null;
      if (detail?.code === "23505") return "saved";
    }

    console.error(`[waitlist] insert failed: HTTP ${response.status}`);
    return "failed";
  } catch (error) {
    console.error(`[waitlist] insert failed: ${error instanceof Error ? error.name : "unknown error"}`);
    return "failed";
  }
}
