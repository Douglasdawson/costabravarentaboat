import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Phone-only horizontal scroll-snap gallery (the Apple "card set" pattern): a row of tiles with the
 * next one peeking in, plus dots. Every class is `max-sm:` so from sm up the markup is untouched.
 */
export const PHONE_SCROLLER =
  "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-1 max-sm:scroll-px-4 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden";
/** Width of one tile in the row; `82%` leaves a sliver of the next one visible. */
export const PHONE_ITEM = "max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start";

/**
 * Tracks which tile is in view and lets the dots jump to one. With `autoplayMs` it also advances by
 * itself (looping): the active dot fills over that time (GalleryDots) and its end moves to the next
 * tile, so the bar and the slide never drift apart. It only plays while the row is on screen and the
 * tab is visible, never with prefers-reduced-motion, and stops for good once the visitor moves the
 * row themselves (a horizontal scroll we did not start). Vertical page scrolling over the row, taps
 * and the mouse wheel do not count. Where the row does not overflow (sm and up) it never plays.
 * With `timer` the advance comes from a plain interval instead of the dot fill (the dots are hidden
 * from sm up, so their transition never ends there): used by the one-row scroller layout, where the
 * row can overflow at any width.
 */
export function usePhoneGallery(count: number, autoplayMs?: number, timer = false) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);
  /** Until this time a scroll event is ours (advance/reset), not the visitor's. */
  const ours = useRef(0);
  const step = () => {
    const el = ref.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return 0;
    return first.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
  };
  const onScroll = () => {
    const now = performance.now();
    if (now <= ours.current) {
      // Our own scroll is still running (the loop back from the last tile crosses several and
      // outlasts the first second): keep the window open while its events keep coming.
      ours.current = now + 200;
    } else if (!stopped.current) {
      stopped.current = true;
      setPlaying(false);
    }
    const w = step();
    if (ref.current && w) setActive(Math.min(count - 1, Math.round(ref.current.scrollLeft / w)));
  };
  const smooth = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const goTo = (i: number) => {
    stopped.current = true;
    setPlaying(false);
    ref.current?.scrollTo({ left: i * step(), behavior: smooth() });
  };
  const advance = () => {
    const el = ref.current;
    if (!el) return;
    ours.current = performance.now() + 1000;
    // At the end of the row (it may not reach the last tile's snap point) loop back to the start.
    const max = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft >= max - 2 ? 0 : Math.min(((active + 1) % count) * step(), max);
    el.scrollTo({ left, behavior: smooth() });
  };
  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  useEffect(() => {
    const el = ref.current;
    if (!el || !autoplayMs || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let inView = false;
    const recompute = () =>
      setPlaying(
        !stopped.current && inView && !document.hidden && el.scrollWidth > el.clientWidth + 1
      );
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      recompute();
    }, { threshold: 0.6 });
    io.observe(el);
    document.addEventListener("visibilitychange", recompute);
    window.addEventListener("resize", recompute);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", recompute);
      window.removeEventListener("resize", recompute);
    };
  }, [autoplayMs, count]);

  useEffect(() => {
    if (!timer || !playing || !autoplayMs) return;
    const id = window.setInterval(() => advanceRef.current(), autoplayMs);
    return () => window.clearInterval(id);
  }, [timer, playing, autoplayMs]);

  const reset = useCallback(() => {
    ours.current = performance.now() + 1000;
    ref.current?.scrollTo({ left: 0 });
    setActive(0);
  }, []);
  return { ref, active, onScroll, goTo, reset, advance, progressMs: playing && !timer ? autoplayMs : undefined };
}

/** The active dot's fill: grows over `ms` and calls `onDone` when full. Remounted per tile. */
function DotFill({ ms, onDone }: { ms: number; onDone: () => void }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setGo(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <span
      aria-hidden="true"
      onTransitionEnd={onDone}
      className="block h-full w-full origin-left rounded-full bg-foreground"
      style={{ transform: `scaleX(${go ? 1 : 0})`, transition: go ? `transform ${ms}ms linear` : "none" }}
    />
  );
}

export function GalleryDots({
  labels,
  active,
  onSelect,
  progressMs,
  onAdvance,
}: {
  labels: string[];
  active: number;
  onSelect: (i: number) => void;
  /** While set, the active dot is a progress bar that fills in this many ms, then calls onAdvance. */
  progressMs?: number;
  onAdvance?: () => void;
}) {
  if (labels.length < 2) return null;
  return (
    <div className="mt-4 flex justify-center sm:hidden">
      {labels.map((label, i) => (
        <button
          key={`${label}-${i}`}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={label}
          aria-current={active === i ? "true" : undefined}
          className="flex size-8 items-center justify-center"
        >
          <span
            className={`block h-2 overflow-hidden rounded-full transition-all duration-300 motion-reduce:transition-none ${
              active === i ? (progressMs ? "w-5 bg-foreground/25" : "w-5 bg-foreground") : "w-2 bg-foreground/25"
            }`}
          >
            {active === i && progressMs && onAdvance && (
              <DotFill key={`${i}-${progressMs}`} ms={progressMs} onDone={onAdvance} />
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
