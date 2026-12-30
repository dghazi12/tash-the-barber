import Image from "next/image";
import { aboutAutoAdvanceSeconds, aboutParagraphs, aboutPhotos, beforeAfterLabels, faqs, getTimeOff, instagramHandle, photos, scrollingWords, show, site } from "@/lib/content";
import { getVideos } from "@/lib/youtube";
import VideoTabs from "@/components/VideoTabs";
import Gallery from "@/components/Gallery";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import SiteNav from "@/components/SiteNav";
import InstagramIcon from "@/components/InstagramIcon";
import Footer from "@/components/Footer";
import { faqJsonLd, jsonLdHtml, mapsUrl } from "@/lib/schema";

// Re-check YouTube for new uploads about once an hour (keep in sync with lib/youtube.ts).
export const revalidate = 3600;

export default async function Home() {
  const { featured, videos } = await getVideos();
  // Time off: listed in Visit; also announced in a pill at the top of the hero while away or in
  // the month before (a hand-written site.notice always wins).
  const timeOff = getTimeOff();
  const soon = timeOff.find((t) => t.soon);
  const awayText = !soon ? "" :
    soon.current ? (soon.from === soon.to ? "Closed today" : `Away until ${soon.until}`) : `Away ${soon.short}`;
  const notice = (site.notice as string) || (awayText && `${awayText}${soon?.note ? ` · ${soon.note}` : ""}`);
  // Combo boxes are optional (the list in site.ts can be empty).
  const combos = site.services.combos as readonly { name: string; price: string; desc: string }[];
  // Hidden sections drop out of the menu too, so nothing links to nothing.
  const navLinks = [
    { href: "#watch", label: site.menu.watch, on: show.watch },
    { href: "#about", label: site.menu.about, on: show.about },
    { href: "#services", label: site.menu.services, on: show.services },
    { href: "#work", label: site.menu.work, on: show.work },
    { href: "#faq", label: site.menu.faq, on: show.faq },
    { href: "#visit", label: site.menu.visit, on: show.visit },
  ].filter((l) => l.on).map(({ href, label }) => ({ href, label }));
  const marquee = scrollingWords.join(" • ") + " • ";
  return (
    <>
      <SiteNav links={navLinks} bookingUrl={site.bookingUrl} bookLabel={site.menu.bookButton}
        logoText={site.logoText} logoMark={site.logoMarkLight} siteName={site.name} />

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          {notice && <p className="announce"><span className="announce__dot" aria-hidden="true" />{notice}</p>}
          <p className="eyebrow">
            <span>{site.hero.smallLine}</span>
            {instagramHandle && (<>
              <span className="eyebrow__sep" aria-hidden="true">·</span>
              <a className="eyebrow__ig" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={14} />
                {(site.hero.instagramLabel as string) || instagramHandle}<span className="sr-only">{(site.hero.instagramLabel as string) ? `, ${instagramHandle}` : " on Instagram"} (opens in a new tab)</span>
              </a>
            </>)}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="line">{site.hero.headlineLine1}</span>
            <span className="line line--outline">{site.hero.headlineLine2}</span>
          </h1>
          <p className="lede">{site.hero.tagline}</p>
          <p className="hero__intro">{site.hero.intro}</p>
          <div className="hero__ctas">
            <a className="btn btn--solid" href={site.bookingUrl}>{site.hero.bookButton}</a>
            <a className="btn btn--ghost" href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">
              {site.hero.watchButton}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          {scrollingWords.length > 0 && (
            <div className="marquee" aria-hidden="true">
              <span>{marquee}</span>
              <span>{marquee}</span>
            </div>
          )}
        </section>

        {show.watch && (
        <section id="watch" className="section" aria-labelledby="watch-title">
          <h2 id="watch-title" className="section__title">{site.watch.heading}</h2>
          {featured && (
            <a className="video video--featured" href={`https://youtu.be/${featured.id}`} target="_blank" rel="noopener noreferrer">
              <span className="video__thumb">
                {/* sddefault = 640px wide, sharper than hqdefault (exists for her HD uploads). */}
                <Image src={`https://i.ytimg.com/vi/${featured.id}/sddefault.jpg`} alt="" fill
                  sizes="(max-width: 48rem) 100vw, 44rem" />
                {featured.label && <span className="video__badge">{featured.label}</span>}
              </span>
              <span className="video__title">{featured.title}<span className="sr-only"> (opens in a new tab)</span></span>
            </a>
          )}
          <VideoTabs videos={videos} cutsLabel={site.watch.cutsTab} vlogsLabel={site.watch.vlogsTab} />
          <a className="btn btn--ghost" href={site.youtubeUrl} target="_blank" rel="noopener noreferrer">
            {site.watch.subscribeButton}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
        )}

        {show.about && (
          <section id="about" className="section" aria-labelledby="about-title">
            <div className={`about${aboutPhotos.length ? "" : " about--no-photo"}`}>
              <h2 id="about-title" className="section__title about__title">{site.about.heading}</h2>
              {aboutPhotos.length > 0 && <PhotoSlideshow photos={aboutPhotos} label={`${site.about.heading}: photos`} seconds={aboutAutoAdvanceSeconds} />}
              <div className="about__text">
                {aboutParagraphs.map((p, i) => <p key={i}>{p}</p>)}
                <a className="btn btn--solid" href={site.bookingUrl}>{site.about.bookButton}</a>
              </div>
            </div>
          </section>
        )}

        {show.services && (
          <section id="services" className="section" aria-labelledby="svc-title">
            <h2 id="svc-title" className="section__title">{site.services.heading}</h2>
            <ul className="menu">
              {site.services.list.map((s) => (
                <li key={s.name} className="menu__row">
                  <span className="menu__name">{s.name}</span>
                  <span className="menu__dots" aria-hidden="true" />
                  <span className="menu__price">{s.price}</span>
                  <p className="menu__desc">{s.desc}</p>
                </li>
              ))}
            </ul>
            {(site.services.priceNote as string) && <p className="price-note">{site.services.priceNote}</p>}
            {combos.length > 0 && (
              <div className="combos">
                {combos.map((c) => (
                  <article key={c.name} className="card">
                    <h3>{c.name}</h3><p>{c.desc}</p><p className="card__price">{c.price}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {show.work && (
          <section id="work" className="section" aria-labelledby="work-title">
            <h2 id="work-title" className="section__title">{site.work.heading}</h2>
            <Gallery images={photos} labels={beforeAfterLabels} />
          </section>
        )}

        {show.faq && (
          <section id="faq" className="section" aria-labelledby="faq-title">
            <h2 id="faq-title" className="section__title">{site.faq.heading}</h2>
            {/* Native <details> accordion: keyboard + screen-reader support built in, works without
                JavaScript, and collapsed answers stay in the HTML for Google and AI search.
                Shared name="faq" = only one open at a time (older browsers just allow several). */}
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q} className="faq__item" name="faq">
                  <summary><span className="faq__q">{f.q}</span><span className="faq__icon" aria-hidden="true" /></summary>
                  <div className="faq__a">{f.a.map((para, i) => <p key={i}>{para}</p>)}</div>
                </details>
              ))}
            </div>
            <script type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd()) }} />
          </section>
        )}

        {show.visit && (
        <section id="visit" className="section" aria-labelledby="visit-title">
          <h2 id="visit-title" className="section__title">{site.visit.heading}</h2>
          <div className="visit">
            <div className="visit__where">
              <address>
                {site.address.street}<br />{site.address.note}<br />
                {site.address.city}, {site.address.region} {site.address.postal}<br />
                {/* Number as plain text (no tap-to-call: she doesn't take calls), then the note and WhatsApp. */}
                {/* Footnote-style asterisks link the number to the note (hidden from screen readers). */}
                <span className="visit__phone">{site.phone}{(site.contactNote as string) && <sup aria-hidden="true">*</sup>}</span><br />
                {(site.contactNote as string) && <><span className="visit__note"><sup aria-hidden="true">*</sup>{site.contactNote}</span><br /></>}
                <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                  {site.whatsappLabel}<span className="sr-only"> (opens in a new tab)</span>
                </a>
                {instagramHandle && (<>
                  <br />
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {instagramHandle}<span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </a>
                </>)}
              </address>
              <div className="hero__ctas">
                <a className="btn btn--solid" href={site.bookingUrl}>{site.visit.bookButton}</a>
                <a className="btn btn--ghost" href={mapsUrl}>{site.visit.directionsButton}</a>
              </div>
            </div>
            <div className="visit__hours">
              <dl className="hours">{site.visit.hours.map((h) => (
                <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>))}</dl>
              {timeOff.length > 0 && (
                <div className="timeoff">
                  <h3 className="timeoff__title">{site.visit.timeOffHeading}</h3>
                  <ul>
                    {timeOff.map((t) => (
                      <li key={t.from}>
                        <span className="timeoff__dates">{t.label}</span>
                        {t.note && <span className="timeoff__note">{t.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
        )}

      </main>
      <Footer />
    </>
  );
}
