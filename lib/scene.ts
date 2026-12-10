"use client";

import type { Motion } from "./motion";

export type SceneMode = "desktop" | "mobile";

/**
 * One timeline per scene, built the same way for both modes:
 *
 * - desktop: scrubbed by scroll across the scene's CSS-sticky track
 *   (start "top top" → end "bottom bottom"). Off-screen it simply doesn't
 *   move, so it costs nothing.
 * - mobile: a short one-shot that plays when the drawing comes into view,
 *   pauses when it leaves, resumes when it comes back. `fitMobile` squeezes
 *   it to `seconds` after the sequence is built.
 *
 * Create it inside gsap.matchMedia().add() so it is reverted with the
 * media query (resize, reduced motion turned on, unmount).
 */
export function createSceneTimeline(
  { gsap, ScrollTrigger }: Motion,
  section: HTMLElement,
  visual: Element,
  mode: SceneMode,
) {
  if (mode === "desktop") {
    return gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.8 },
    });
  }

  const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
  ScrollTrigger.create({
    trigger: visual,
    start: "top 75%",
    end: "bottom top",
    onEnter: () => tl.play(),
    onEnterBack: () => tl.resume(),
    onLeave: () => tl.pause(),
    onLeaveBack: () => tl.pause(),
  });
  return tl;
}

/** Squeeze a built one-shot timeline to roughly `seconds` long. */
export function fitMobile(tl: gsap.core.Timeline, seconds: number) {
  const d = tl.duration();
  if (d > 0) tl.timeScale(d / seconds);
}

/** Place a map car: its centre on (x, y), nose pointing along `heading` degrees. */
export function placeCar(car: Element, x: number, y: number, heading: number) {
  car.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${heading.toFixed(2)})`);
}

/**
 * Drive a map car along an SVG path. Each frame puts the car's centre exactly
 * on the path point and turns its nose along the path's direction there, by
 * writing the same `translate() rotate()` attribute the markup uses.
 *
 * This deliberately avoids GSAP's own x/y/rotation on the car: for SVG, GSAP
 * resolves the transform origin from the group's bounding box, and with
 * autoRotate that drifts the car off the line on every turn.
 */
export function drive(
  tl: gsap.core.Timeline,
  car: Element,
  path: SVGPathElement,
  vars: { duration: number; ease?: string },
  at: number,
) {
  const len = path.getTotalLength();
  const proxy = { p: 0 };
  tl.to(
    proxy,
    {
      p: 1,
      duration: vars.duration,
      ease: vars.ease ?? "none",
      onUpdate: () => {
        const l = proxy.p * len;
        const pt = path.getPointAtLength(l);
        // Heading from a short chord around the point (clamped at the ends).
        const a = path.getPointAtLength(Math.max(0, l - 1));
        const b = path.getPointAtLength(Math.min(len, l + 1));
        const heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        placeCar(car, pt.x, pt.y, heading);
      },
    },
    at,
  );
}

/**
 * Text steps beside a scene: on desktop the active one is full strength and
 * the others are dimmed (never hidden, so every line stays readable).
 */
export function stepTo(tl: gsap.core.Timeline, steps: Element[], index: number, at: number) {
  steps.forEach((step, i) => {
    tl.to(step, { opacity: i === index ? 1 : 0.32, duration: 0.15 }, at);
  });
}
