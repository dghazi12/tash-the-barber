import fs from "node:fs";
import path from "node:path";
import { faqs, getTimeOff, site } from "@/lib/content";

const address = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${address}`)}`;

// Only reference images that actually exist, so Google never gets a broken link.
const publicImage = (p: string) =>
  fs.existsSync(path.join(process.cwd(), "public", p)) ? `${site.siteUrl}${p}` : undefined;

// "$45" -> "45". Placeholders like "$--" give undefined and are left out.
const priceNumber = (p: string) => p.match(/\d+(?:\.\d{1,2})?/)?.[0];

// schema.org day names, Monday first. Matched by their first three letters.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const dayIndex = (s: string) => DAYS.findIndex((d) => d.slice(0, 3).toLowerCase() === s.trim().slice(0, 3).toLowerCase());

// "Tue - Fri", "Sat", "Sun - Mon" (wraps), "Mon, Wed", "Tuesday to Friday".
function parseDays(input: string): string[] | null {
  const out: string[] = [];
  for (const part of input.split(",")) {
    const [a, b, extra] = part.split(/\s*(?:-|–|—|\bto\b)\s*/i);
    if (extra !== undefined) return null;
    const start = dayIndex(a);
    const end = b === undefined ? start : dayIndex(b);
    if (start < 0 || end < 0) return null;
    for (let i = start; ; i = (i + 1) % 7) {
      out.push(DAYS[i]);
      if (i === end) break;
    }
  }
  return out;
}

// "10:00", "9:30", "10am", "7 pm", "7:30pm" -> "HH:MM" (24h).
function parseTime(input: string): string | null {
  const m = input.trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/);
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (m[3] === "pm" && h < 12) h += 12;
  if (m[3] === "am" && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

// Closed days are simply left out, which schema.org reads as closed.
// Rows that can't be read are skipped with a build warning rather than
// publishing wrong hours to Google.
export function openingHours() {
  return site.visit.hours.flatMap((h) => {
    if (/closed/i.test(h.time)) return [];
    // No fixed hours ("Upon request", "By appointment"): leave the day out rather than claim set hours.
    if (/request|appointment/i.test(h.time)) return [];
    const days = parseDays(h.days);
    const [o, c, extra] = h.time.split(/\s*(?:-|–|—|\bto\b)\s*/i);
    const opens = parseTime(o ?? "");
    const closes = parseTime(c ?? "");
    if (!days || !opens || !closes || extra !== undefined) {
      console.warn(`[schema] Couldn't read opening hours "${h.days}: ${h.time}" in content/site.ts - left out of search data.`);
      return [];
    }
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes }];
  });
}

function offers() {
  return [...site.services.list, ...site.services.combos].map((x) => {
    const price = site.services.show ? priceNumber(x.price) : undefined;
    return {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: x.name, description: x.desc },
      ...(price ? { price, priceCurrency: "CAD" } : {}),
    };
  });
}

export function barberShopJsonLd() {
  const { lat, lng } = site.geo;
  const image = publicImage("/images/og.jpg");
  return {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    "@id": `${site.siteUrl}/#barbershop`,
    name: site.name,
    description: site.hero.intro,
    url: site.siteUrl,
    telephone: site.phone,
    ...(image ? { image } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postal,
      addressCountry: "CA",
    },
    ...(lat && lng ? { geo: { "@type": "GeoCoordinates", latitude: Number(lat), longitude: Number(lng) } } : {}),
    hasMap: mapsUrl,
    openingHoursSpecification: openingHours(),
    // Time off: closed all day (opens = closes = 00:00) between these dates.
    ...(() => { const off = getTimeOff(); return off.length ? { specialOpeningHoursSpecification: off.map((t) => (
      { "@type": "OpeningHoursSpecification", opens: "00:00", closes: "00:00", validFrom: t.from, validThrough: t.to })) } : {}; })(),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: offers() },
    founder: {
      "@type": "Person",
      "@id": `${site.siteUrl}/#owner`,
      name: site.owner,
      jobTitle: "Barber",
      sameAs: [site.youtubeUrl, site.instagramUrl],
    },
    sameAs: [site.youtubeUrl, site.instagramUrl],
  };
}

export function faqJsonLd() {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
    })),
  };
}

// For <script type="application/ld+json">: escape "<" so text in site.ts can't close the tag.
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
