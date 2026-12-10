"use client";

import { useEffect, useRef } from "react";
import { MQ, onMotionReady } from "@/lib/motion";
import { createSceneTimeline, drive, fitMobile, placeCar, stepTo, type SceneMode } from "@/lib/scene";

/**
 * Zone 2 motion. Desktop: scrubbed across the sticky track. Phones: a
 * ~3.5 s one-shot when the map comes into view. Reduced motion: nothing
 * runs; the markup's final frame stays.
 *
 * Sequence: the car loops the block (twice on desktop, once on phones)
 * leaving a gold trail → the trail fades and the free bay lights → a direct
 * route draws and the car drives straight in.
 */
export function CirclingMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return onMotionReady((motion) => {
      const section = markerRef.current?.closest("section");
      if (!section) return;
      const { gsap } = motion;

      const visual = section.querySelector("[data-visual]")!;
      const car = section.querySelector("[data-car]")!;
      const trail = section.querySelector<SVGPathElement>("[data-trail]")!;
      const direct = section.querySelector<SVGPathElement>("[data-direct]")!;
      const freeBay = section.querySelector("[data-free-bay]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", section);
      const parked = car.getAttribute("transform") ?? "";

      const build = (mode: SceneMode) => {
        const loops = mode === "desktop" ? 2 : 1;

        // Rewind the drawing to the start of the story.
        placeCar(car, 236, 210, 0);
        gsap.set(trail, { drawSVG: "0%", opacity: 0.85 });
        gsap.set(direct, { drawSVG: "0%" });
        gsap.set(freeBay, { opacity: 0 });
        if (mode === "desktop") gsap.set(steps, { opacity: (i: number) => (i === 0 ? 1 : 0.32) });

        const tl = createSceneTimeline(motion, section, visual, mode);

        for (let lap = 0; lap < loops; lap++) {
          drive(tl, car, trail, { duration: 1 }, lap);
        }
        tl.to(trail, { drawSVG: "100%", duration: 1 }, 0);
        if (mode === "desktop") stepTo(tl, steps, 1, 0.9);

        const t = loops; // after the loops
        tl.to(trail, { opacity: 0.35, duration: 0.3 }, t)
          .to(freeBay, { opacity: 1, duration: 0.3, ease: "power2.out" }, t + 0.1)
          .to(direct, { drawSVG: "100%", duration: 1, ease: "power1.inOut" }, t + 0.35);
        drive(tl, car, direct, { duration: 1, ease: "power1.inOut" }, t + 0.35);
        if (mode === "desktop") {
          stepTo(tl, steps, 2, t + 0.1);
          tl.to({}, { duration: 0.35 }); // hold the parked frame before the scene scrolls away
        } else {
          fitMobile(tl, 3.5);
        }
        // The car is placed by attribute, which gsap's revert doesn't track:
        // put the parked final frame back when this media query ends.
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
