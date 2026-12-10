import { MapCar } from "./MapCar";

/**
 * Zone 3 drawing: a route through three stops. Decorative (aria-hidden);
 * the steps are real text beside it.
 *
 * Final frame (reduced motion / no-JS): route drawn, all three signposts up,
 * car parked in the bay at the end. GSAP rewinds it when motion runs.
 *
 * viewBox 560 × 640. Route points: P1 (70,92) → P2 (292,250) → P3 (470,560).
 * Each stop's signpost stands beside its route point.
 */

export const SEG_A = "M70 92 C 240 92 300 160 292 250";
export const SEG_B = "M292 250 C 284 340 110 350 120 440 C 128 520 370 560 470 560";

const STOPS = [
  { x: 70, y: 172, from: [70, 92] },
  { x: 384, y: 236, from: [292, 250] },
  { x: 470, y: 482, from: [470, 560] },
] as const;

function StopIcon({ index, x, y }: { index: number; x: number; y: number }) {
  if (index === 0) {
    // search
    return (
      <g className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round">
        <circle cx={x - 3} cy={y - 3} r="8" />
        <path d={`M${x + 3} ${y + 3} L${x + 10} ${y + 10}`} />
      </g>
    );
  }
  if (index === 1) {
    // compare: the three verification tones
    return (
      <g>
        <circle cx={x - 12} cy={y} r="5" className="fill-green" />
        <circle cx={x} cy={y} r="5" className="fill-gold" />
        <circle cx={x + 12} cy={y} r="5" className="fill-ink-muted" />
      </g>
    );
  }
  // directions: a turn arrow
  return (
    <g className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x - 8} ${y + 10} V${y - 1} Q${x - 8} ${y - 7} ${x - 2} ${y - 7} H${x + 9}`} />
      <path d={`M${x + 4} ${y - 12} L${x + 9} ${y - 7} L${x + 4} ${y - 2}`} />
    </g>
  );
}

export function FindMap() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 560 640"
      className="scene-svg block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="560" height="640" rx="28" className="fill-sand" />

      {/* Blocks, clear of the route */}
      <g className="fill-surface">
        <rect x="360" y="30" width="170" height="150" rx="18" />
        <rect x="180" y="20" width="140" height="42" rx="12" />
        <rect x="20" y="240" width="120" height="100" rx="16" />
        <rect x="350" y="300" width="180" height="130" rx="18" />
        <rect x="20" y="500" width="80" height="110" rx="16" />
      </g>
      <g className="fill-surface-muted">
        <rect x="376" y="46" width="64" height="58" rx="8" />
        <rect x="452" y="46" width="62" height="118" rx="8" />
        <rect x="366" y="316" width="70" height="98" rx="8" />
        <rect x="448" y="316" width="66" height="44" rx="8" />
      </g>

      {/* The whole route, faint and dashed: where you're headed */}
      <path
        d={`${SEG_A} ${SEG_B.replace("M292 250", "")}`}
        className="fill-none stroke-line-strong"
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />

      {/* The route as you travel it (drawn by scroll) */}
      <g className="fill-none stroke-green-deep" strokeWidth="7" strokeLinecap="round">
        <path data-seg="a" d={SEG_A} />
        <path data-seg="b" d={SEG_B} />
      </g>

      {/* Bay at the end of the route */}
      <g data-end-bay="">
        <rect x="430" y="536" width="80" height="48" rx="8" className="fill-green" opacity="0.2" />
        <rect x="430" y="536" width="80" height="48" rx="8" className="fill-none stroke-green-deep" strokeWidth="2.5" />
      </g>

      {/* Signposts: connector, post, icon */}
      {STOPS.map((stop, i) => (
        <g key={i} data-stop="">
          <path
            d={`M${stop.from[0]} ${stop.from[1]} L${stop.x} ${stop.y}`}
            className="stroke-ink"
            strokeWidth="2"
            strokeDasharray="3 5"
            opacity="0.35"
          />
          <circle cx={stop.x} cy={stop.y} r="30" className="fill-surface stroke-green-deep" strokeWidth="3" />
          <StopIcon index={i} x={stop.x} y={stop.y} />
          <circle cx={stop.x + 22} cy={stop.y - 22} r="11" className="fill-green-deep" />
          <text
            x={stop.x + 22}
            y={stop.y - 17}
            textAnchor="middle"
            className="fill-white font-display font-semibold"
            fontSize="15"
          >
            {i + 1}
          </text>
        </g>
      ))}

      {/* Route points */}
      {STOPS.map((stop, i) => (
        <circle key={i} cx={stop.from[0]} cy={stop.from[1]} r="7" className="fill-cream stroke-green-deep" strokeWidth="3" />
      ))}

      {/* Your car: final frame parked in the end bay */}
      <MapCar tone="green" x={470} y={560} heading={0} scale={0.5} mover />
    </svg>
  );
}
