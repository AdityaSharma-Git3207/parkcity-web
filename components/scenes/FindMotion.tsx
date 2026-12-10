"use client";

import { useEffect, useRef } from "react";
import { MQ, onMotionReady } from "@/lib/motion";
import { createSceneTimeline, drive, fitMobile, placeCar, stepTo, type SceneMode } from "@/lib/scene";

/**
 * Zone 3 motion. The route draws as you scroll and the car follows it;
 * each signpost stamps in (small overshoot) as the car reaches its stop,
 * and the matching step lights up. Phones: a ~4 s one-shot. Reduced
 * motion: nothing runs; the final frame stays.
 */
export function FindMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return onMotionReady((motion) => {
      const section = markerRef.current?.closest("section");
      if (!section) return;
      const { gsap } = motion;

      const visual = section.querySelector("[data-visual]")!;
      const car = section.querySelector("[data-car]")!;
      const segA = section.querySelector<SVGPathElement>("[data-seg='a']")!;
      const segB = section.querySelector<SVGPathElement>("[data-seg='b']")!;
      const stops = gsap.utils.toArray<SVGGElement>("[data-stop]", section);
      const endBay = section.querySelector("[data-end-bay]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", section);
      const parked = car.getAttribute("transform") ?? "";

      const build = (mode: SceneMode) => {
        placeCar(car, 70, 92, 0);
        gsap.set([segA, segB], { drawSVG: "0%" });
        gsap.set(stops, { scale: 0.5, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(endBay, { opacity: 0 });
        if (mode === "desktop") gsap.set(steps, { opacity: (i: number) => (i === 0 ? 1 : 0.32) });

        const stamp = { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.2)" };
        const tl = createSceneTimeline(motion, section, visual, mode);

        tl.to(stops[0], stamp, 0)
          .to(segA, { drawSVG: "100%", duration: 1, ease: "power1.inOut" }, 0.3)
          .to(stops[1], stamp, 1.3)
          .to(segB, { drawSVG: "100%", duration: 1.4, ease: "power1.inOut" }, 1.6)
          .to(stops[2], stamp, 3.0)
          .to(endBay, { opacity: 1, duration: 0.3 }, 3.0);
        drive(tl, car, segA, { duration: 1, ease: "power1.inOut" }, 0.3);
        drive(tl, car, segB, { duration: 1.4, ease: "power1.inOut" }, 1.6);

        if (mode === "desktop") {
          stepTo(tl, steps, 1, 1.2);
          stepTo(tl, steps, 2, 2.9);
          tl.to({}, { duration: 0.4 });
        } else {
          fitMobile(tl, 4);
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
