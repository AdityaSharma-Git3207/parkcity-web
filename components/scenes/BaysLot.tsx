import { MapCar } from "./MapCar";
import type { CarTone } from "./LotCar";

/**
 * Zone 4 drawing: a lot of 12 bays seen from above, each stamped with one
 * of the app's three verification tones. Decorative (aria-hidden); the
 * tiers are real text beside it.
 *
 * Final frame (reduced motion / no-JS): every bay toned and badged, and
 * the green car parked in a confirmed bay. GSAP rewinds it when motion runs.
 *
 * Geometry (viewBox 720 × 460). Everything is placed from the bay centre:
 *   bay column i (0–5): x 60 + 100i … 160 + 100i, centre x = 110 + 100i
 *   top row: y 40 … 190, centre y 115 (cars nose up, badge on the back line y 40)
 *   lane: y 190 … 270, centre line y 230
 *   bottom row: y 270 … 420, centre y 345 (cars nose down, badge on y 420)
 * Phones show the top row and the lane only (the container crops at y 262),
 * so the top row carries all three tones.
 */

export type Tier = "field" | "owner" | "community" | "google";
export type TierTone = "verified" | "community" | "unconfirmed";

export const toneOf = (t: Tier): TierTone =>
  t === "field" || t === "owner" ? "verified" : t === "community" ? "community" : "unconfirmed";

export const BAY_W = 100;
export const BAY_D = 150;
export const bayCx = (col: number) => 110 + 100 * col;
export const ROW_CY = { top: 115, bottom: 345 } as const;
const BACK_Y = { top: 40, bottom: 420 } as const;

type Bay = { row: "top" | "bottom"; col: number; tier: Tier; car?: CarTone };

export const BAYS: Bay[] = [
  { row: "top", col: 0, tier: "field", car: "white" },
  { row: "top", col: 1, tier: "google" },
  { row: "top", col: 2, tier: "community", car: "ink" },
  { row: "top", col: 3, tier: "owner" }, // the green car parks here
  { row: "top", col: 4, tier: "google", car: "champagne" },
  { row: "top", col: 5, tier: "community" },
  { row: "bottom", col: 0, tier: "community", car: "champagne" },
  { row: "bottom", col: 1, tier: "field" },
  { row: "bottom", col: 2, tier: "google", car: "white" },
  { row: "bottom", col: 3, tier: "owner", car: "ink" },
  { row: "bottom", col: 4, tier: "community" },
  { row: "bottom", col: 5, tier: "google", car: "white" },
];

/** Where the green car ends: centre of the top-row owner-confirmed bay. */
export const PARK = { x: bayCx(3), y: ROW_CY.top, heading: -90 };
// Along the lane from off the left edge, then a quarter turn up into the bay.
export const ARRIVE_PATH = `M-70 230 H${PARK.x - 40} Q${PARK.x} 230 ${PARK.x} 190 V${PARK.y}`;

const INSET = 8;

function TierGlyph({ tier }: { tier: Tier }) {
  // Drawn centred on (0, 0) inside a r = 15 badge.
  switch (tier) {
    case "field": // check
      return (
        <path
          d="M-6 0.5 L-2 4.5 L6.5 -4.5"
          className="fill-none stroke-green-deep"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "owner": // shield
      return (
        <path
          d="M0 -7.5 L6.5 -5 V0 C6.5 4 3.5 6.5 0 8 C-3.5 6.5 -6.5 4 -6.5 0 V-5 Z"
          className="fill-green-deep"
        />
      );
    case "community": // two people
      return (
        <g className="fill-gold-deep">
          <circle cx="-3.6" cy="-3.2" r="2.7" />
          <circle cx="3.6" cy="-3.2" r="2.7" />
          <path d="M-9 6.5 C-9 2.3 -6.6 0.6 -3.6 0.6 C-0.6 0.6 1.8 2.3 1.8 6.5 Z" />
          <path d="M-1.8 6.5 C-1.8 2.3 0.6 0.6 3.6 0.6 C6.6 0.6 9 2.3 9 6.5 Z" />
        </g>
      );
    default: // google, unconfirmed: a plain dot
      return <circle r="3.5" className="fill-ink-muted" />;
  }
}

const badgeRing: Record<TierTone, string> = {
  verified: "fill-green-soft stroke-green-deep",
  community: "fill-champagne-soft stroke-gold",
  unconfirmed: "fill-surface stroke-ink-muted",
};

function BayTone({ tier, cx, cy }: { tier: Tier; cx: number; cy: number }) {
  const tone = toneOf(tier);
  const x = cx - BAY_W / 2 + INSET;
  const y = cy - BAY_D / 2 + INSET;
  const w = BAY_W - INSET * 2;
  const h = BAY_D - INSET * 2;
  if (tone === "unconfirmed") {
    return (
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        className="fill-none stroke-ink-muted"
        strokeWidth="2.5"
        strokeDasharray="8 7"
      />
    );
  }
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        className={tone === "verified" ? "fill-green" : "fill-gold"}
        opacity="0.16"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        className={tone === "verified" ? "fill-none stroke-green-deep" : "fill-none stroke-gold"}
        strokeWidth="3"
      />
    </g>
  );
}

export function BaysLot() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 720 460"
      className="scene-svg block h-full w-full"
      preserveAspectRatio="xMidYMin slice"
    >
      <rect width="720" height="460" className="fill-sand" />

      {/* Bay lines: 3 wide, centred on the bay edges */}
      <g className="fill-white">
        {(["top", "bottom"] as const).map((row) => {
          const y0 = row === "top" ? 40 : 270;
          return (
            <g key={row}>
              <rect x="58.5" y={BACK_Y[row] - 1.5} width="603" height="3" />
              {Array.from({ length: 7 }, (_, i) => (
                <rect key={i} x={60 + 100 * i - 1.5} y={y0} width="3" height={BAY_D} />
              ))}
            </g>
          );
        })}
      </g>
      {/* Lane centre line */}
      <path d="M0 230 H720" className="stroke-white" strokeWidth="2" strokeDasharray="14 14" opacity="0.9" />

      {/* Tones (data-tone groups are stamped in by tier) */}
      {BAYS.map((b) => (
        <g key={`t-${b.row}-${b.col}`} data-tone={toneOf(b.tier)}>
          <BayTone tier={b.tier} cx={bayCx(b.col)} cy={ROW_CY[b.row]} />
        </g>
      ))}

      {/* Parked cars, centred in their bays */}
      {BAYS.filter((b) => b.car).map((b) => (
        <MapCar
          key={`c-${b.row}-${b.col}`}
          tone={b.car!}
          x={bayCx(b.col)}
          y={ROW_CY[b.row]}
          heading={b.row === "top" ? -90 : 90}
          scale={1.05}
        />
      ))}

      {/* Badges on the back line of each bay. The outer group places the
          badge centre; the inner group is what GSAP scales (its box is the
          r = 15 ring, centred on 0,0). */}
      {BAYS.map((b) => (
        <g key={`b-${b.row}-${b.col}`} transform={`translate(${bayCx(b.col)} ${BACK_Y[b.row]})`}>
          <g data-badge={toneOf(b.tier)}>
            <circle
              r="15"
              className={badgeRing[toneOf(b.tier)]}
              strokeWidth="2"
              strokeDasharray={b.tier === "google" ? "4 3" : undefined}
            />
            <TierGlyph tier={b.tier} />
          </g>
        </g>
      ))}

      {/* The arrival route (invisible; the car follows it) */}
      <path data-arrive="" d={ARRIVE_PATH} fill="none" stroke="none" />

      {/* Your car: final frame parked in the owner-confirmed bay */}
      <MapCar tone="green" x={PARK.x} y={PARK.y} heading={PARK.heading} scale={1.05} mover />
    </svg>
  );
}
