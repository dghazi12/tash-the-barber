import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { privacySections, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `${site.privacy.heading} | ${site.name}`,
  description: `How ${site.name}'s website handles your information.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <header className="nav">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {site.logoMarkLight && <img className="logo__mark" src={site.logoMarkLight} alt="" width={239} height={296} />}
          {site.logoText}
        </Link>
        <a className="btn btn--solid nav__push" href={site.bookingUrl}>{site.menu.bookButton}</a>
      </header>
      <main id="main" className="section legal">
        <h1 className="section__title">{site.privacy.heading}</h1>
        <p className="legal__date">Last updated {site.privacy.lastUpdated}</p>
        {privacySections.map((s, i) => (
          <section key={i} className="legal__part">
            {s.title && <h2>{s.title}</h2>}
            <p>{s.text}</p>
            {s.link && <p><a href={s.link.url}>{s.link.text}</a></p>}
          </section>
        ))}
        <p className="legal__part"><Link href="/" className="legal__back">← {site.privacy.backLink}</Link></p>
      </main>
      <Footer />
    </>
  );
}
