"use client";

import { useEffect, type RefObject } from "react";
import { onMotionReady } from "@/lib/motion";

/**
 * Magnetic hover, ported from the OmnyKaa site: the element drifts toward
 * the cursor while over it and springs back on leave. Desktop pointers only;
 * off for reduced motion. GSAP is loaded lazily (lib/motion.ts).
 *
 * `strength` is the fraction of the cursor's offset from centre to follow,
 * `max` caps the drift in px.
 */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { strength = 0.3, max = 10 }: { strength?: number; max?: number } = {},
) {
  useEffect(() => {
    return onMotionReady(({ gsap }) => {
      const element = ref.current;
      if (!element) return;

      const mm = gsap.matchMedia();

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const xTo = gsap.quickTo(element, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(element, "y", { duration: 0.6, ease: "power3.out" });
        const clamp = gsap.utils.clamp(-max, max);

        const handleMove = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          // Measure from the resting position, not the drifted one.
          const restX = rect.left - (gsap.getProperty(element, "x") as number);
          const restY = rect.top - (gsap.getProperty(element, "y") as number);
          xTo(clamp((event.clientX - (restX + rect.width / 2)) * strength));
          yTo(clamp((event.clientY - (restY + rect.height / 2)) * strength));
        };
        // Reuse the quickTo setters (a separate tween would kill them).
        const handleLeave = () => {
          xTo(0);
          yTo(0);
        };

        element.addEventListener("pointermove", handleMove);
        element.addEventListener("pointerleave", handleLeave);

        return () => {
          element.removeEventListener("pointermove", handleMove);
          element.removeEventListener("pointerleave", handleLeave);
          gsap.set(element, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    });
  }, [ref, strength, max]);
}
