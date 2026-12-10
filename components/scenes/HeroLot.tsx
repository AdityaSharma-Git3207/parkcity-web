import { LotCar, LotCarShadow, type CarTone } from "./LotCar";

/**
 * Hero illustration: the entrance of a parking lot seen from above.
 * Decorative only (aria-hidden). Animated by CSS keyframes in globals.css;
 * every element's resting style is its final, parked state.
 *
 * viewBox 1440 × 420. The gate and P sign sit at the left so they stay in
 * view when the strip is cropped on phones (xMinYMax slice).
 *
 * Geometry:
 *   top bays      y 20-164, centre y 92   (cars nose up)
 *   drive lane    y 164-264, cars drive at y 196
 *   bottom bays   y 264-408, centre y 336 (cars nose down)
 *   bay lines     x = 300 + 112·i, bay k centre x = 358.5 + 112·k
 */

const BAY_LINES = Array.from({ length: 11 }, (_, i) => 300 + 112 * i);
const bayX = (k: number) => 358.5 + 112 * k;
const TOP_Y = 92;
const BOTTOM_Y = 336;

type CarSpec = {
  tone: CarTone;
  x: number;
  y: number;
  heading: number;
  row?: "top" | "bottom";
  delay?: number;
  duration?: number;
};

// Already parked when the page opens.
const parked: CarSpec[] = [
  { tone: "ink", x: bayX(0), y: TOP_Y, heading: -90 },
  { tone: "white", x: bayX(4), y: TOP_Y, heading: -90 },
  { tone: "green", x: bayX(9), y: TOP_Y, heading: -90 },
  { tone: "champagne", x: bayX(0), y: BOTTOM_Y, heading: 90 },
  { tone: "ink", x: bayX(5), y: BOTTOM_Y, heading: 90 },
  { tone: "white", x: bayX(8), y: BOTTOM_Y, heading: 90 },
];

// Drive in through the gate during the intro.
const arriving: CarSpec[] = [
  { tone: "green", x: bayX(1), y: TOP_Y, heading: -90, row: "top", delay: 0.5, duration: 1.0 },
  { tone: "champagne", x: bayX(2), y: BOTTOM_Y, heading: 90, row: "bottom", delay: 0.68, duration: 1.05 },
  { tone: "white", x: bayX(7), y: TOP_Y, heading: -90, row: "top", delay: 0.82, duration: 1.08 },
];

export function HeroLot() {
  const cars = [...parked, ...arriving];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMinYMid slice"
    >
      {/* Ground */}
      <rect width="1440" height="420" className="fill-sand" />
      <rect width="1440" height="6" className="fill-line-strong" />

      {/* Bay markings */}
      <g className="fill-white">
        <rect x="300" y="20" width="1140" height="5" />
        <rect x="300" y="403" width="1140" height="5" />
        {BAY_LINES.map((x) => (
          <g key={x}>
            <rect x={x} y="20" width="5" height="144" />
            <rect x={x} y="264" width="5" height="144" />
          </g>
        ))}
      </g>

      {/* Lane centre line (the wayfinding stripe) and entry arrow */}
      <g className="fill-gold" opacity="0.55">
        {Array.from({ length: 23 }, (_, i) => (
          <rect key={i} x={i * 64} y="212" width="34" height="4" rx="2" />
        ))}
      </g>
      <path d="M40 188 h46 v-9 l24 17 l-24 17 v-9 h-46 z" className="fill-white" opacity="0.9" />

      {/* Planter by the entrance */}
      <rect x="24" y="290" width="236" height="108" rx="30" className="fill-green-soft" />
      <circle cx="78" cy="340" r="30" className="fill-green" opacity="0.85" />
      <circle cx="70" cy="332" r="14" className="fill-green-bright" opacity="0.45" />
      <circle cx="148" cy="356" r="24" className="fill-green-deep" opacity="0.85" />
      <circle cx="142" cy="350" r="10" className="fill-green-bright" opacity="0.4" />
      <circle cx="214" cy="336" r="28" className="fill-green" opacity="0.85" />
      <circle cx="206" cy="328" r="12" className="fill-green-bright" opacity="0.45" />

      {/* Ground shadows (under every car) */}
      {cars.map((c) => (
        <LotCarShadow key={`s-${c.tone}-${c.x}-${c.y}`} {...c} />
      ))}

      {/* Cars */}
      {cars.map((c) => (
        <LotCar key={`c-${c.tone}-${c.x}-${c.y}`} {...c} />
      ))}

      {/* P sign: dim letter underneath, lit letter and glow flicker on */}
      <rect x="104" y="118" width="12" height="34" rx="4" className="fill-ink" opacity="0.14" />
      <g className="lot-glow">
        <circle cx="110" cy="88" r="64" className="fill-champagne" opacity="0.5" />
      </g>
      <rect x="80" y="58" width="60" height="60" rx="14" className="fill-ink" />
      <text
        x="110"
        y="104"
        textAnchor="middle"
        className="fill-night-line font-display font-semibold"
        fontSize="46"
      >
        P
      </text>
      <g className="lot-glow">
        <text
          x="110"
          y="104"
          textAnchor="middle"
          className="fill-champagne font-display font-semibold"
          fontSize="46"
        >
          P
        </text>
      </g>

      {/* Gate booth */}
      <rect x="198" y="126" width="38" height="38" rx="8" className="fill-ink" />
      <rect x="204" y="132" width="26" height="8" rx="3" className="fill-champagne" opacity="0.7" />

      {/* Barrier arm: shadow, then arm. Outer <g>s are for the scroll-out
          animation (it closes behind you); inner .lot-barrier lifts in the
          intro. Pivot (217, 166). */}
      <g data-barrier-shadow="">
        <g className="lot-barrier lot-barrier-shadow" style={{ transformOrigin: "222px 173px" }}>
          <rect x="217" y="173" width="10" height="94" rx="5" className="fill-ink" opacity="0.13" />
        </g>
      </g>
      <g data-barrier="">
        <g className="lot-barrier">
          <rect x="212" y="166" width="10" height="94" rx="5" className="fill-white" />
          <g className="fill-ink">
            <rect x="212" y="180" width="10" height="12" />
            <rect x="212" y="206" width="10" height="12" />
            <rect x="212" y="232" width="10" height="12" />
          </g>
        </g>
        <circle cx="217" cy="166" r="8" className="fill-ink" />
        <circle cx="217" cy="166" r="3" className="fill-gold" />
      </g>
    </svg>
  );
}
