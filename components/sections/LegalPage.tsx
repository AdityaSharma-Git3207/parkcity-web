import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/**
 * Shell for /privacy, /terms and /delete-account: the h1, a readable column
 * and the styles for the plain h2, p, ul, ol and a elements inside it.
 */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="main" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-scene font-semibold text-ink uppercase">{title}</h1>
        <div className="mt-8 space-y-4 text-body leading-relaxed text-ink [&_a]:font-semibold [&_a]:text-green-deep [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-heading [&_h2]:font-semibold [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </Container>
    </main>
  );
}
