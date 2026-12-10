import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { BaysLot } from "@/components/scenes/BaysLot";
import { BaysMotion } from "@/components/scenes/BaysMotion";

type Tone = (typeof content.bays.tiers)[number]["tone"];

// The bay marking each tier gets in the drawing, as a small legend swatch.
const swatch: Record<Tone, string> = {
  verified: "border-[3px] border-green-deep bg-green/15",
  community: "border-[3px] border-gold bg-gold/15",
  unconfirmed: "border-[2.5px] border-dashed border-ink-muted",
};

// Badge pills as the app shows them. Gold is never used for text (AA):
// the community pill is ink on champagne with a gold dot.
const pill: Record<Tone, string> = {
  verified: "bg-green-soft text-green-deep",
  community: "bg-champagne-soft text-ink",
  unconfirmed: "bg-surface-muted text-ink-muted",
};
const dot: Record<Tone, string> = {
  verified: "bg-green",
  community: "bg-gold",
  unconfirmed: "bg-ink-muted",
};

/** Zone 4, Bays: what each verification tone means. */
export function Bays() {
  const { bays } = content;

  return (
    <section id="bays" aria-labelledby="bays-title" className="relative">
      <div className="scene-track relative" style={{ "--scene-h": "280vh" } as CSSProperties}>
        <div className="scene-sticky flex items-center">
          <div className="shell scene-inner grid items-center gap-12 md:grid-cols-2 md:gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-4 text-green-deep">
                <span aria-hidden="true" className="h-px w-9 bg-green" />
                {bays.eyebrow}
              </p>
              <h2 id="bays-title" className="mt-6 font-display text-scene font-semibold text-ink uppercase">
                {bays.title}
              </h2>
              <p className="mt-5 max-w-[32rem] text-body leading-relaxed text-ink-muted short:mt-3 short:text-small">{bays.lead}</p>

              <ol className="mt-8 space-y-6 md:mt-10 short:mt-6 short:space-y-4">
                {bays.tiers.map((tier) => (
                  <li key={tier.tone} data-step="" className="flex gap-5">
                    <span aria-hidden="true" className={`mt-1 h-10 w-7 shrink-0 rounded-md ${swatch[tier.tone]}`} />
                    <div>
                      {/* Title and the app's badge labels share a line when they fit */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="font-display text-[1.6rem] leading-[1.05] font-semibold text-ink uppercase md:text-[1.75rem] short:text-[1.45rem]">
                          {tier.title}
                        </h3>
                        <ul className="flex flex-wrap gap-2">
                        {tier.badges.map((badge) => (
                          <li
                            key={badge}
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-semibold ${pill[tier.tone]}`}
                          >
                            <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[tier.tone]}`} />
                            {badge}
                          </li>
                        ))}
                        </ul>
                      </div>
                      <p className="mt-2 max-w-[32rem] text-small leading-relaxed text-ink-muted">{tier.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div
              data-visual=""
              className="relative aspect-[720/262] w-full overflow-hidden rounded-card shadow-lg ring-1 ring-line md:aspect-[720/460]"
            >
              <BaysLot />
            </div>
          </div>
        </div>
      </div>

      {/* How a spot moves up: plain text after the held scene */}
      <div className="shell pb-24 md:pt-8 md:pb-32">
        <h3 className="caps text-ink">{bays.upgradeTitle}</h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-3 md:gap-10">
          {bays.upgrade.map((line, i) => (
            <li key={line} className="flex gap-4 border-t border-line-strong pt-5">
              <span className="font-display text-[1.5rem] leading-none font-semibold text-green-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-body leading-relaxed text-ink-muted">{line}</p>
            </li>
          ))}
        </ul>
      </div>
      <BaysMotion />
    </section>
  );
}
