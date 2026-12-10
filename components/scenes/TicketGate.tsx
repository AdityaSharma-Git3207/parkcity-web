/**
 * The boom barrier on the exit ticket, seen from the side. Decorative
 * (aria-hidden). The arm (.ticket-arm, see globals.css) rotates about the
 * pivot when the ticket is hovered, focused or tapped.
 *
 * Geometry (viewBox 400 × 160), all from named points:
 *   pivot (38, 104): centre of the housing (x 20 … 56) and of the arm's height
 *   arm: x 32 … 372, y 99 … 109 (centre line y 104), rests on the post at x 372
 *   rest post centre x 372 (x 366 … 378), y 109 … 146; ground at y 146
 * The panel is tall enough that a lifted arm shows its first two stripes.
 */

export const GATE = {
  w: 400,
  h: 160,
  pivot: { x: 38, y: 104 },
  arm: { x0: 32, x1: 372, h: 10 },
  housing: { x: 20, w: 36, top: 94 },
  post: { cx: 372, w: 12 },
  ground: 146,
  liftDeg: -72, // must match .ticket-arm in globals.css
};

const STRIPES = [70, 120, 170, 220, 270, 320]; // 26 wide, every 50

export function TicketGate() {
  const { pivot, arm, housing, post, ground } = GATE;
  const armY = pivot.y - arm.h / 2;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${GATE.w} ${GATE.h}`}
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width={GATE.w} height={GATE.h} rx="16" className="fill-sand" />
      <rect x="0" y={ground} width={GATE.w} height={GATE.h - ground} className="fill-skeleton" />
      <path d={`M0 ${ground} H${GATE.w}`} className="stroke-line-strong" strokeWidth="2" />
      <path d={`M120 ${ground + 7} H400`} className="stroke-white" strokeWidth="2" strokeDasharray="16 14" />

      {/* Rest post the arm lies on when closed */}
      <rect
        x={post.cx - post.w / 2}
        y={pivot.y + arm.h / 2}
        width={post.w}
        height={ground - pivot.y - arm.h / 2}
        rx="3"
        className="fill-ink-muted"
      />

      {/* Housing */}
      <rect
        x={housing.x}
        y={housing.top}
        width={housing.w}
        height={ground - housing.top}
        rx="6"
        className="fill-ink"
      />
      <rect x={housing.x + 6} y={housing.top + 24} width={housing.w - 12} height="9" rx="3" className="fill-champagne" opacity="0.7" />

      {/* The arm */}
      <g className="ticket-arm" data-arm="">
        <rect
          x={arm.x0}
          y={armY}
          width={arm.x1 - arm.x0}
          height={arm.h}
          rx={arm.h / 2}
          className="fill-white stroke-ink"
          strokeWidth="1.5"
        />
        <g className="fill-ink">
          {STRIPES.map((x) => (
            <rect key={x} x={x} y={armY + 0.75} width="26" height={arm.h - 1.5} />
          ))}
        </g>
      </g>

      {/* Pivot cap (on top, symmetric, so it never needs to rotate) */}
      <circle data-pivot="" cx={pivot.x} cy={pivot.y} r="7" className="fill-gold stroke-ink" strokeWidth="2" />
    </svg>
  );
}
