"use client";

import { useEffect, useRef } from "react";
import { onMotionReady } from "@/lib/motion";

// Desktop pointers only. Touch, small screens and reduced motion never
// start it, and the glow stays at opacity 0.
const HEADLIGHT_MQ = "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * A soft headlight glow that follows the cursor across the night zone. Put
 * it first inside a `relative` container; it positions itself in that
 * container's coordinates. Listeners are attached only while the zone is on
 * screen (IntersectionObserver), so off-screen it does no work at all.
 * Moves with transform and fades with opacity only.
 */
export function Headlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return onMotionReady(({ gsap }) => {
      const glow = ref.current;
      const zone = glow?.parentElement;
      if (!glow || !zone) return;

      const mm = gsap.matchMedia();
      mm.add(HEADLIGHT_MQ, () => {
        const xTo = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3" });
        let pointer: { x: number; y: number } | null = null;
        let shown = false;
        let listening = false;

        const place = () => {
          if (!pointer) return;
          const box = zone.getBoundingClientRect();
          xTo(pointer.x - box.left);
          yTo(pointer.y - box.top);
        };
        const handleMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          pointer = { x: event.clientX, y: event.clientY };
          if (!shown) {
            // First move: jump there, then fade in.
            const box = zone.getBoundingClientRect();
            gsap.set(glow, { x: pointer.x - box.left, y: pointer.y - box.top });
            gsap.to(glow, { opacity: 1, duration: 0.4, overwrite: "auto" });
            shown = true;
          }
          place();
        };
        const handleLeave = () => {
          pointer = null;
          shown = false;
          gsap.to(glow, { opacity: 0, duration: 0.4, overwrite: "auto" });
        };
        // Content scrolls under a still cursor: keep the glow under it.
        const handleScroll = () => place();

        const start = () => {
          if (listening) return;
          listening = true;
          zone.addEventListener("pointermove", handleMove);
          zone.addEventListener("pointerleave", handleLeave);
          window.addEventListener("scroll", handleScroll, { passive: true });
        };
        const stop = () => {
          if (!listening) return;
          listening = false;
          zone.removeEventListener("pointermove", handleMove);
          zone.removeEventListener("pointerleave", handleLeave);
          window.removeEventListener("scroll", handleScroll);
          handleLeave();
        };

        const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
        observer.observe(zone);
        return () => {
          observer.disconnect();
          stop();
        };
      });
      return () => mm.revert();
    });
  }, []);

  return (
    <div
      ref={ref}
      data-headlight=""
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -mt-[320px] -ml-[320px] size-[640px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-champagne)_15%,transparent)_0%,transparent_62%)] opacity-0"
    />
  );
}
