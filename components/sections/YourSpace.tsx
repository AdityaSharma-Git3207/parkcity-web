import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { SceneSteps } from "@/components/scenes/SceneSteps";
import { STAMP, VIEW, YourSpaceLot } from "@/components/scenes/YourSpaceLot";
import { YourSpaceMotion } from "@/components/scenes/YourSpaceMotion";

/**
 * Zone 5, Your space (dusk): listing a parking space. The navbar turns to
 * night glass over this section (data-nav-theme). The stamp says only that
 * listings are reviewed before drivers see them.
 */
export function YourSpace() {
  const { yourSpace } = content;

  // The stamp's centre, as a percentage of the drawing (same aspect as the
  // viewBox, so these map exactly onto viewBox units).
  const stampPos = {
    left: `${(STAMP.x / VIEW.w) * 100}%`,
    top: `${(STAMP.y / VIEW.h) * 100}%`,
  };

  return (
    <section
      id="your-space"
      aria-labelledby="your-space-title"
      data-nav-theme="night"
      className="relative bg-night-surface text-night-text"
    >
      <div className="scene-track relative" style={{ "--scene-h": "300vh" } as CSSProperties}>
        <div className="scene-sticky flex items-center">
          <div className="shell scene-inner grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-4 text-green-bright">
                <span aria-hidden="true" className="h-px w-9 bg-green-bright" />
                {yourSpace.eyebrow}
              </p>
              <h2 id="your-space-title" className="mt-6 font-display text-scene font-semibold text-night-text uppercase">
                {yourSpace.title}
              </h2>
              <p className="mt-5 max-w-[32rem] text-body leading-relaxed text-night-muted short:mt-3 short:text-small">{yourSpace.lead}</p>
              <SceneSteps steps={yourSpace.steps} numbered label={yourSpace.stepLabel} tone="night" />
            </div>

            <div
              data-visual=""
              className="relative mx-auto aspect-[640/560] w-full max-w-[min(100%,78svh)] overflow-hidden rounded-card ring-1 ring-night-line"
            >
              <YourSpaceLot />
              {/* The stamp: HTML so its words come from content.ts. Placed by
                  its centre; the tilt and centring use the CSS translate/rotate
                  properties, GSAP only scales the inner element. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 -rotate-[8deg]"
                style={stampPos}
              >
                <div
                  data-stamp=""
                  className="flex w-max flex-col items-center rounded-xl whitespace-nowrap border-[3px] border-green-bright bg-night-surface/85 px-4 py-2 text-green-bright shadow-lg md:px-5 md:py-2.5"
                >
                  <span className="font-display text-[1.6rem] leading-none font-semibold tracking-[0.04em] uppercase md:text-[2.1rem]">
                    {yourSpace.stamp.title}
                  </span>
                  <span className="caps mt-1 text-[0.6rem] md:text-[0.68rem]">{yourSpace.stamp.note}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* After the held scene: the rest of the owner story, as plain text */}
      <div className="shell pb-24 md:pt-8 md:pb-32">
        <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
          {yourSpace.more.map((item) => (
            <li key={item.title} className="border-t border-night-line pt-5">
              <h3 className="font-display text-[1.5rem] leading-[1.05] font-semibold text-night-text uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-body leading-relaxed text-night-muted">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-small text-night-muted">{yourSpace.note}</p>
      </div>
      <YourSpaceMotion />
    </section>
  );
}
