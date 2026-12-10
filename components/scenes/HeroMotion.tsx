"use client";

import { useEffect, useRef } from "react";
import { onMotionReady } from "@/lib/motion";

/**
 * Hero scroll-out (GSAP, loaded lazily). As the hero leaves the screen:
 * the copy rises a little faster than the page, the lot lags behind, and
 * the barrier swings shut behind you. Transform only. Reduced motion: none.
 *
 * Renders an empty marker; the section is its parent element.
 */
export function HeroMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return onMotionReady(({ gsap }) => {
      const section = markerRef.current?.parentElement;
      if (!section) return;

      const mm = gsap.matchMedia(section);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const copy = section.querySelector("[data-hero-copy]");
        const lot = section.querySelector("[data-hero-lot]");
        const barrier = section.querySelector("[data-barrier]");
        const barrierShadow = section.querySelector("[data-barrier-shadow]");

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
        });

        tl.to(copy, { yPercent: -14, duration: 1 }, 0).to(lot, { y: 70, duration: 1 }, 0);

        // The barrier closes behind you (overshoot like a real arm).
        if (barrier && barrierShadow) {
          tl.to(barrier, { rotation: 84, svgOrigin: "217 166", ease: "back.out(1.6)", duration: 0.35 }, 0.12).to(
            barrierShadow,
            { rotation: 84, svgOrigin: "222 173", ease: "back.out(1.6)", duration: 0.35 },
            0.14,
          );
        }
      });

      return () => mm.revert();
    });
  }, []);

  return <span ref={markerRef} hidden />;
}
