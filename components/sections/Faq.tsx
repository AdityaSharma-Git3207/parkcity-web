import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import { content } from "@/lib/content";

// Width of the number stub. The perforation is the 2px dashed border just
// right of it, so its centre line (and the bites) sit at STUB + 1px.
const STUB = "4.5rem";

/** Zone 6, FAQ: native <details>, styled as perforated stubs. */
export function Faq() {
  const { faq } = content;

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative pb-24 md:pb-36">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-4 text-green-bright">
            <span aria-hidden="true" className="h-px w-9 bg-green-bright" />
            {faq.eyebrow}
          </p>
          <h2 id="faq-title" className="mt-6 font-display text-section font-semibold text-night-text uppercase">
            {faq.title}
          </h2>
        </div>

        <div className="space-y-3">
          {faq.items.map((item, i) => (
            <details
              key={item.q}
              className="faq-stub stub-cut-x rounded-[20px] bg-night-surface"
              style={{ "--cut-x": `calc(${STUB} + 1px)` } as CSSProperties}
            >
              {/* Negative outline offset: the stub's mask would clip a ring drawn outside it */}
              <summary className="flex min-h-[4.5rem] items-stretch rounded-[20px] focus-visible:-outline-offset-4">
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center font-display text-[1.5rem] leading-none font-semibold text-green-bright"
                  style={{ width: STUB }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  data-perf=""
                  className="flex flex-1 items-center justify-between gap-4 border-l-2 border-dashed border-night-line py-4 pr-5 pl-5 text-body font-semibold text-night-text"
                >
                  {item.q}
                  <Plus
                    aria-hidden="true"
                    size={20}
                    className="faq-plus shrink-0 text-night-muted transition-[rotate] duration-300"
                  />
                </span>
              </summary>
              <div className="border-l-2 border-dashed border-night-line pr-5 pb-5 pl-5" style={{ marginLeft: STUB }}>
                <p className="max-w-[40rem] text-body leading-relaxed text-night-muted">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
