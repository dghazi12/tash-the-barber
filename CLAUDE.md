# Tash the Barber — website

New site for Tash (Natasha Lim), an independent barber inside Duende Beauty Lounge,
498 Queens Quay W, Toronto (Harbourfront). Replaces tashthebarber.com.

## Goals
1. Drive traffic to her YouTube channel (she wants to monetize). Two video types: "The Cuts" and "Vlogs".
2. Bookings go to Vagaro. Her chair is already busy, so YouTube is the growth goal.
3. Top local SEO: "Harbourfront barber Toronto", "Queens Quay barber", fades, beard sculpts.

## Stack
Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, plain CSS in app/globals.css (no Tailwind).
Keep Next.js patched: run `npm audit` and apply minor/patch updates regularly; plan major upgrades.
Deploys to Vercel on push to main.

## Project structure
```
app/
  layout.tsx      // fonts, SEO metadata, BarberShop JSON-LD
  page.tsx        // all sections: nav, hero, watch, about, services, work, faq (<details> accordion), visit, footer
  privacy/page.tsx // privacy notice (text in site.privacy); linked from components/Footer.tsx
  globals.css     // design tokens + all styles
  sitemap.ts, robots.ts
components/
  SiteNav.tsx     // header nav + mobile disclosure menu (client component)
  VideoTabs.tsx   // "The Cuts" / "Vlogs" tabs (client component)
  Gallery.tsx     // horizontal scroll-snap gallery, self-paced; cut labels; before/after; progress line (CSS scroll-timeline)
  PhotoSlideshow.tsx // "Meet Natasha" photos: one per frame, dots below; pause/play over the photo (hover/focus on desktop, always on touch); auto-advances (0.9s eased slide)
content/
  site.ts         // THE ONLY FILE TASH EDITS - grouped by page section, in page order
lib/
  content.ts      // reads + validates site.ts; YouTube link -> ID; throws ONE plain-English error listing problems
  schema.ts       // BarberShop + FAQPage JSON-LD built from site.ts (parses hours strings)
  youtube.ts      // videos from YouTube RSS (channel = Cuts, VLOGS! playlist = Vlogs), hourly ISR; backup list in site.ts
public/images/    // photos go here
EDITING.md        // guide for the non-technical editor - keep in sync when site.ts fields change
```

## Rules
- ALL editable content lives in content/site.ts. Tash only edits that file. Never hard-code copy, prices,
  hours, links or video IDs in components. New content needs a field in site.ts.
- Keep site.ts simple enough for a non-developer: plain values, comments explaining each field.
  Components read content via lib/content.ts (not site.ts directly) so validation always runs. When adding
  a field: add it to site.ts with a comment, validate it in lib/content.ts if it can be wrong, and update EDITING.md.
- Accessibility is non-negotiable: WCAG 2.2 AA. Semantic HTML, labelled sections, visible focus,
  44px touch targets, alt text on every image, keyboard-operable tabs and gallery, contrast >= 4.5:1,
  respect prefers-reduced-motion.
- Design: light marble, from Natasha's mockup + palette (Dec 2026): --bg #E2E2DF warm stone SAMPLED FROM HER
  MOCKUP (her palette said #EDF2F4, but that's cooler/whiter than the picture she chose - she asked to match
  the picture), --fg #2B2D42 Space Indigo for text, logo and ALL booking buttons (.btn--solid: Book, Book a
  chair, Book with Natasha - same colour, per her request), --muted #3A3D54 secondary text. Outline buttons
  (.btn--ghost) have a 1.5px indigo border. Tokens are named by role. Use tokens, not raw colours.
- Accessibility checks to keep passing: axe 0 violations; contrast measured at the darkest animation moment
  (text >= 4.5:1); forced-colors (Windows High Contrast) block in globals.css keeps transparent-fill headings,
  button outlines (transparent border on .btn) and the selected tab visible; no sideways scroll at 320px.
  Fonts: Fraunces (display), Inter (body). Content width capped at --max (72rem).
- Interactivity: subtle and purposeful. No busy textures, no scroll-jacking, no auto-rotating carousels - ONE agreed exception (Dec 2026): the
  Meet Natasha slideshow auto-advances (site.about.autoAdvanceSeconds, default 3) with a Pause/Play button, pauses on hover,
  stops on keyboard focus/swipe/dot/arrow keys, never auto-starts with reduced motion, only runs on screen (WCAG 2.2.2). The Work gallery stays self-paced.
- Effects are CSS-only (globals.css): static marble veins (.marble), tone sweep, white light pools, indigo haze
  (.smoke), barber-pole stripes (--pole), glints,
  scroll-driven reveals inside @supports (animation-timeline: view()). Base styles = the finished state;
  keyframes animate *from* something, so reduced motion / unsupported browsers show finished content.
- Mobile-first and fully responsive; test at 360px, 768px and 1440px.
- Privacy: the site sets no cookies and loads nothing third-party in the browser (fonts self-hosted, YouTube
  thumbnails via next/image), so no cookie banner. Adding analytics, pixels, embeds or a form means updating
  the /privacy page (site.privacy) and possibly adding consent - don't add them silently.
- SEO + GEO (AI search): all real content must be in the server-rendered HTML (AI crawlers mostly
  don't run JS - e.g. inactive tab panels are rendered `hidden`, not omitted). Keep name, address and
  phone identical to Google Business Profile and other listings. Structured data comes from site.ts
  via lib/schema.ts; never emit placeholder values (e.g. "$--" prices are skipped).

## Client feedback on the old site (what to avoid)
- Scroll effect felt off; painted backgrounds too busy; layout too wide and poorly responsive;
  gallery didn't fit and forced waiting on auto-rotation; too little content.
- Keep: her logo (unique), her photos, the black-and-white simplicity. (Dec 2026: she moved to the light marble
  palette above; site uses "Natasha" everywhere, incl. business name "Natasha the Barber". Her handles/URLs
  keep "tash". Instagram handle shown in Visit + footer, derived from instagramUrl.)

## To verify / TODO
- [x] Vagaro booking URL confirmed: vagaro.com/tashbarbershop (listed there as "Tash's Barbershop").
- [ ] Ask Tash: ONE business name across all platforms. Site: "Tash the Barber"; Vagaro: "Tash's Barbershop";
      Instagram: tash_barbershop; YouTube channel: "Natasha Lim". Consistent name/address/phone helps Google and
      AI search match her listings (SEO/GEO). Update site.ts name/searchTitle once she picks.
- [x] Confirm YouTube channel URL/handle: @TashTheBarber (channel name "Natasha Lim"), ID UCn2aTQ6txMpJyat5BV4pp0g.
- [ ] About text from Tash. (Videos come from YouTube automatically.)
- [x] Hours from Natasha (Dec 2026): Mon/Wed 11-6, Thu/Fri 10-5, Tue/Sat closed, Sun upon request (left out of
      Google's opening-hours data). Vagaro may still show older hours - she should update it to match.
- [x] Section order: YouTube first (Natasha confirmed Dec 2026 - YouTube is her focus; Book is always in the top bar).
- [x] Services + prices copied from Vagaro (vagaro.com/tashbarbershop/services, Nov 2026). Keep names/prices in sync with Vagaro - no auto-sync.
- [~] Logo: her T monogram is in (Dec 2026) beside the NATASHA wordmark, in the tab/iPhone icons (lib/icon.tsx)
      and the share card - TEMP, made from a small 700x400 JPEG (public/images/logo-mark*.png). Replace with
      her high-res transparent PNG/SVG when it arrives (regenerate logo-mark.png + logo-mark-light.png).
- [x] Photos from Natasha (Dec 2026): originals in photos-raw/ (git-ignored - full size, may hold GPS). Copies in
      public/images are re-encoded via sips (BMP round-trip strips EXIF/GPS, bakes rotation), 2000px (about) / 1600px
      (work). Meet Natasha = site.about.photos -> components/PhotoSlideshow.tsx (auto-advance, see Rules).
- [ ] Ask Natasha: OK from clients whose faces show in the work photos? Gallery cut labels = her service names (from her file names).
      Before/after (8BEFORE + 11AFTER) is labelled "Basic Haircut" - a guess; confirm with Natasha.
      Fade photos are zero fades: ask whether the label should say "Zero Fade" or stay "Fade" (matches Vagaro's
      "Fade (0 or 0.5 on the sides)"). Change cut: in site.work.photos.
- Nav: menu button + dropdown below 56rem (896px); full row of 6 links + Book above (the row needs ~855px).
  Instagram is NOT in the header (it's in the hero eyebrow, Visit and footer).
- [ ] Idea (once logo arrives): huge, faint outlined logo in the footer that slides in as you reach the
      bottom - a sign-off moment. Footer only, not behind the whole page (background already has tone
      sweep + light pools + smoke; more would get busy). Check grey-text contrast after adding.
- [ ] Photos into public/images with descriptive alt text; add og.jpg (1200x630).
- [x] Accessible mobile menu (disclosure button under 40rem).
- [x] Arrow-key support for the video tabs (WAI-ARIA tabs pattern).
- [x] openingHours + geo in BarberShop JSON-LD (geo is emitted once site.geo lat/lng are filled in).
- [ ] Fill in site.geo coordinates.
- [ ] VideoObject structured data per video (needs decision: videos link out to YouTube, not embedded).
- [x] Swap <img> for next/image; add robots.ts.
- [x] Prices shown (answered). Booking link confirmed. Privacy page wording approved (Dec 2026).
- [ ] FAQ: template of 7 questions with PLACEHOLDER answers is in site.faq.questions; Natasha writes the answers
      (her voice, not AI-written).
- Contact: Natasha does NOT take calls - Visit shows a "Message on WhatsApp" link (wa.me, site.whatsapp), no tel: links.
  site.phone stays for Google's business data. FAQ (11 Qs) and About text are her own words - don't rewrite them.
- Time off: site.visit.timeOff (YYYY-MM-DD). getTimeOff() runs at render (hourly ISR), uses Toronto dates, hides past
  entries, drives the hero announcement pill (.announce) (current or within 31 days - NOTICE_DAYS in lib/content.ts; site.notice overrides) and Google's
  specialOpeningHoursSpecification. Visit shows the number as plain text + contactNote (text only, no calls).
- Launch guard (lib/content.ts): with SITE_LIVE=true, any site.ts string containing "placeholder" fails the build.
- Header + footer use the indigo frame (--frame/--on-frame); header shows site.logoMarkLight.
- [ ] site.faq.questions: real Q&As from Tash (walk-ins, booking, textured hair, parking/TTC, finding her in Duende).
- [ ] About text should name her ("Natasha Lim") and mention the channel, Harbourfront, specialties.
- [ ] Off-site (biggest lever for AI + local search): claim/complete Google Business Profile, Bing Places
      (feeds ChatGPT/Copilot), Apple Business Connect; same name/address/phone everywhere incl. Vagaro,
      Instagram, YouTube "About"; ask happy clients for Google reviews.
- [ ] Before launch: the January 2027 time-off entry in site.visit.timeOff is an EXAMPLE for Natasha's preview -
      replace with real dates or remove.
- [ ] AT LAUNCH: set SITE_LIVE=true (Vercel > Settings > Environment Variables, Production) and redeploy.
      Until then every deploy is noindex + robots.txt blocks crawlers + previews use the *.vercel.app URL (lib/env.ts).
- [ ] After launch: verify in Google Search Console + Bing Webmaster Tools, submit sitemap.xml.
- [ ] Hosting: the current site + domain are on Wix, and Wix can't host Next.js. Natasha pays Wix $200+/yr (annual
      plan). Vercel Pro (~$20 USD/mo) would cost MORE, so launch on Netlify's free plan (allows commercial use;
      supports Next ISR) unless she prefers otherwise - check current terms. Vercel Hobby is fine for the test site.
      Domain: she's seen no charge - likely Wix's free first-year domain with the annual plan. Before launch, check
      Wix > Domains for expiry, auto-renew and renewal price; keep the domain paid if the Wix plan is cancelled.
      No email on the domain (she uses Gmail), so the DNS switch can't break her email - still copy all DNS
      records first. Her Wix account (which holds the domain) is likely on an old Gmail she rarely checks: change
      the Wix login email to her regular one before launch, or make sure she can access the old inbox. Use her
      regular email for the new hosting account. Keep email addresses out of this public repo.
- [ ] Share image: app/opengraph-image.tsx draws a card from site.ts hero text. Swap for a photo later
      (app/opengraph-image.jpg, 1200x630).
