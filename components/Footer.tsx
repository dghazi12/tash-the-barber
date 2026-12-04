import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
      {/* Links stay together; the "·" before them only shows when everything fits on one line. */}
      <span className="footer__links">
        <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span aria-hidden="true">·</span>
        <Link href="/privacy">{site.privacy.footerLink}</Link>
      </span>
    </footer>
  );
}
