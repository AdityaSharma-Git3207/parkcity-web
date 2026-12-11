import { LIMITS, validateSignup } from "@/lib/waitlist-rules";
import { saveSignup } from "@/lib/waitlist";

/**
 * POST /api/waitlist: one signup from the "Take a ticket" form.
 *
 * Responses (always JSON, never cached, generic messages only):
 *   200 { ok: true }                                   saved (or a duplicate, or a bot)
 *   400 { ok: false, error: "invalid", fields }        validation failed
 *   400 { ok: false, error: "too_fast" }               sent under LIMITS.minMs after opening
 *   403/413/415 { ok: false, error: "invalid" }        wrong origin, too big, not JSON
 *   503 { ok: false, error: "unavailable" }            storage not configured
 *   502 { ok: false, error: "unavailable" }            storage failed
 *
 * Spam: a hidden honeypot field (filled → fake success, nothing stored) and a
 * minimum time-to-submit. No in-memory rate limit: it does nothing on
 * serverless. Next step if spam appears: Vercel Firewall or Turnstile.
 */

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; the other checks still apply
  try {
    const host = new URL(origin).host;
    return host === request.headers.get("host") || host === request.headers.get("x-forwarded-host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403, { ok: false, error: "invalid" });

  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return reply(415, { ok: false, error: "invalid" });
  }
  if (Number(request.headers.get("content-length") ?? 0) > LIMITS.body) {
    return reply(413, { ok: false, error: "invalid" });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).length > LIMITS.body) return reply(413, { ok: false, error: "invalid" });
    body = JSON.parse(text);
  } catch {
    return reply(400, { ok: false, error: "invalid" });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply(400, { ok: false, error: "invalid" });
  }
  const fields = body as Record<string, unknown>;

  // Honeypot: people never see this field. Answer like a real signup so the
  // bot learns nothing, and store nothing.
  if (typeof fields.hp === "string" && fields.hp.trim() !== "") {
    return reply(200, { ok: true });
  }

  const elapsed = fields.elapsedMs;
  if (typeof elapsed !== "number" || !Number.isFinite(elapsed) || elapsed < LIMITS.minMs) {
    return reply(400, { ok: false, error: "too_fast" });
  }

  const result = validateSignup(fields);
  if (!result.ok) return reply(400, { ok: false, error: "invalid", fields: result.errors });

  const saved = await saveSignup(result.data);
  if (saved === "unconfigured") return reply(503, { ok: false, error: "unavailable" });
  if (saved === "failed") return reply(502, { ok: false, error: "unavailable" });
  return reply(200, { ok: true });
}
