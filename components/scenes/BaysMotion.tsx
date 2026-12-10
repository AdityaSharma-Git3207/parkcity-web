"use client";

import { useEffect, useRef } from "react";
import { MQ, onMotionReady } from "@/lib/motion";
import { createSceneTimeline, drive, fitMobile, placeCar, stepTo, type SceneMode } from "@/lib/scene";
import type { TierTone } from "./BaysLot";

const ORDER: TierTone[] = ["verified", "community", "unconfirmed"];

/**
 * Zone 4 motion. Tier by tier, the bays take their tone and their badge
 * stamps down (small overshoot), in step with the tier text. Then the green
 * car drives along the lane into a confirmed bay. Phones: a ~4.5 s one-shot.
 * Reduced motion: nothing runs; the final frame stays.
 */
export function BaysMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return onMotionReady((motion) => {
      const section = markerRef.current?.closest("section");
      if (!section) return;
      const { gsap } = motion;

      // Scrub across the held track only, not the text strip after it.
      const track = section.querySelector<HTMLElement>(".scene-track") ?? section;
      const visual = section.querySelector("[data-visual]")!;
      const car = section.querySelector("[data-car]")!;
      const arrive = section.querySelector<SVGPathElement>("[data-arrive]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", section);
      const parked = car.getAttribute("transform") ?? "";

      const build = (mode: SceneMode) => {
        const tones = gsap.utils.toArray<SVGGElement>("[data-tone]", section);
        const badges = gsap.utils.toArray<SVGGElement>("[data-badge]", section);
        gsap.set(tones, { opacity: 0 });
        // Each badge group is drawn centred on its own (0, 0) with a
        // symmetric box, so 50% 50% is its exact centre.
        gsap.set(badges, { opacity: 0, scale: 1.6, transformOrigin: "50% 50%" });
        const start = arrive.getPointAtLength(0);
        placeCar(car, start.x, start.y, 0);
        if (mode === "desktop") gsap.set(steps, { opacity: (i: number) => (i === 0 ? 1 : 0.32) });

        const tl = createSceneTimeline(motion, track, visual, mode);

        ORDER.forEach((tone, k) => {
          const at = 0.15 + k * 1.1;
          if (mode === "desktop" && k > 0) stepTo(tl, steps, k, at - 0.15);
          tl.to(
            tones.filter((t) => t.dataset.tone === tone),
            { opacity: 1, duration: 0.3, stagger: 0.08 },
            at,
          ).to(
            badges.filter((b) => b.dataset.badge === tone),
            { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.2)", stagger: 0.08 },
            at + 0.1,
          );
        });

        drive(tl, car, arrive, { duration: 1.4, ease: "power1.inOut" }, 3.5);

        if (mode === "desktop") {
          tl.to({}, { duration: 0.4 });
        } else {
          fitMobile(tl, 4.5);
        }
        // Attribute-placed car isn't tracked by gsap's revert: restore the parked frame.
        return () => car.setAttribute("transform", parked);
      };

      const mm = gsap.matchMedia(section);
      mm.add(MQ.desktop, () => build("desktop"));
      mm.add(MQ.mobile, () => build("mobile"));
      return () => mm.revert();
    });
  }, []);

  return <span ref={markerRef} hidden />;
}
