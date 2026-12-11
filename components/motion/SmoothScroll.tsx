"use client";

import { useEffect } from "react";
import { onMotionReady } from "@/lib/motion";
import { registerSmoothScroll } from "@/lib/smooth-scroll";

/**
 * Same setup as the OmnyKaa site:
 * - Lenis smooth wheel scrolling, driven by GSAP's ticker so ScrollTrigger
 *   scenes stay in sync. Touch keeps native scrolling (Lenis default).
 * - Reduced motion: never started, plain native scrolling.
 * - In-page links (#id or /#id on this page) glide there. Links marked
 *   data-native-scroll (the skip link) keep the browser's jump and focus.
 *
 * Also: the first scroll, key press or tap skips the CSS intro to its end.
 */
export function SmoothScroll() {
  // Skip the intro on the first user input.
  useEffect(() => {
    const root = document.documentElement;
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const skip = () => {
      root.classList.add("intro-skip");
      events.forEach((e) => window.removeEventListener(e, skip));
    };
    events.forEach((e) => window.addEventListener(e, skip, { passive: true, once: true }));
    // The intro has finished by 2s anyway; mark it done so later scroll
    // effects never fight it.
    const done = window.setTimeout(skip, 2200);
    return () => {
      window.clearTimeout(done);
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let destroy: (() => void) | undefined;

    const stopMotion = onMotionReady(({ gsap, ScrollTrigger }) => {
      let disposed = false;

      import("lenis").then(({ default: Lenis }) => {
        if (disposed) return;

        const lenis = new Lenis({
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        registerSmoothScroll(lenis);
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const handleAnchorClick = (event: MouseEvent) => {
          if (event.defaultPrevented || event.button !== 0) return;
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

          const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
          if (!link || link.hasAttribute("data-native-scroll")) return;

          const url = new URL(link.href, window.location.href);
          if (url.pathname !== window.location.pathname || url.hash.length < 2) return;

          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (!target) return;

          event.preventDefault();
          // No offset: Lenis honours html's scroll-padding-top (globals.css),
          // the same clearance the native jump (reduced motion) uses.
          lenis.scrollTo(target);
          history.pushState(null, "", url.hash);
          // A native hash jump moves keyboard focus to the target; keep
          // that, so the next Tab continues inside the section (e.g. the
          // navbar CTA → the ticket's link). No scroll, no ring (CSS).
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        };

        const handleMotionChange = (event: MediaQueryListEvent) => {
          if (event.matches) {
            registerSmoothScroll(null);
            lenis.destroy();
          }
        };

        // Capture phase: runs before next/link's own click handler (React's
        // bubble listener), which then sees defaultPrevented and steps aside,
        // so in-page links glide with Lenis instead of jumping.
        document.addEventListener("click", handleAnchorClick, true);
        reduceMotion.addEventListener("change", handleMotionChange);

        destroy = () => {
          document.removeEventListener("click", handleAnchorClick, true);
          reduceMotion.removeEventListener("change", handleMotionChange);
          gsap.ticker.remove(tick);
          registerSmoothScroll(null);
          lenis.destroy();
        };
      });

      return () => {
        disposed = true;
        destroy?.();
      };
    });

    return stopMotion;
  }, []);

  return null;
}
