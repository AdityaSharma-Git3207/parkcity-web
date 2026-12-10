import { site } from "./site";
import { content } from "./content";

/**
 * Download link for the Android APK, from NEXT_PUBLIC_DOWNLOAD_URL.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so a change needs a new
 * build (on Vercel: redeploy). Anything that is not an http(s) URL is treated
 * as empty, so a typo shows the waitlist instead of a broken link.
 */
function readDownloadUrl(): string {
  const raw = process.env.NEXT_PUBLIC_DOWNLOAD_URL?.trim() ?? "";
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export const downloadUrl = readDownloadUrl();
export const hasDownload = downloadUrl !== "";

const { subject, body } = content.download.waitlistEmail;

export const waitlistMailto = `mailto:${site.email}?subject=${encodeURIComponent(
  subject,
)}&body=${encodeURIComponent(body)}`;

export const contactMailto = `mailto:${site.email}`;
