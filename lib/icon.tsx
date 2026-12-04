import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Her T monogram (light) on an indigo tile - used for the browser tab and iPhone home screen.
// Drawn from public/images/logo-mark-light.png (TEMP until a high-res logo arrives).
export function monogramIcon(px: number) {
  const mark = readFileSync(join(process.cwd(), "public/images/logo-mark-light.png")).toString("base64");
  const h = Math.round(px * 0.78), w = Math.round(h * 239 / 296);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
        background: "#2b2d42", borderRadius: Math.round(px * 0.22) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${mark}`} width={w} height={h} alt="" />
      </div>
    ),
    { width: px, height: px },
  );
}
