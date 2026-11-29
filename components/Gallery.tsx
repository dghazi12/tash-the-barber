import Image from "next/image";
import type { Photo } from "@/lib/content";
// Scroll-snap track: swipe, scroll or tab through - no auto-rotate.
// A photo that isn't uploaded yet shows as an empty frame, not a broken image.
export default function Gallery({ images }: { images: readonly Photo[] }) {
  return (
    <ul className="gallery" tabIndex={0} aria-label="Gallery, scroll sideways">
      {images.map((i) => (
        <li key={i.src} className="gallery__item">
          {/* Item width is min(80%, 22rem) of the content column (see .gallery). */}
          {i.exists && <Image src={i.src} alt={i.alt} fill sizes="(max-width: 40rem) 80vw, 22rem" />}
        </li>
      ))}
    </ul>
  );
}
