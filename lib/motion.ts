"use client";

/**
 * Lazy motion runtime.
 *
 * GSAP, ScrollTrigger, MotionPath and DrawSVG are loaded only after the page
 * has painted and the browser is idle, so they never compete with the first
 * paint (the hero intro is pure CSS). Every scene asks for them through
 * `onMotionReady`, which also handles cleanup if the component unmounts first.
 */

import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

export type Motion = {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
};

let motionPromise: Promise<Motion> | null = null;

export function loadMotion(): Promise<Motion> {
  motionPromise ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/DrawSVGPlugin"),
  ]).then(([gsapModule, st, ds]) => {
    const { gsap } = gsapModule;
    // Map cars are driven by lib/scene.ts `drive`, so no MotionPathPlugin.
    gsap.registerPlugin(st.ScrollTrigger, ds.DrawSVGPlugin);
    // Mobile address bars resize the viewport while scrolling; don't
    // recalculate every trigger for that.
    st.ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return motionPromise;
}

/** Run `fn` when the browser is idle (or after `timeout` ms at the latest). */
export function whenIdle(fn: () => void, timeout = 1200): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 200);
  return () => window.clearTimeout(id);
}

/**
 * Load GSAP when idle, then call `setup`. `setup` may return a cleanup.
 * Returns a cleanup for useEffect.
 */
export function onMotionReady(setup: (motion: Motion) => void | (() => void)): () => void {
  let cancelled = false;
  let cleanup: void | (() => void);

  const cancelIdle = whenIdle(() => {
    loadMotion().then((motion) => {
      if (!cancelled) cleanup = setup(motion);
    });
  });

  return () => {
    cancelled = true;
    cancelIdle();
    if (typeof cleanup === "function") cleanup();
  };
}

/** Media queries shared by every scene (gsap.matchMedia conditions). */
export const MQ = {
  // Desktop: scroll-scrubbed scenes inside CSS-sticky tracks. Must match the
  // sticky media query in globals.css. Below 640px tall a held frame can't
  // fit its text, so those windows get the one-shot instead.
  desktop: "(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
  // Phones (and very short windows): one-shot timelines that play when the
  // scene comes into view. Exactly the complement of `desktop`.
  mobile:
    "(max-width: 767px) and (prefers-reduced-motion: no-preference), (max-height: 639px) and (prefers-reduced-motion: no-preference)",
} as const;
