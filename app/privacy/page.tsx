import type { Metadata } from "next";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { LegalPlaceholder } from "@/components/sections/LegalPlaceholder";

// PLACEHOLDER: keep noindex (and out of sitemap.ts) until the real privacy
// text from the live page has been pasted in.
export const metadata: Metadata = {
  title: content.legal.privacy.title,
  description: content.legal.privacy.description,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return <LegalPlaceholder title={content.legal.privacy.title} liveUrl={site.privacyUrl} />;
}
