// Reads content/site.ts, checks it, and turns it into what the page needs.
// Anything the editor gets wrong is collected and shown as ONE plain-English
// message (Next's error overlay in the preview; a failed build in production,
// which leaves the live site untouched).
import fs from "node:fs";
import path from "node:path";
import { site } from "@/content/site";
import { isLive } from "@/lib/env";

export { site };

const problems: string[] = [];
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const label = (kind: string, i: number, name?: string) => `${kind} ${i + 1}${name ? ` ("${name}")` : ""}`;

// --- YouTube -----------------------------------------------------------------
// Accepts youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID, /live/ID, or a bare ID.
export function youtubeId(link: string): string | null {
  const s = link.trim();
  const m =
    s.match(/youtu\.be\/([\w-]{6,})/) ??
    s.match(/[?&]v=([\w-]{6,})/) ??
    s.match(/youtube\.com\/(?:shorts|embed|live)\/([\w-]{6,})/);
  if (m) return m[1];
  return /^[\w-]{6,}$/.test(s) ? s : null;
}

export type Video = { id: string; title: string; category: "cut" | "vlog" };

function toCategory(v: string): Video["category"] | null {
  const c = v.toLowerCase().replace(/^the\s+/, "");
  if (c === "cut" || c === "cuts") return "cut";
  if (c === "vlog" || c === "vlogs") return "vlog";
  return null;
}

// --- Highlighted video (optional pin) ---------------------------------------
// Empty link = newest upload, chosen in lib/youtube.ts. A pinned link's title is
// optional; if empty it's taken from YouTube.
const f = site.watch.featured as { label?: string; link?: string; title?: string };
export const featuredLabel = text(f.label);
export let pinnedFeatured: { id: string; title: string } | null = null;
if (text(f.link)) {
  const id = youtubeId(text(f.link));
  if (!id) problems.push(`Highlighted video: couldn't find a YouTube video in the link "${f.link}". Paste the link from YouTube's Share button, or leave it "" to always show the newest upload.`);
  else pinnedFeatured = { id, title: text(f.title) };
}

// --- YouTube feed settings ---------------------------------------------------
const yt = site.watch.youtube as { channelId?: string; vlogsPlaylist?: string; videosPerTab?: unknown; includeShorts?: unknown };
const channelId = text(yt.channelId);
if (!/^UC[\w-]{22}$/.test(channelId)) problems.push(`YouTube channelId: "${channelId}" doesn't look right - it should start with UC and be 24 characters. Leave it as it was.`);
const playlistText = text(yt.vlogsPlaylist);
const vlogsPlaylistId = playlistText ? (playlistText.match(/[?&]list=([\w-]+)/)?.[1] ?? (/^PL[\w-]+$/.test(playlistText) ? playlistText : null)) : "";
if (vlogsPlaylistId === null) problems.push(`YouTube vlogsPlaylist: couldn't find a playlist in "${playlistText}". Open the playlist on YouTube and copy the link (it contains "list=").`);
const perTab = yt.videosPerTab;
if (typeof perTab !== "number" || !Number.isInteger(perTab) || perTab < 1 || perTab > 15) problems.push(`YouTube videosPerTab: use a number from 1 to 15, without quotes.`);
if (typeof yt.includeShorts !== "boolean") problems.push(`YouTube includeShorts: must be true or false, without quotes.`);
export const youtubeSettings = {
  channelId,
  vlogsPlaylistId: vlogsPlaylistId || "",
  videosPerTab: typeof perTab === "number" ? perTab : 6,
  includeShorts: yt.includeShorts === true,
};

// --- Backup video list (used only if YouTube can't be reached) --------------
type RawVideo = { link?: string; title?: string; category?: string };
export const backupVideos: Video[] = (site.videos as readonly RawVideo[]).flatMap((v, i) => {
  const name = label("Backup video", i, text(v.title));
  const id = youtubeId(text(v.link));
  const category = toCategory(text(v.category));
  if (!text(v.link)) problems.push(`${name}: the link is empty. Paste the YouTube link.`);
  else if (!id) problems.push(`${name}: couldn't find a YouTube video in the link "${v.link}". Paste the link from YouTube's Share button.`);
  if (!text(v.title)) problems.push(`${name}: it needs a title.`);
  if (!category) problems.push(`${name}: category must be "cut" (The Cuts tab) or "vlog" (Vlogs tab), not "${v.category ?? ""}".`);
  if (!id || !text(v.title) || !category) return [];
  return [{ id, title: text(v.title), category }];
});

// --- Photos ------------------------------------------------------------------
type RawPhoto = { src?: string; alt?: string; cut?: string; before?: string; beforeAlt?: string };
export type Photo = { src: string; alt: string; exists: boolean };
// A work photo can carry a cut label and an optional "before" photo (shown as one before/after picture).
export type WorkPhoto = Photo & { cut: string; before: Photo | null };
const fileExists = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));
// Checks one photo's file name and description. `name` labels it in error messages.
function readPhoto(src: string, alt: string, name: string, altExample: string): Photo | null {
  if (!src.startsWith("/images/")) {
    problems.push(`${name}: src should start with "/images/" followed by the file name, e.g. "/images/skin-fade.jpg".`);
    return null;
  }
  if (!alt) problems.push(`${name}: describe the photo in alt (e.g. "${altExample}") - it's read out to people who can't see it, and Google uses it too.`);
  // A photo that isn't uploaded yet shows as an empty frame instead of a broken image.
  const exists = fileExists(src);
  if (!exists) console.warn(`[content] ${name}: no file at public${src} yet - showing an empty frame.`);
  return { src, alt, exists };
}
function readPhotos(list: readonly RawPhoto[], kind: string, altExample: string): Photo[] {
  return list.flatMap((p, i) => readPhoto(text(p.src), text(p.alt), label(kind, i, text(p.src)), altExample) ?? []);
}
export const photos: WorkPhoto[] = (site.work.photos as readonly RawPhoto[]).flatMap((p, i) => {
  const name = label("Photo", i, text(p.src));
  const photo = readPhoto(text(p.src), text(p.alt), name, "Skin fade with a hard part");
  if (!photo) return [];
  let before: Photo | null = null;
  if (text(p.before)) {
    if (!text(p.beforeAlt)) problems.push(`${name}: it has a before photo, so also describe that one in beforeAlt (e.g. "Longer, grown-out hair").`);
    else before = readPhoto(text(p.before), text(p.beforeAlt), `${name} (before photo)`, "Longer, grown-out hair");
  }
  return [{ ...photo, cut: text(p.cut), before }];
});
export const beforeAfterLabels = { before: text(site.work.beforeLabel) || "Before", after: text(site.work.afterLabel) || "After" };

// --- About -----------------------------------------------------------------
export const aboutParagraphs: string[] = (site.about.paragraphs as readonly unknown[]).map(text).filter(Boolean);
if (!aboutParagraphs.length) problems.push(`About section: write at least one paragraph (or hide the section with show: false).`);
// Slideshow photos. Ones not uploaded yet are left out; if none are uploaded, one empty frame shows.
export const aboutPhotos: Photo[] = readPhotos(site.about.photos as readonly RawPhoto[], "About photo", "Natasha at her barber chair");
// Seconds per photo before the slideshow moves on (0 = off).
const rawSeconds = site.about.autoAdvanceSeconds as unknown;
export const aboutAutoAdvanceSeconds = typeof rawSeconds === "number" && (rawSeconds === 0 || (rawSeconds >= 2 && rawSeconds <= 30)) ? rawSeconds : 0;
if (aboutAutoAdvanceSeconds !== rawSeconds) problems.push(`About section: autoAdvanceSeconds should be a number of seconds from 2 to 30 (no quotes), e.g. 3 - or 0 to turn it off.`);

// --- Privacy page ------------------------------------------------------------
type RawPrivacy = { title?: string; text?: string; link?: { text?: string; url?: string } };
export type PrivacySection = { title: string; text: string; link: { text: string; url: string } | null };
export const privacySections: PrivacySection[] = (site.privacy.sections as readonly RawPrivacy[]).flatMap((x, i) => {
  const name = label("Privacy page part", i, text(x.title));
  if (!text(x.text)) { problems.push(`${name}: it needs some text.`); return []; }
  let link: PrivacySection["link"] = null;
  if (x.link) {
    if (!text(x.link.text) || !/^https?:\/\//.test(text(x.link.url))) problems.push(`${name}: the link needs both text and a url starting with https://`);
    else link = { text: text(x.link.text), url: text(x.link.url) };
  }
  return [{ title: text(x.title), text: text(x.text), link }];
});

// --- Services, hours, FAQ ----------------------------------------------------
type RawItem = { name?: string; price?: string; desc?: string };
(site.services.list as readonly RawItem[]).forEach((s, i) => {
  if (!text(s.name)) problems.push(`${label("Service", i)}: it needs a name.`);
});
(site.services.combos as readonly RawItem[]).forEach((s, i) => {
  if (!text(s.name)) problems.push(`${label("Combo box", i)}: it needs a name.`);
});
(site.visit.hours as readonly { days?: string; time?: string }[]).forEach((h, i) => {
  if (!text(h.days) || !text(h.time)) problems.push(`${label("Opening hours line", i)}: it needs both days and time (use "Closed" for closed days).`);
});

// An answer is one paragraph ("...") or several (["...", "..."]).
export type Faq = { q: string; a: string[] };
export const faqs: Faq[] = (site.faq.questions as readonly { q?: string; a?: string | readonly string[] }[]).flatMap((x, i) => {
  const paras = (Array.isArray(x.a) ? x.a : [x.a]).map(text).filter(Boolean);
  if (!text(x.q) || !paras.length) {
    problems.push(`${label("Question", i, text(x.q))}: it needs both the question (q) and the answer (a).`);
    return [];
  }
  return [{ q: text(x.q), a: paras }];
});

// --- Links -------------------------------------------------------------------
for (const [key, name] of [["bookingUrl", "Booking link"], ["youtubeUrl", "YouTube link"],
  ["instagramUrl", "Instagram link"], ["siteUrl", "Website address"]] as const) {
  if (!/^https?:\/\//.test(text(site[key]))) problems.push(`${name} (${key}): it should start with https://`);
}

// --- Show/hide switches ----------------------------------------------------
// "false" in quotes would count as yes, so insist on plain true / false.
for (const [key, name] of [["watch", "Watch"], ["about", "About"], ["services", "Services"], ["work", "The work"],
  ["visit", "Visit"], ["faq", "FAQ"]] as const) {
  const v = (site[key] as { show?: unknown }).show;
  if (typeof v !== "boolean") problems.push(`${name} section: show must be true or false, without quotes (it's ${JSON.stringify(v)}).`);
}
const on = (key: "watch" | "about" | "services" | "work" | "visit" | "faq") => (site[key] as { show?: unknown }).show === true;
export const show = {
  watch: on("watch"), about: on("about"), services: on("services"), work: on("work"), visit: on("visit"),
  faq: on("faq") && faqs.length > 0,
};

// --- Time off -----------------------------------------------------------------
// Dates are checked once here; what's upcoming is worked out at render time (getTimeOff),
// so passed dates drop off on the next hourly refresh.
type RawOff = { from?: string; to?: string; note?: string };
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const timeOffAll = (site.visit.timeOff as readonly RawOff[]).flatMap((x, i) => {
  const name = `Time off ${i + 1}`;
  const from = text(x.from), to = text(x.to) || from;
  if (!isoDate.test(from) || !isoDate.test(to) || isNaN(Date.parse(from)) || isNaN(Date.parse(to))) {
    problems.push(`${name}: dates must look like "2026-12-24" (year-month-day). Got from "${x.from ?? ""}" to "${x.to ?? ""}".`); return [];
  }
  if (to < from) { problems.push(`${name}: "to" (${to}) is before "from" (${from}).`); return []; }
  return [{ from, to, note: text(x.note) }];
});

const fmt = (iso: string, withYear: boolean) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-CA",
  { weekday: "short", month: "short", day: "numeric", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" });
const md = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-CA", { month: "short", day: "numeric", timeZone: "UTC" });
/** Compact range for the hero announcement: "Jan 1 – 31", "Jan 30 – Feb 3", ", 2027" only if not this year. */
function shortRange(from: string, to: string, year: string) {
  const y = to.slice(0, 4) !== year || from.slice(0, 4) !== year ? `, ${to.slice(0, 4)}` : "";
  if (from === to) return md(from) + y;
  if (from.slice(0, 7) === to.slice(0, 7)) return `${md(from)} – ${Number(to.slice(8))}${y}`;
  return `${md(from)} – ${md(to)}${y}`;
}
export type TimeOff = { from: string; to: string; note: string; label: string; short: string; until: string; current: boolean; soon: boolean };
/** Upcoming/current time off, using today's date in Toronto. */
export function getTimeOff(now = new Date()): TimeOff[] {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Toronto" });   // "YYYY-MM-DD"
  // Heads-up window for the top notice: about a month before the break starts.
  const NOTICE_DAYS = 31;
  const noticeFrom = new Date(Date.parse(today + "T12:00:00Z") + NOTICE_DAYS * 864e5).toISOString().slice(0, 10);
  const year = today.slice(0, 4);
  return timeOffAll.filter((t) => t.to >= today).sort((a, b) => a.from.localeCompare(b.from)).map((t) => {
    const withYear = t.from.slice(0, 4) !== year || t.to.slice(0, 4) !== year;
    const label = t.from === t.to ? fmt(t.from, withYear) : `${fmt(t.from, withYear)} – ${fmt(t.to, withYear)}`;
    const until = md(t.to) + (t.to.slice(0, 4) !== year ? `, ${t.to.slice(0, 4)}` : "");
    return { ...t, label, short: shortRange(t.from, t.to, year), until, current: t.from <= today, soon: t.from <= noticeFrom };
  });
}

// --- WhatsApp ------------------------------------------------------------------
if (text(site.whatsapp).replace(/\D/g, "").length < 10) problems.push(`WhatsApp number: "${site.whatsapp}" looks incomplete - include the country code, e.g. "+1 647-227-9610".`);

// --- Launch guard: no placeholder text on the live site ----------------------
// Only when SITE_LIVE=true: any text in site.ts that still says "placeholder"
// (FAQ answers, About story, photo descriptions...) stops the build.
if (isLive) {
  const walk = (v: unknown, where: string): void => {
    if (typeof v === "string") { if (/\bplaceholder\b/i.test(v)) problems.push(`${where} still says "placeholder" - replace it before launch.`); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where} ${i + 1}`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, where ? `${where} > ${k}` : k);
  };
  walk(site, "");
}

// --- Report ------------------------------------------------------------------
if (problems.length) {
  throw new Error(
    `Please fix ${problems.length === 1 ? "this" : `these ${problems.length} things`} in content/site.ts:\n\n` +
      problems.map((p) => `  • ${p}`).join("\n") + "\n",
  );
}

// "@tash_barbershop" from the Instagram link, so the shown handle always matches the link.
export const instagramHandle = (() => {
  const m = text(site.instagramUrl).match(/instagram\.com\/([\w.]+)/i);
  return m ? `@${m[1]}` : "";
})();

export const scrollingWords: string[] = (site.hero.scrollingWords as readonly string[]).map(text).filter(Boolean);
