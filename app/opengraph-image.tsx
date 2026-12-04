import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

// The picture shown when the site link is shared (texts, WhatsApp, Instagram DMs, Facebook...).
// Built from the hero text in content/site.ts. Applies to every page, including /privacy.
// To use a photo instead later, replace this file with app/opengraph-image.jpg (1200x630).
export const alt = `${site.name}, ${site.hero.smallLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Natasha's palette (see app/globals.css :root).
const BG = "#e2e2df", FG = "#2b2d42", MUTED = "#3a3d54", ACCENT = "#8d99ae";

export default function OpenGraphImage() {
  const fraunces = readFileSync(join(process.cwd(), "app/fonts/Fraunces-SemiBold.ttf"));
  const mark = readFileSync(join(process.cwd(), "public/images/logo-mark.png")).toString("base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "72px 80px", background: `radial-gradient(ellipse at 75% 30%, #ecebe8 0%, ${BG} 60%)`, color: FG,
        fontFamily: "Fraunces", position: "relative" }}>
        {/* Her T monogram, large on the right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${mark}`} width={243} height={300} alt=""
          style={{ position: "absolute", right: 90, top: 120, opacity: 0.95 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Barber pole, as on the site */}
          <div style={{ width: 64, height: 20, borderRadius: 999, border: `2px solid ${FG}`,
            backgroundImage: `repeating-linear-gradient(-45deg, ${FG} 0 6px, transparent 6px 12px)` }} />
          <div style={{ fontSize: 24, letterSpacing: 6, color: MUTED, textTransform: "uppercase" }}>{site.hero.smallLine}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
          <div style={{ fontSize: 150 }}>{site.hero.headlineLine1}</div>
          <div style={{ fontSize: 150, color: MUTED }}>{site.hero.headlineLine2}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          borderTop: `2px solid ${ACCENT}`, paddingTop: 28 }}>
          <div style={{ fontSize: 44 }}>{site.name}</div>
          <div style={{ fontSize: 26, color: MUTED }}>{site.hero.intro}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" }] },
  );
}
