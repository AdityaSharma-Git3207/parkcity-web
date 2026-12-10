/**
 * Zone 5 drawing (dusk): an owner's empty plot becomes a listed space. The P
 * sign is planted, three photos are added, the bays are marked, and a stamp
 * lands (the stamp is HTML, see YourSpace.tsx). Decorative (aria-hidden).
 *
 * Final frame (reduced motion / no-JS): everything in place. GSAP rewinds it.
 * No money, coins or earnings imagery, by design.
 *
 * Geometry (viewBox 640 × 560). Everything is placed from named centres:
 *   plot: x 60 … 580, y 220 … 500
 *   sign panel centre (130, 268), post base (130, 470)
 *   bay lines at x 220 / 330 / 440 / 550, y 300 … 480; bay centres x 275 / 385 / 495, y 390
 *   photo centres (230, 118) (370, 104) (510, 124), rotated −6° / 3° / 7°
 *   stamp centre = middle bay centre (385, 390)
 */

export const VIEW = { w: 640, h: 560 };
export const SIGN = { cx: 130, cy: 268, size: 64, baseY: 470 };
export const BAY_LINES_X = [220, 330, 440, 550];
export const BAY_TOP = 300;
export const BAY_BOTTOM = 480;
export const bayCentres = BAY_LINES_X.slice(0, -1).map((x, i) => ({
  x: (x + BAY_LINES_X[i + 1]) / 2,
  y: (BAY_TOP + BAY_BOTTOM) / 2,
}));
export const STAMP = bayCentres[1];
export const PHOTOS = [
  { cx: 230, cy: 118, rot: -6, kind: "entrance" },
  { cx: 370, cy: 104, rot: 3, kind: "bays" },
  { cx: 510, cy: 124, rot: 7, kind: "sign" },
] as const;

// Polaroid: frame 132 × 112 centred on (0, 0); the photo sits higher, with
// the classic thicker bottom margin. The frame rect is the group's box, so
// the box centre is exactly (0, 0).
const FRAME = { w: 132, h: 112 };
const PIC = { x: -58, y: -48, w: 116, h: 80 };

function PhotoContent({ kind }: { kind: (typeof PHOTOS)[number]["kind"] }) {
  const { x, y, w, h } = PIC;
  const ground = y + h * 0.62;
  if (kind === "entrance") {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} className="fill-night-muted" opacity="0.55" />
        <rect x={x} y={ground} width={w} height={y + h - ground} className="fill-night-line" />
        {/* gateway: two pillars and a lintel, opening centred */}
        <rect x={-34} y={y + 14} width={12} height={ground - y - 14} className="fill-surface-muted" />
        <rect x={22} y={y + 14} width={12} height={ground - y - 14} className="fill-surface-muted" />
        <rect x={-38} y={y + 10} width={76} height={10} rx="2" className="fill-surface-muted" />
        <path d={`M-22 ${y + h} L-10 ${ground} H10 L22 ${y + h} Z`} className="fill-night-muted" opacity="0.6" />
      </g>
    );
  }
  if (kind === "bays") {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} className="fill-night-line" />
        <g className="stroke-night-text" strokeWidth="2.5" opacity="0.85">
          <path d={`M${x + 10} ${y + 18} H${x + w - 10}`} />
          {[-36, -12, 12, 36].map((dx) => (
            <path key={dx} d={`M${dx} ${y + 18} L${dx * 1.5} ${y + h}`} />
          ))}
        </g>
      </g>
    );
  }
  // sign
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="fill-night-muted" opacity="0.4" />
      <rect x={-2} y={-4} width={4} height={36} className="fill-surface-muted" />
      <rect x={-17} y={-38} width={34} height={34} rx="7" className="fill-night-gold" />
      <text x="0" y="-21" textAnchor="middle" dominantBaseline="central" fontSize="24" className="fill-night font-display font-semibold">
        P
      </text>
    </g>
  );
}

export function YourSpaceLot() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className="scene-svg block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width={VIEW.w} height={VIEW.h} className="fill-night-muted-surface" />
      {/* Street along the bottom */}
      <rect x="0" y="515" width={VIEW.w} height="45" className="fill-night" />
      <path d="M0 538 H640" className="stroke-night-line" strokeWidth="3" strokeDasharray="18 16" />

      {/* The plot */}
      <rect x="60" y="220" width="520" height="280" rx="18" className="fill-night-surface stroke-night-line" strokeWidth="2" />

      {/* Bay markings (drawn in by scroll) */}
      <g className="fill-none stroke-night-text" strokeWidth="4" strokeLinecap="round" opacity="0.9">
        <path data-line="" d={`M${BAY_LINES_X[0]} ${BAY_TOP} H${BAY_LINES_X[BAY_LINES_X.length - 1]}`} />
        {BAY_LINES_X.map((x) => (
          <path key={x} data-line="" d={`M${x} ${BAY_TOP} V${BAY_BOTTOM}`} />
        ))}
      </g>

      {/* The sign: glow, post and panel. data-sign grows up from its base. */}
      <circle data-glow="" cx={SIGN.cx} cy={SIGN.cy} r="58" className="fill-night-gold" opacity="0.14" />
      <g data-sign="">
        <rect x={SIGN.cx - 3} y={SIGN.cy} width="6" height={SIGN.baseY - SIGN.cy} className="fill-night-muted" />
        <rect
          x={SIGN.cx - SIGN.size / 2}
          y={SIGN.cy - SIGN.size / 2}
          width={SIGN.size}
          height={SIGN.size}
          rx="12"
          className="fill-night-gold"
        />
        <text
          x={SIGN.cx}
          y={SIGN.cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="44"
          className="fill-night font-display font-semibold"
        >
          P
        </text>
      </g>
      <ellipse cx={SIGN.cx} cy={SIGN.baseY} rx="14" ry="4" className="fill-night" opacity="0.6" />

      {/* Photos. Outer group places and tilts; inner group is what GSAP scales. */}
      {PHOTOS.map((p) => (
        <g key={p.kind} transform={`translate(${p.cx} ${p.cy}) rotate(${p.rot})`}>
          <g data-photo="">
            <rect
              x={-FRAME.w / 2}
              y={-FRAME.h / 2}
              width={FRAME.w}
              height={FRAME.h}
              rx="6"
              className="fill-cream"
            />
            <PhotoContent kind={p.kind} />
          </g>
        </g>
      ))}
    </svg>
  );
}
