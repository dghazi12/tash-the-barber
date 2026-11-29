import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// iPhone home-screen icon, rendered from app/icon.svg (PLACEHOLDER until the logo arrives).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const svg = readFileSync(join(process.cwd(), "app/icon.svg")).toString("base64");
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`data:image/svg+xml;base64,${svg}`} width={180} height={180} alt="" />,
    size,
  );
}
