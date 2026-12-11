import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { content } from "@/lib/content";

// Generated once at build time. Colours are the app tokens (see globals.css);
// ImageResponse cannot read CSS variables, so the values are repeated here.
const C = {
  cream: "#FAF6EE",
  ink: "#1F1B14",
  inkMuted: "#6B6457",
  lineStrong: "#DCCDAE",
  green: "#168653",
  greenDeep: "#116B42",
  greenSoft: "#E7F2E9",
  gold: "#D6A02E",
  champagne: "#E8C879",
  sand: "#EFE6D2",
  night: "#14120E",
  nightSurface: "#201D17",
  nightMuted: "#2A261E",
  nightLine: "#3A3428",
  nightText: "#FAF6EE",
  nightMutedText: "#B8AE9C",
};

export const alt = content.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Barlow Condensed SemiBold (SIL OFL 1.1, licence in assets/fonts/OFL.txt).
// Satori needs TTF/OTF, so the app's TTF is kept here rather than the woff2
// that next/font serves to browsers.
const [mark, barlow] = await Promise.all([
  readFile(join(process.cwd(), "public/brand/parkcity-mark-512.png")),
  readFile(join(process.cwd(), "assets/fonts/BarlowCondensed-SemiBold.ttf")),
]);
const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

// Top-down lot strip: parked cars and one open bay. Purely illustrative,
// no counts or availability claims.
const BAYS: Array<{ car?: string }> = [
  { car: C.sand },
  { car: C.champagne },
  { car: C.nightMutedText },
  {},
  { car: C.lineStrong },
  { car: C.sand },
  { car: C.inkMuted },
  { car: C.champagne },
];
const BAY_W = 132;
const OPEN = BAYS.findIndex((b) => !b.car);

function Car({ color }: { color: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 76,
        height: 136,
        borderRadius: 18,
        background: color,
        boxShadow: "0 6px 14px rgba(0,0,0,0.35)",
        paddingTop: 18,
      }}
    >
      {/* windscreen + rear window */}
      <div style={{ width: 58, height: 26, borderRadius: 8, background: C.nightSurface, opacity: 0.8 }} />
      <div style={{ width: 58, height: 44 }} />
      <div style={{ width: 54, height: 18, borderRadius: 6, background: C.nightSurface, opacity: 0.7 }} />
    </div>
  );
}

export default async function OpengraphImage() {
  const [line1, line2] = content.hero.titleLines;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: C.cream,
          fontFamily: "Barlow Condensed",
        }}
      >
        {/* Brand + headline */}
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 72px 0", flexGrow: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <img src={markSrc} width={56} height={56} alt="" />
              <span style={{ fontSize: 40, color: C.ink, letterSpacing: 2, textTransform: "uppercase" }}>
                ParkCity
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 28,
                color: C.greenDeep,
                letterSpacing: 3,
                textTransform: "uppercase",
                border: `2px solid ${C.green}`,
                borderRadius: 999,
                padding: "6px 22px",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 999, background: C.green }} />
              {content.hero.eyebrow}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: 132,
              lineHeight: 0.92,
              textTransform: "uppercase",
              letterSpacing: -1,
            }}
          >
            <span style={{ color: C.ink }}>{line1}</span>
            <span style={{ color: C.greenDeep }}>{line2}</span>
          </div>
        </div>

        {/* Lot strip */}
        <div
          style={{
            display: "flex",
            position: "relative",
            height: 196,
            background: C.nightSurface,
            borderTop: `8px solid ${C.gold}`,
            paddingLeft: 72,
          }}
        >
          {BAYS.map((b, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: BAY_W,
                height: 180,
                marginTop: 8,
                borderLeft: `4px solid ${C.nightMutedText}`,
                borderRight: i === BAYS.length - 1 ? `4px solid ${C.nightMutedText}` : "none",
                background: i === OPEN ? "rgba(22,134,83,0.22)" : "transparent",
              }}
            >
              {b.car ? (
                <Car color={b.car} />
              ) : (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 84,
                    height: 84,
                    borderRadius: 999,
                    background: C.green,
                    color: C.nightText,
                    fontSize: 60,
                    boxShadow: `0 0 0 8px rgba(22,134,83,0.35)`,
                  }}
                >
                  P
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Barlow Condensed", data: barlow, weight: 600, style: "normal" }],
    },
  );
}
