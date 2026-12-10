"use client";

import { useEffect, useRef } from "react";
import { MQ, onMotionReady } from "@/lib/motion";
import { createSceneTimeline, fitMobile, stepTo, type SceneMode } from "@/lib/scene";
import { SIGN } from "./YourSpaceLot";

/**
 * Zone 5 motion, one beat per step: the sign is planted (grows up from its
 * base) → three photos pop in → the bay lines are marked → the "Reviewed"
 * stamp lands. Phones: a ~4 s one-shot. Reduced motion: nothing runs.
 */
export function YourSpaceMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return onMotionReady((motion) => {
      const section = markerRef.current?.closest("section");
      if (!section) return;
      const { gsap } = motion;

      const track = section.querySelector<HTMLElement>(".scene-track") ?? section;
      const visual = section.querySelector("[data-visual]")!;
      const sign = section.querySelector("[data-sign]")!;
      const glow = section.querySelector("[data-glow]")!;
      const photos = gsap.utils.toArray<SVGGElement>("[data-photo]", section);
      const lines = gsap.utils.toArray<SVGPathElement>("[data-line]", section);
      const stamp = section.querySelector("[data-stamp]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", section);

      const build = (mode: SceneMode) => {
        // The sign group has no transformed ancestors, so svgOrigin is in
        // viewBox units: the foot of the post.
        gsap.set(sign, { scaleY: 0, svgOrigin: `${SIGN.cx} ${SIGN.baseY}` });
        gsap.set(glow, { opacity: 0 });
        // Each photo's box is its frame, centred on its own (0, 0).
        gsap.set(photos, { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(lines, { drawSVG: "0%" });
        gsap.set(stamp, { scale: 1.8, opacity: 0 });
        if (mode === "desktop") gsap.set(steps, { opacity: (i: number) => (i === 0 ? 1 : 0.32) });

        const tl = createSceneTimeline(motion, track, visual, mode);

        tl.to(sign, { scaleY: 1, duration: 0.6, ease: "back.out(1.4)" }, 0.1)
          .to(glow, { opacity: 0.14, duration: 0.3 }, 0.5)
          .to(photos, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.8)", stagger: 0.18 }, 1.1)
          .to(lines, { drawSVG: "100%", duration: 0.5, ease: "power1.inOut", stagger: 0.1 }, 2.1)
          .to(stamp, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.in" }, 3.1);

        if (mode === "desktop") {
          stepTo(tl, steps, 1, 1.0);
          stepTo(tl, steps, 2, 2.0);
          stepTo(tl, steps, 3, 3.0);
          tl.to({}, { duration: 0.45 });
        } else {
          fitMobile(tl, 4);
        }
      };

      const mm = gsap.matchMedia(section);
      mm.add(MQ.desktop, () => build("desktop"));
      mm.add(MQ.mobile, () => build("mobile"));
      return () => mm.revert();
    });
  }, []);

  return <span ref={markerRef} hidden />;
}
