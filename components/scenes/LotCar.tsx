import type { CSSProperties } from "react";

/**
 * A top-down car, drawn centred on (0, 0) and heading +x (right).
 * 96 × 48 viewBox units. Position and heading come from CSS custom
 * properties (--px, --py, --pr) so the same CSS keyframes can drive any car.
 */

export type CarTone = "ink" | "green" | "white" | "champagne";

const tones: Record<CarTone, { body: string; glass: string; stroke?: string }> = {
  ink: { body: "fill-ink", glass: "fill-night-line" },
  green: { body: "fill-green-deep", glass: "fill-night-surface" },
  white: { body: "fill-white", glass: "fill-night-surface", stroke: "stroke-line-strong" },
  champagne: { body: "fill-champagne", glass: "fill-night-surface" },
};

type Placement = {
  x: number;
  y: number;
  /** Heading in degrees: -90 = nose up, 90 = nose down. */
  heading: number;
  /** Animated cars drive in during the intro (see globals.css). */
  row?: "top" | "bottom";
  delay?: number;
  duration?: number;
};

function placementStyle({ x, y, heading, delay, duration }: Placement, offset?: [number, number]) {
  return {
    "--px": `${x}px`,
    "--py": `${y}px`,
    "--pr": `${heading}deg`,
    ...(offset ? { "--ox": `${offset[0]}px`, "--oy": `${offset[1]}px` } : {}),
    ...(delay !== undefined ? { "--delay": `${delay}s` } : {}),
    ...(duration !== undefined ? { "--dur": `${duration}s` } : {}),
  } as CSSProperties;
}

/** Soft ground shadow. Rendered in a separate layer under all cars. */
export function LotCarShadow(props: Placement) {
  return (
    <g className="lot-car" data-row={props.row} data-shadow="" style={placementStyle(props, [6, 9])}>
      <rect x={-49} y={-23} width={98} height={48} rx={15} className="fill-ink" opacity={0.13} />
    </g>
  );
}

export function LotCar({ tone, ...props }: Placement & { tone: CarTone }) {
  const t = tones[tone];
  return (
    <g className="lot-car" data-row={props.row} style={placementStyle(props)}>
      {/* mirrors */}
      <rect x={4} y={-29} width={8} height={6} rx={2} className={t.body} />
      <rect x={4} y={23} width={8} height={6} rx={2} className={t.body} />
      {/* body */}
      <rect
        x={-48}
        y={-24}
        width={96}
        height={48}
        rx={14}
        className={`${t.body} ${t.stroke ?? ""}`}
        strokeWidth={t.stroke ? 1.5 : 0}
      />
      {/* roof highlight */}
      <rect x={-26} y={-19} width={34} height={38} rx={8} className="fill-white" opacity={0.14} />
      {/* windscreen and rear window */}
      <rect x={10} y={-19} width={18} height={38} rx={6} className={t.glass} opacity={0.88} />
      <rect x={-39} y={-17} width={12} height={34} rx={5} className={t.glass} opacity={0.88} />
      {/* headlights and tail lights */}
      <rect x={42} y={-20} width={4} height={9} rx={2} className="fill-champagne" />
      <rect x={42} y={11} width={4} height={9} rx={2} className="fill-champagne" />
      <rect x={-48} y={-20} width={3} height={8} rx={1.5} className="fill-error-strong" opacity={0.75} />
      <rect x={-48} y={12} width={3} height={8} rx={1.5} className="fill-error-strong" opacity={0.75} />
    </g>
  );
}
