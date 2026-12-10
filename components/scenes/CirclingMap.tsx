import { MapCar } from "./MapCar";

/**
 * Zone 2 drawing: a city block seen from above. Decorative (aria-hidden).
 *
 * The markup IS the final frame, so reduced motion and no-JS still tell the
 * story: a faded loop where the car circled, a direct route, and the car
 * parked in the lit free bay. GSAP rewinds it to the start when motion runs.
 *
 * viewBox 630 × 630. Blocks 150 wide at 30 / 240 / 450; streets centred at
 * 210 and 420. The loop circles the centre block (the destination). The
 * free bay is in the lot on the top-right block.
 */

const BLOCKS = [30, 240, 450];

// Loop around the destination block, starting top-left heading right.
export const LOOP_PATH =
  "M236 210 H394 Q420 210 420 236 V394 Q420 420 394 420 H236 Q210 420 210 394 V236 Q210 210 236 210 Z";
// From the same start, straight to the free bay and in, nose up. Ends on
// the bay centre (531.5, 150): bay lines at 515 and 545, 3 wide.
export const DIRECT_PATH = "M236 210 H503.5 Q531.5 210 531.5 182 V150";

export function CirclingMap() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 630 630"
      className="scene-svg block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Streets */}
      <rect width="630" height="630" rx="28" className="fill-sand" />
      <g className="stroke-white" strokeWidth="2" strokeDasharray="10 12" opacity="0.9">
        <path d="M210 0 V630 M420 0 V630 M0 210 H630 M0 420 H630" />
      </g>

      {/* City blocks */}
      {BLOCKS.flatMap((bx) =>
        BLOCKS.map((by) => {
          const isLot = bx === 450 && by === 30;
          const isDestination = bx === 240 && by === 240;
          if (isLot) return null;
          return (
            <g key={`${bx}-${by}`}>
              <rect
                x={bx}
                y={by}
                width="150"
                height="150"
                rx="18"
                className={isDestination ? "fill-champagne-soft" : "fill-surface"}
              />
              {!isDestination ? (
                <>
                  <rect x={bx + 16} y={by + 16} width="56" height="56" rx="8" className="fill-surface-muted" />
                  <rect x={bx + 82} y={by + 16} width="52" height="84" rx="8" className="fill-surface-muted" />
                  <rect x={bx + 16} y={by + 82} width="56" height="52" rx="8" className="fill-surface-muted" />
                </>
              ) : null}
            </g>
          );
        }),
      )}

      {/* Destination pin on the centre block */}
      <circle cx="315" cy="322" r="34" className="fill-gold" opacity="0.18" />
      <path
        d="M315 340 C 302 324 296 314 296 304 A19 19 0 0 1 334 304 C 334 314 328 324 315 340 Z"
        className="fill-ink"
      />
      <circle cx="315" cy="304" r="7" className="fill-champagne" />

      {/* The lot on the top-right block: four bays opening onto the street */}
      <rect x="450" y="30" width="150" height="150" rx="18" className="fill-skeleton" />
      <g className="fill-white">
        <rect x="455" y="116" width="140" height="3" />
        {[455, 485, 515, 545, 575].map((x) => (
          <rect key={x} x={x} y="116" width="3" height="64" />
        ))}
      </g>
      <rect x="462" y="42" width="126" height="56" rx="10" className="fill-surface-muted" />

      {/* Free bay highlight (lit in the final frame) */}
      <g data-free-bay="">
        <rect x="519.5" y="120" width="24" height="60" rx="4" className="fill-green" opacity="0.22" />
        <rect x="519.5" y="120" width="24" height="60" rx="4" className="fill-none stroke-green-deep" strokeWidth="2.5" />
      </g>

      {/* Where you circled (faded in the final frame) */}
      <path
        data-trail=""
        d={LOOP_PATH}
        className="fill-none stroke-gold"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />

      {/* The direct route */}
      <path
        data-direct=""
        d={DIRECT_PATH}
        className="fill-none stroke-green-deep"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Parked cars in the other bays */}
      <MapCar tone="white" x={471.5} y={150} heading={-90} scale={0.44} />
      <MapCar tone="ink" x={501.5} y={150} heading={-90} scale={0.44} />
      <MapCar tone="champagne" x={561.5} y={150} heading={-90} scale={0.44} />

      {/* A couple of cars parked on the street, for life */}
      <MapCar tone="white" x={110} y={436} heading={0} scale={0.44} />
      <MapCar tone="champagne" x={560} y={404} heading={180} scale={0.44} />

      {/* Your car: final frame parked in the free bay */}
      <MapCar tone="green" x={531.5} y={150} heading={-90} scale={0.44} mover />
    </svg>
  );
}
