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
  line: "#ECE4D3",
  greenDeep: "#116B42",
  greenSoft: "#E7F2E9",
  goldDeep: "#8C6410",
  champagneSoft: "#F6ECD2",
  surfaceMuted: "#F6EFE1",
  white: "#FFFFFF",
};

export const alt = content.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = await readFile(join(process.cwd(), "public/brand/parkcity-mark-512.png"));
const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

export default async function OpengraphImage() {
  const badges = [
    { label: "Owner confirmed", bg: C.greenSoft, fg: C.greenDeep },
    { label: "Community reported", bg: C.champagneSoft, fg: C.goldDeep },
    { label: "Google · Unconfirmed", bg: C.surfaceMuted, fg: C.inkMuted },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: C.cream,
          padding: 72,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={markSrc} width={64} height={64} alt="" />
            <span style={{ fontSize: 44, fontWeight: 700, color: C.ink, letterSpacing: -0.5 }}>ParkCity</span>
          </div>
          <div
            style={{
              marginTop: 44,
              fontSize: 64,
              lineHeight: 1.08,
              fontWeight: 700,
              color: C.ink,
              letterSpacing: -1.5,
            }}
          >
            {content.hero.titleLines.join(" ")}
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: C.greenDeep, fontWeight: 600 }}>
            {content.hero.eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {badges.map((b) => (
            <div
              key={b.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: b.bg,
                color: b.fg,
                borderRadius: 999,
                padding: "14px 26px",
                fontSize: 26,
                fontWeight: 600,
                border: `2px solid ${C.white}`,
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 999, background: b.fg }} />
              {b.label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
