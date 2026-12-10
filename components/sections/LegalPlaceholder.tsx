import { ArrowUpRight, TriangleAlert } from "lucide-react";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";

/**
 * Placeholder shell for /privacy and /terms. Paste the real text from the
 * live page in place of the notice, then remove `robots: noindex` from the
 * route's metadata and add the route to app/sitemap.ts.
 */
export function LegalPlaceholder({ title, liveUrl }: { title: string; liveUrl: string }) {
  const { legal } = content;

  return (
    <main id="main" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container className="max-w-3xl">
        <h1 className="text-section font-bold tracking-tight text-ink">{title}</h1>

        <div
          role="note"
          className="mt-8 rounded-card border-2 border-dashed border-gold bg-champagne-soft p-6 md:p-8"
        >
          <p className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-caption font-semibold tracking-wide text-gold-deep uppercase">
            <TriangleAlert aria-hidden="true" size={14} />
            {legal.placeholderLabel}
          </p>
          <p className="mt-4 text-headline font-semibold text-ink">{legal.placeholderBody}</p>
          {liveUrl ? (
            <a
              href={liveUrl}
              rel="noopener"
              className="mt-4 inline-flex items-center gap-1 text-body font-semibold text-green-deep underline underline-offset-4"
            >
              {legal.liveLinkLabel}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          ) : null}
        </div>
      </Container>
    </main>
  );
}
