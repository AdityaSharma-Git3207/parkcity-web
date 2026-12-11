import { content } from "@/lib/content";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { HeroLot } from "@/components/scenes/HeroLot";
import { HeroMotion } from "@/components/scenes/HeroMotion";

/**
 * Zone 1, Entry. Copy on top, the lot entrance below. The headline is
 * visible from the first paint (it is the LCP element); the intro only
 * nudges it into place. See globals.css for the intro timeline.
 */
export function Hero() {
  const { hero } = content;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="intro-anim relative flex min-h-[100svh] flex-col overflow-x-clip pt-28 md:pt-36"
    >
      <div data-hero-copy="" className="shell">
        <p className="hero-fade eyebrow flex items-center gap-4 text-green-deep">
          <span aria-hidden="true" className="h-px w-9 bg-green" />
          {hero.eyebrow}
        </p>

        <h1 id="hero-title" className="mt-6 font-display text-mega font-semibold text-ink uppercase md:mt-8">
          <span className="hero-line block">{hero.titleLines[0]}</span>
          <span className="hero-line block text-green-deep">{hero.titleLines[1]}</span>
        </h1>

        {/* Subline left, the ticket button right. From md the two share a
            centre line (items-center); phones stack them. */}
        <div className="hero-fade mt-8 grid gap-8 md:mt-12 md:grid-cols-[minmax(0,34rem)_auto] md:items-center md:justify-between">
          <p className="text-lead text-ink-muted">{hero.subtitle}</p>
          <div data-hero-cta="" className="flex md:justify-end">
            <DownloadButton block look="ticket" />
          </div>
        </div>
      </div>

      {/* The lot. Phones: a fixed-height crop that keeps the gate in view.
          Desktop: the drawing's own aspect ratio, so nothing is cropped; its
          lower half sits just below the fold and is revealed on scroll. */}
      <div data-hero-lot="" className="relative mt-12 h-[280px] md:mt-16 md:aspect-[1440/420] md:h-auto">
        <HeroLot />
      </div>

      <HeroMotion />
    </section>
  );
}
