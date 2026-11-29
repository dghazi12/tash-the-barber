import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span aria-hidden="true">·</span>
      <Link href="/privacy">{site.privacy.footerLink}</Link>
    </footer>
  );
}
