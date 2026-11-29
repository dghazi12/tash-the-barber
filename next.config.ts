import type { NextConfig } from "next";
import path from "node:path";

// Security headers: rules sent with every page that tell browsers how to treat the site.
// The site only loads its own files (fonts are self-hosted, YouTube thumbnails go through
// /_next/image), so the content policy can be strict. 'unsafe-inline' scripts are needed
// for Next's inline page data and the JSON-LD blocks without making every page dynamic.
// If you add analytics, embeds or any third-party script, update content-security-policy.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",   // no other site may show this one inside a frame (clickjacking)
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Dev server needs looser rules (hot reload), so the content policy only applies in production.
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
    : []),
  { key: "X-Frame-Options", value: "DENY" },                         // older browsers' version of frame-ancestors
  { key: "X-Content-Type-Options", value: "nosniff" },               // don't guess file types
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }, // share only the domain with other sites
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },  // always use https (2 years)
];

const nextConfig: NextConfig = {
  // A stray lockfile in the parent folder makes Next guess the wrong workspace root.
  // Pin it for both file tracing and Turbopack (the default bundler from Next 16).
  outputFileTracingRoot: path.join(__dirname),
  turbopack: { root: path.join(__dirname) },
  // Don't advertise "X-Powered-By: Next.js" on every response.
  poweredByHeader: false,
  // YouTube thumbnails for the Watch section.
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
export default nextConfig;
