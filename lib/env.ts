import { site } from "@/content/site";

// Search engines may only index the site once it's live on the real domain.
// Set SITE_LIVE=true in Vercel (Settings -> Environment Variables, Production) at launch.
// Until then - locally and on test URLs like *.vercel.app - pages say "noindex"
// and robots.txt blocks crawlers, so Google never indexes a test copy.
export const isLive = process.env.SITE_LIVE === "true";

// Address used for share previews and canonical links. Before launch on Vercel this is the
// project's *.vercel.app address (set automatically by Vercel), so a shared test link shows
// its preview image; after launch it's the real domain from site.ts.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = !isLive && vercelUrl ? `https://${vercelUrl}` : site.siteUrl;
