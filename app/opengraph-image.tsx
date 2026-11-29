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

const INK = "#0b0b0b", BONE = "#f2ede4", SMOKE = "#cacaca", ASH = "#2a2a2a";

export default function OpenGraphImage() {
  const fraunces = readFileSync(join(process.cwd(), "app/fonts/Fraunces-SemiBold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "72px 80px", background: `radial-gradient(ellipse at 75% 30%, #2b2620 0%, ${INK} 65%)`, color: BONE,
        fontFamily: "Fraunces" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Barber pole, as on the site */}
          <div style={{ width: 64, height: 20, borderRadius: 999, border: `2px solid ${BONE}`,
            backgroundImage: `repeating-linear-gradient(-45deg, ${BONE} 0 6px, transparent 6px 12px)` }} />
          <div style={{ fontSize: 24, letterSpacing: 6, color: SMOKE, textTransform: "uppercase" }}>{site.hero.smallLine}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
          <div style={{ fontSize: 150 }}>{site.hero.headlineLine1}</div>
          <div style={{ fontSize: 150, color: SMOKE }}>{site.hero.headlineLine2}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          borderTop: `2px solid ${ASH}`, paddingTop: 28 }}>
          <div style={{ fontSize: 44 }}>{site.name}</div>
          <div style={{ fontSize: 26, color: SMOKE }}>{site.hero.intro}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" }] },
  );
}
