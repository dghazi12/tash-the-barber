import Image from "next/image";
import type { WorkPhoto } from "@/lib/content";
// Scroll-snap track: swipe, scroll or tab through - no auto-rotate.
// A photo that isn't uploaded yet shows as an empty frame, not a broken image.
// The cut label (figcaption) shows on the photo, on every screen.
// A photo with a "before" shows as one picture: before on the left, after on the right.
export default function Gallery({ images, labels }: {
  images: readonly WorkPhoto[]; labels: { before: string; after: string };
}) {
  return (
    <div className="gallery-wrap">
      <ul className="gallery" tabIndex={0} aria-label="Gallery, scroll sideways">
        {images.map((i) => {
          const before = i.before?.exists ? i.before : null;
          return (
            // A frame without its photo yet is decorative, so screen readers skip it.
            <li key={i.src} className="gallery__item" aria-hidden={i.exists ? undefined : true}>
              {/* Item width is min(80%, 22rem) of the content column (see .gallery). */}
              {i.exists && (
                <figure className="gallery__figure">
                  {before ? (
                    <div className="gallery__ba">
                      {/* The tag is shown on screen; screen readers get it from the alt instead. */}
                      <div className="gallery__half">
                        <Image src={before.src} alt={`${labels.before}: ${before.alt}`} fill sizes="(max-width: 40rem) 40vw, 11rem" />
                        <span className="gallery__tag" aria-hidden="true">{labels.before}</span>
                      </div>
                      <div className="gallery__half">
                        <Image src={i.src} alt={`${labels.after}: ${i.alt}`} fill sizes="(max-width: 40rem) 40vw, 11rem" />
                        <span className="gallery__tag" aria-hidden="true">{labels.after}</span>
                      </div>
                    </div>
                  ) : (
                    <Image src={i.src} alt={i.alt} fill sizes="(max-width: 40rem) 80vw, 22rem" />
                  )}
                  {i.cut && <figcaption className="gallery__caption">{i.cut}</figcaption>}
                </figure>
              )}
            </li>
          );
        })}
      </ul>
      {/* Fills as the gallery is scrolled, so people can see there's more (CSS-only, see .gallery__progress). */}
      <div className="gallery__progress" aria-hidden="true" />
    </div>
  );
}
