/**
 * Waitlist field rules, shared by the form (for inline errors) and the API
 * route (which re-checks everything: the client is never trusted).
 * No secrets and no I/O here, so it is safe in the browser bundle.
 */

export const ROLES = ["driver", "owner", "both"] as const;
export type Role = (typeof ROLES)[number];

export const DEFAULT_CITY = "Bengaluru";

export const LIMITS = {
  email: 254, // RFC 5321 path limit
  emailLocal: 64,
  name: 80,
  city: 80,
  // Raw strings are cut to this before any other work, so a huge value
  // can't make the checks below expensive.
  raw: 512,
  // Whole request body, in bytes.
  body: 4096,
  // A person needs at least this long between opening the form and sending it.
  minMs: 2000,
} as const;

export type FieldName = "role" | "email" | "name" | "city" | "consent";
export type FieldError = "required" | "invalid" | "too_long";
export type FieldErrors = Partial<Record<FieldName, FieldError>>;

export type Signup = {
  role: Role;
  email: string;
  name: string | null;
  city: string;
  consent: true;
};

// One @, no spaces, a dot in the domain, no empty labels.
const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
// Control characters, zero-width spaces/joiners, line/paragraph separators and
// the byte-order mark. Built from code points so no invisible character ever
// sits in the source.
const INVISIBLE: [number, number][] = [
  [0x00, 0x1f],
  [0x7f, 0x9f],
  [0x200b, 0x200f],
  [0x2028, 0x2029],
  [0xfeff, 0xfeff],
];
function isInvisible(code: number): boolean {
  return INVISIBLE.some(([from, to]) => code >= from && code <= to);
}

/** Trim, drop control and zero-width characters, collapse inner whitespace. */
export function cleanText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .slice(0, LIMITS.raw)
    .normalize("NFC")
    .replace(/\s+/g, " ") // tabs, newlines, separators → one space
    .split("")
    .filter((char) => !isInvisible(char.charCodeAt(0)))
    .join("")
    .trim();
}

export function validateSignup(
  input: Record<string, unknown>,
): { ok: true; data: Signup } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const role = input.role;
  if (typeof role !== "string" || !(ROLES as readonly string[]).includes(role)) errors.role = "invalid";

  const email = cleanText(input.email).toLowerCase();
  if (!email) errors.email = "required";
  else if (email.length > LIMITS.email || email.split("@")[0].length > LIMITS.emailLocal) errors.email = "too_long";
  else if (!EMAIL.test(email)) errors.email = "invalid";

  const name = cleanText(input.name);
  if (name.length > LIMITS.name) errors.name = "too_long";

  const city = cleanText(input.city);
  if (!city) errors.city = "required";
  else if (city.length > LIMITS.city) errors.city = "too_long";

  if (input.consent !== true) errors.consent = "required";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: { role: role as Role, email, name: name || null, city, consent: true },
  };
}
