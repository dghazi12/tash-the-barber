"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import type { Photo } from "@/lib/content";

const SIZES = "(max-width: 48rem) 100vw, 28rem";
const SLIDE_MS = 900;  // how long one photo takes to slide across
const FADE_MS = 400;   // last photo back to the first; keep in sync with .slideshow in globals.css

// Slow ease-in-out, so the slide starts and settles gently.
const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

// "Meet Natasha" photos. Swipe the frame, tap a dot, or use Left/Right arrows when the
// frame has focus. It also moves on by itself every `seconds` (site.about.autoAdvanceSeconds;
// 0 = never), following the WAI-ARIA carousel pattern + WCAG 2.2.2:
//  - a visible Pause/Play button;
//  - pauses while the mouse is over it; stops when keyboard focus enters it, or the visitor
//    swipes, taps a dot or uses the arrow keys (Play starts it again);
//  - never starts on its own with prefers-reduced-motion (and then nothing animates);
//  - only runs while on screen and the tab is visible;
//  - the position is only announced (aria-live) while it isn't moving by itself.
// Every photo is in the server HTML. One photo = just the photo; none uploaded = an empty frame.
export default function PhotoSlideshow({ photos, label, seconds }: { photos: readonly Photo[]; label: string; seconds: number }) {
  const slides = photos.filter((p) => p.exists);
  const n = slides.length;
  const canPlay = n > 1 && seconds > 0;
  const track = useRef<HTMLDivElement>(null);
  const animating = useRef(false);   // true while WE move the photos (so it isn't mistaken for a swipe)
  const frame = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);   // set on mount (needs prefers-reduced-motion)
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [fading, setFading] = useState(false);

  // Start playing on load, unless the visitor asked for reduced motion.
  useEffect(() => {
    if (canPlay) setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [canPlay]);

  // Only run while at least half the photo is on screen and the tab is visible.
  useEffect(() => {
    const el = track.current;
    if (!canPlay || !el) return;
    let visible = false;
    const update = () => setOnScreen(visible && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { threshold: 0.5 });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", update); cancelAnimationFrame(frame.current); };
  }, [canPlay]);

  // Slides the track to `left` over SLIDE_MS. The browser's own smooth scroll can't be slowed
  // down, so this animates it; snapping is switched off meanwhile so it doesn't fight the animation.
  const slideTo = (el: HTMLDivElement, left: number) => {
    cancelAnimationFrame(frame.current);
    animating.current = true;
    const from = el.scrollLeft;
    const start = performance.now();
    el.style.scrollSnapType = "none";
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / SLIDE_MS);
      el.scrollLeft = from + (left - from) * ease(p);
      if (p < 1) frame.current = requestAnimationFrame(step);
      else { el.style.scrollSnapType = ""; requestAnimationFrame(() => (animating.current = false)); }
    };
    frame.current = requestAnimationFrame(step);
  };

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + n) % n;
    if (next === index) return;
    setIndex(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animating.current = true;
      el.scrollLeft = next * el.clientWidth;
      requestAnimationFrame(() => (animating.current = false));
    } else if (next === 0 && index === n - 1) {
      // Last photo back to the first: a fade instead of rewinding past every photo.
      animating.current = true;
      setFading(true);
      window.setTimeout(() => {
        el.scrollLeft = 0;
        setFading(false);
        requestAnimationFrame(() => (animating.current = false));
      }, FADE_MS);
    } else {
      slideTo(el, next * el.clientWidth);
    }
  };

  // The timer. Restarts after every move, so each photo rests for the full time once it arrives.
  const running = canPlay && playing && !hovered && onScreen;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(index + 1), seconds * 1000 + SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [running, index, seconds]);

  if (n <= 1) {
    const p = slides[0];
    return (
      <div className="about__media">
        <div className="about__photo">{p && <Image src={p.src} alt={p.alt} fill sizes={SIZES} />}</div>
      </div>
    );
  }

  // Anything the visitor does to move the photos stops the timer.
  const manual = (i: number) => { setPlaying(false); go(i); };
  // A scroll we didn't start is the visitor swiping: stop the timer and follow along.
  const onScroll = () => {
    const el = track.current;
    if (!el || animating.current) return;
    setPlaying(false);
    setIndex(Math.min(n - 1, Math.round(el.scrollLeft / el.clientWidth)));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    manual(index + (e.key === "ArrowRight" ? 1 : -1));
  };
  // Keyboard focus entering the slideshow stops it (a mouse click on Play doesn't).
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (e.target.matches(":focus-visible") && !e.currentTarget.contains(e.relatedTarget as Node | null)) setPlaying(false);
  };

  return (
    <div className="about__media" role="region" aria-roledescription="carousel" aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)} onPointerLeave={() => setHovered(false)}
      onFocus={onFocus}>
      <div ref={track} className={`about__photo slideshow${fading ? " slideshow--fading" : ""}`} tabIndex={0}
        onScroll={onScroll} onKeyDown={onKeyDown}
        role="group" aria-label="Photos, swipe or use the arrow keys">
        {slides.map((p, i) => (
          <div key={p.src} className="slideshow__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
            <Image src={p.src} alt={p.alt} fill sizes={SIZES} />
          </div>
        ))}
      </div>
      {/* Over the photo; shown on hover/keyboard focus on computers, always on touch screens. */}
      {canPlay && (
        <button type="button" className="slideshow__pause" onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          {playing
            ? <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
            : <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path className="slideshow__fill" d="M8 5.5v13l10.5-6.5z" /></svg>}
        </button>
      )}
      <div className="slideshow__controls">
        <div className="slideshow__dots">
          {slides.map((p, i) => (
            <button key={p.src} type="button" className="slideshow__dot" onClick={() => manual(i)}
              aria-label={`Photo ${i + 1} of ${n}`} aria-current={i === index ? "true" : undefined} />
          ))}
        </div>
        <p className="sr-only" aria-live={playing ? "off" : "polite"}>Photo {index + 1} of {n}</p>
      </div>
    </div>
  );
}
