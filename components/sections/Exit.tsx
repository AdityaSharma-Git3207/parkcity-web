import Image from "next/image";
import { content } from "@/lib/content";
import { hasDownload } from "@/lib/config";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { TicketLift } from "@/components/ui/TicketLift";
import { TicketGate } from "@/components/scenes/TicketGate";

/**
 * Zone 6, Exit: the ticket. It holds the real action, chosen by
 * NEXT_PUBLIC_DOWNLOAD_URL: the APK link (with the "not a Play Store link"
 * note) when set, the waitlist email when empty. The navbar CTA scrolls here.
 */
export function Exit() {
  const { download } = content;
  const state = hasDownload ? download.available : download.comingSoon;

  return (
    <section id="download" aria-labelledby="download-title" className="relative pt-24 pb-16 md:pt-36 md:pb-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-4 text-green-bright">
            <span aria-hidden="true" className="h-px w-9 bg-green-bright" />
            {download.eyebrow}
          </p>
          <h2 id="download-title" className="mt-6 font-display text-section font-semibold text-night-text uppercase">
            {download.title}
          </h2>
        </div>

        {/* drop-shadow (not box-shadow) so the shadow follows the stub's cut-outs */}
        <div className="min-w-0 drop-shadow-[0_24px_48px_rgb(0_0_0/0.45)]">
          <TicketLift className="ticket stub-cut-y md:stub-cut-x relative flex flex-col overflow-hidden rounded-[28px] bg-cream text-ink md:flex-row">
            <div className="min-w-0 flex-1 p-6 sm:p-8 md:p-10">
              <div className="aspect-[400/160] w-full">
                <TicketGate />
              </div>
              <p className="mt-6 max-w-[34rem] text-body leading-relaxed text-ink-muted md:mt-8">{state.body}</p>
              <div className="mt-6">
                <DownloadButton block />
              </div>
              <p className="mt-4 max-w-[34rem] text-small text-ink-muted">{state.note}</p>
            </div>

            {/* The stub. Fixed size (--stub-w / --stub-h) so the perforation,
                its 2px dashed border, sits exactly where the bites are cut. */}
            <div
              data-stub=""
              className="flex h-[var(--stub-h)] shrink-0 items-center justify-center gap-2.5 border-t-2 border-dashed border-line-strong px-4 md:h-auto md:w-[var(--stub-w)] md:flex-col md:gap-5 md:border-t-0 md:border-l-2 md:px-0 md:py-10"
            >
              <Image src="/brand/parkcity-mark.png" alt="" width={24} height={24} className="hidden size-5 shrink-0 min-[360px]:block md:size-6" />
              <span className="caps text-center tracking-[0.1em] whitespace-nowrap text-ink-muted min-[360px]:tracking-[0.14em] min-[400px]:tracking-[0.22em] md:rotate-180 md:[writing-mode:vertical-rl]">
                {download.stub}
              </span>
            </div>
          </TicketLift>
        </div>
      </div>
    </section>
  );
}
