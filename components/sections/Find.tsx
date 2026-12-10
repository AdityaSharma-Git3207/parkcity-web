import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { FindMap } from "@/components/scenes/FindMap";
import { FindMotion } from "@/components/scenes/FindMotion";
import { SceneSteps } from "@/components/scenes/SceneSteps";

/** Zone 3, Find: how it works for drivers, as three stops on a route. */
export function Find() {
  const { find } = content;

  return (
    <section
      id="find"
      aria-labelledby="find-title"
      className="scene-track relative bg-sand-soft"
      style={{ "--scene-h": "300vh" } as CSSProperties}
    >
      <div className="scene-sticky flex items-center">
        <div className="shell scene-inner grid items-center gap-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-16">
          {/* Drawing first on desktop (right-to-left reading of the zone),
              text first in the DOM for reading order. */}
          <div className="md:order-2">
            <p className="eyebrow flex items-center gap-4 text-green-deep">
              <span aria-hidden="true" className="h-px w-9 bg-green" />
              {find.eyebrow}
            </p>
            <h2 id="find-title" className="mt-6 font-display text-scene font-semibold text-ink uppercase">
              {find.title}
            </h2>
            <SceneSteps steps={find.steps} numbered label={find.stepLabel} />
            <p className="mt-8 text-small text-ink-muted">
              <span className="caps mr-2 text-ink">{find.extrasLabel}</span>
              {find.extras.join(" · ")}
            </p>
          </div>

          <div
            data-visual=""
            className="relative mx-auto aspect-[560/640] w-full max-w-[min(100%,64svh)] overflow-hidden rounded-card shadow-lg ring-1 ring-line md:order-1"
          >
            <FindMap />
          </div>
        </div>
      </div>
      <FindMotion />
    </section>
  );
}
