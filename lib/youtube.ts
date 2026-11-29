// Pulls videos straight from YouTube's public feeds (no API key):
//   channel feed  -> her 15 newest uploads      -> "The Cuts" tab
//   playlist feed -> the vlogs playlist (max 15) -> "Vlogs" tab
// Results are cached and re-checked about once an hour (see `revalidate` in
// app/page.tsx). If YouTube can't be reached, the backup list in site.ts is used.
import { backupVideos, featuredLabel, pinnedFeatured, youtubeSettings, type Video } from "@/lib/content";

const REVALIDATE_SECONDS = 3600;

type FeedEntry = { id: string; title: string; published: string; isShort: boolean };

const decode = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

async function fetchFeed(query: string): Promise<FeedEntry[] | null> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${query}`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
      const id = e.match(/<yt:videoId>([^<]+)</)?.[1];
      const title = e.match(/<title>([^<]*)</)?.[1];
      if (!id || !title) return [];
      return [{
        id,
        title: decode(title),
        published: e.match(/<published>([^<]+)</)?.[1] ?? "",
        isShort: /<link rel="alternate" href="[^"]*\/shorts\//.test(e),
      }];
    });
  } catch (err) {
    console.warn(`[youtube] couldn't load feed (${query}): ${(err as Error).message} - using backup videos from site.ts.`);
    return null;
  }
}

// Title for a pinned video that isn't in either feed (e.g. an older upload).
async function lookupTitle(id: string): Promise<string | null> {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`,
      { next: { revalidate: REVALIDATE_SECONDS } });
    return res.ok ? ((await res.json()) as { title?: string }).title ?? null : null;
  } catch { return null; }
}

export type Featured = Video & { label: string };

export async function getVideos(): Promise<{ featured: Featured | null; videos: Video[]; source: "youtube" | "backup" }> {
  const { channelId, vlogsPlaylistId, videosPerTab, includeShorts } = youtubeSettings;
  const [uploads, vlogFeed] = await Promise.all([
    fetchFeed(`channel_id=${channelId}`),
    vlogsPlaylistId ? fetchFeed(`playlist_id=${vlogsPlaylistId}`) : Promise.resolve([] as FeedEntry[]),
  ]);

  // ---- Backup: YouTube unreachable -------------------------------------------
  if (!uploads || !vlogFeed) {
    const first = backupVideos[0];
    const featured: Featured | null = pinnedFeatured
      ? { id: pinnedFeatured.id, title: pinnedFeatured.title || backupVideos.find((v) => v.id === pinnedFeatured!.id)?.title || "", category: "cut", label: featuredLabel }
      : first ? { ...first, label: featuredLabel } : null;
    const ok = featured && featured.title ? featured : null;
    return { featured: ok, videos: backupVideos.filter((v) => v.id !== ok?.id), source: "backup" };
  }

  // ---- Live from YouTube -----------------------------------------------------
  const keep = (e: FeedEntry) => includeShorts || !e.isShort;
  const vlogIds = new Set(vlogFeed.map((e) => e.id));
  const byNewest = (a: FeedEntry, b: FeedEntry) => b.published.localeCompare(a.published);

  let featured: Featured | null = null;
  if (pinnedFeatured) {
    const known = [...uploads, ...vlogFeed].find((e) => e.id === pinnedFeatured!.id);
    const title = pinnedFeatured.title || known?.title || (await lookupTitle(pinnedFeatured.id));
    if (title) featured = { id: pinnedFeatured.id, title, category: vlogIds.has(pinnedFeatured.id) ? "vlog" : "cut", label: featuredLabel };
    else console.warn(`[youtube] couldn't find a title for the highlighted video ${pinnedFeatured.id} - add one in site.ts.`);
  } else {
    const newest = uploads.filter(keep)[0];
    if (newest) featured = { id: newest.id, title: newest.title, category: vlogIds.has(newest.id) ? "vlog" : "cut", label: featuredLabel };
  }

  const notFeatured = (e: FeedEntry) => e.id !== featured?.id;
  const cuts = uploads.filter((e) => keep(e) && !vlogIds.has(e.id) && notFeatured(e)).slice(0, videosPerTab);
  const vlogs = [...vlogFeed].sort(byNewest).filter((e) => keep(e) && notFeatured(e)).slice(0, videosPerTab);

  return {
    featured,
    videos: [
      ...cuts.map((e) => ({ id: e.id, title: e.title, category: "cut" as const })),
      ...vlogs.map((e) => ({ id: e.id, title: e.title, category: "vlog" as const })),
    ],
    source: "youtube",
  };
}
