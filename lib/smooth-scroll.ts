/**
 * Lets other code pause Lenis (the smooth wheel scroll set up in
 * components/motion/SmoothScroll.tsx), for example while a modal is open.
 *
 * Pauses are counted, and a Lenis instance that starts while something is
 * paused starts stopped, so a dialog opened before Lenis loads still holds
 * the page still.
 */

type Pausable = { stop(): void; start(): void };

let lenis: Pausable | null = null;
let pauses = 0;

export function registerSmoothScroll(instance: Pausable | null) {
  lenis = instance;
  if (lenis && pauses > 0) lenis.stop();
}

export function pauseSmoothScroll() {
  pauses += 1;
  lenis?.stop();
}

export function resumeSmoothScroll() {
  pauses = Math.max(0, pauses - 1);
  if (pauses === 0) lenis?.start();
}
