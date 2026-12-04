"use client";
import { useRef, useState } from "react";

type Link = { href: string; label: string };


// Desktop: inline links. Mobile (<40rem): disclosure button that reveals the
// same links as a dropdown. Escape or leaving the header closes it.
export default function SiteNav({ links, bookingUrl, bookLabel, logoText, logoMark, siteName }: {
  links: readonly Link[]; bookingUrl: string; bookLabel: string; logoText: string; logoMark: string; siteName: string;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  };

  return (
    <header
      className="nav"
      data-open={open || undefined}
      onKeyDown={(e) => { if (open && e.key === "Escape") close(true); }}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) close(false);
      }}
    >
      <a href="#top" className="logo" aria-label={`${siteName}, home`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static mark, no optimisation needed */}
        {logoMark && <img className="logo__mark" src={logoMark} alt="" width={239} height={296} />}
        {logoText}
      </a>
      <button
        ref={toggleRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="nav__burger" aria-hidden="true" />
        <span className="nav__toggle-label">{open ? "Close" : "Menu"}</span>
      </button>
      <nav id="main-nav" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => close(false)}>{l.label}</a>
        ))}
      </nav>
      <a className="btn btn--solid" href={bookingUrl}>{bookLabel}</a>
    </header>
  );
}
