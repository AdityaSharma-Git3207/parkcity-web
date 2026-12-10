import type { Metadata } from "next";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { LegalPlaceholder } from "@/components/sections/LegalPlaceholder";

// PLACEHOLDER: keep noindex (and out of sitemap.ts) until the real terms
// text from the live page has been pasted in.
export const metadata: Metadata = {
  title: content.legal.terms.title,
  description: content.legal.terms.description,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <LegalPlaceholder title={content.legal.terms.title} liveUrl={site.termsUrl} />;
}
