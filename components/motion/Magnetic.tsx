"use client";

import { useRef, type ReactNode } from "react";
import { useMagnetic } from "./useMagnetic";

/** Wraps a button or link so it drifts toward the cursor (desktop only). */
export function Magnetic({
  children,
  strength = 0.3,
  max = 12,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useMagnetic(ref, { strength, max });
  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}
