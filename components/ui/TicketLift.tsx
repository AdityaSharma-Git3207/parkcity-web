"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The ticket box. Hover (real hover devices) and keyboard focus lift the
 * barrier in pure CSS (see .ticket in globals.css). Touch has no hover, so
 * a tap anywhere on the ticket sets data-lifted, and a tap elsewhere lowers
 * it again. The barrier is decoration: it never blocks the link, so a tap
 * on the button lifts it AND follows the link in the same tap.
 */
export function TicketLift({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    if (!lifted) return;
    const lower = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setLifted(false);
    };
    document.addEventListener("pointerdown", lower);
    return () => document.removeEventListener("pointerdown", lower);
  }, [lifted]);

  return (
    <div
      ref={ref}
      data-lifted={lifted ? "" : undefined}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") setLifted(true);
      }}
      className={className}
    >
      {children}
    </div>
  );
}
