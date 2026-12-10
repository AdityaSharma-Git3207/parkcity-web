import type { CarTone } from "./LotCar";

/**
 * Small top-down car for map scenes. Drawn centred on (0, 0), heading +x,
 * with its ground shadow inside so the pair moves together. Position comes
 * from the `transform` attribute (the parked, final frame); GSAP takes over
 * the same group when motion runs.
 */

const tones: Record<CarTone, { body: string; glass: string; stroke?: string }> = {
  ink: { body: "fill-ink", glass: "fill-night-line" },
  green: { body: "fill-green-deep", glass: "fill-night-surface" },
  white: { body: "fill-white", glass: "fill-night-surface", stroke: "stroke-line-strong" },
  champagne: { body: "fill-champagne", glass: "fill-night-surface" },
};

export function MapCar({
  tone,
  scale = 0.5,
  x,
  y,
  heading,
  mover = false,
}: {
  tone: CarTone;
  scale?: number;
  x: number;
  y: number;
  heading: number;
  /** The car GSAP drives (data-car). */
  mover?: boolean;
}) {
  const t = tones[tone];
  return (
    <g data-car={mover ? "" : undefined} transform={`translate(${x} ${y}) rotate(${heading})`}>
      <g transform={`scale(${scale})`}>
        <rect x={-46} y={-20} width={98} height={48} rx={15} className="fill-ink" opacity={0.13} />
        <rect
          x={-48}
          y={-24}
          width={96}
          height={48}
          rx={14}
          className={`${t.body} ${t.stroke ?? ""}`}
          strokeWidth={t.stroke ? 2.5 : 0}
        />
        <rect x={-26} y={-19} width={34} height={38} rx={8} className="fill-white" opacity={0.14} />
        <rect x={10} y={-19} width={18} height={38} rx={6} className={t.glass} opacity={0.88} />
        <rect x={-39} y={-17} width={12} height={34} rx={5} className={t.glass} opacity={0.88} />
        <rect x={42} y={-20} width={4} height={9} rx={2} className="fill-champagne" />
        <rect x={42} y={11} width={4} height={9} rx={2} className="fill-champagne" />
      </g>
    </g>
  );
}
