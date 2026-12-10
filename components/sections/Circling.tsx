import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { CirclingMap } from "@/components/scenes/CirclingMap";
import { CirclingMotion } from "@/components/scenes/CirclingMotion";
import { SceneSteps } from "@/components/scenes/SceneSteps";

/** Zone 2, Circling: the problem, told as a feeling. No numbers. */
export function Circling() {
  const { circling } = content;

  return (
    <section
      id="circling"
      aria-labelledby="circling-title"
      className="scene-track relative"
      style={{ "--scene-h": "280vh" } as CSSProperties}
    >
      <div className="scene-sticky flex items-center">
        <div className="shell scene-inner grid items-center gap-12 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-4 text-green-deep">
              <span aria-hidden="true" className="h-px w-9 bg-green" />
              {circling.eyebrow}
            </p>
            <h2 id="circling-title" className="mt-6 font-display text-scene font-semibold text-ink uppercase">
              {circling.title}
            </h2>
            <SceneSteps steps={circling.beats} />
          </div>

          <div
            data-visual=""
            className="relative mx-auto aspect-square w-full max-w-[min(100%,72svh)] overflow-hidden rounded-card shadow-lg ring-1 ring-line"
          >
            <CirclingMap />
          </div>
        </div>
      </div>
      <CirclingMotion />
    </section>
  );
}
