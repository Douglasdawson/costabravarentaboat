import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { reducedMotion } from "@/lib/clickEffects";
import { EASE } from "@/lib/photoFlight";
import { cn } from "@/lib/utils";

/** Row of photos that follows the finger (native scroll-snap). The slides are the direct children of `ref`. */
export function usePhotoTrack(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  /** Where the arrows are heading: two quick taps move two photos. */
  const heading = useRef<number | null>(null);
  const settle = useRef(0);

  const left = (el: HTMLElement, i: number): number => {
    const slides = el.children as HTMLCollectionOf<HTMLElement>;
    if (!slides[i]) return 0;
    return Math.min(el.scrollWidth - el.clientWidth, slides[i].offsetLeft - slides[0].offsetLeft);
  };

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    let near = 0;
    for (let i = 1; i < el.children.length; i++)
      if (Math.abs(left(el, i) - el.scrollLeft) < Math.abs(left(el, near) - el.scrollLeft))
        near = i;
    setIndex(near);
    const max = el.scrollWidth - el.clientWidth;
    const done = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    // The ring reads it from the shared parent, without a render per frame.
    el.closest<HTMLElement>("[data-photo-track]")?.style.setProperty(
      "--ring",
      String((1 + done * (count - 1)) / count)
    );
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => (heading.current = null), 140);
  }, [count]);

  useEffect(() => {
    onScroll();
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(settle.current);
    };
  }, [onScroll]);

  const goTo = useCallback((i: number, instant = false) => {
    const el = ref.current;
    if (!el) return;
    const behavior = instant || reducedMotion() ? "instant" : "smooth";
    el.scrollTo({ left: left(el, i), behavior: behavior as ScrollBehavior });
  }, []);

  /** One photo on; past either end the row gives a little and comes back. */
  const step = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    const next = (heading.current ?? index) + dir;
    if (next < 0 || next >= count) {
      if (reducedMotion()) return;
      for (const slide of Array.from(el.children))
        slide.animate(
          [{ translate: "0" }, { translate: `${-dir * 16}px 0`, offset: 0.3 }, { translate: "0" }],
          { duration: 420, easing: EASE }
        );
      return;
    }
    heading.current = next;
    goTo(next);
  };

  return { ref, index, onScroll, goTo, step };
}

/** Round arrow; the forward one carries a ring that fills as the photos go by. */
export function PhotoArrow({
  dir,
  label,
  end,
  onClick,
  className,
}: {
  dir: -1 | 1;
  label: string;
  /** No more photos this way: it stays focusable and answers with the stop. */
  end: boolean;
  onClick: () => void;
  className?: string;
}) {
  const Icon = dir < 0 ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-disabled={end}
      data-testid={dir < 0 ? "button-prev-image" : "button-next-image"}
      className={cn(
        "relative flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta",
        className
      )}
    >
      <svg
        viewBox="0 0 44 44"
        fill="none"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
        {dir > 0 && (
          <circle
            cx="22"
            cy="22"
            r="20.5"
            pathLength={1}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ strokeDasharray: "var(--ring, 0) 2" }}
          />
        )}
      </svg>
      <Icon className={cn("h-5 w-5 transition-opacity", end && "opacity-35")} aria-hidden="true" />
    </button>
  );
}
