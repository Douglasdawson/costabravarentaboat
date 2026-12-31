import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { reducedMotion } from "@/lib/clickEffects";
import { EASE } from "@/lib/photoFlight";

const MS = 360;

/**
 * Months that slide towards the side you move to, with the buttons, the keyboard or a finger.
 * `box` wraps one `role="grid"`; call `leave` right before the month changes.
 */
export function useMonthSlide(
  month: Date,
  can: (dir: -1 | 1) => boolean,
  go: (dir: -1 | 1) => void
) {
  const box = useRef<HTMLDivElement>(null);
  const time = month.getTime();
  const shown = useRef(time);
  const old = useRef<{ copy: HTMLElement; dx: number } | null>(null);
  const live = useRef({ can, go });
  live.current = { can, go };

  /** Keeps a picture of the month on screen, to push it out when the next one arrives. */
  const leave = useCallback((dx = 0) => {
    const grid = box.current?.querySelector<HTMLElement>('[role="grid"]');
    if (!box.current || !grid || reducedMotion()) return;
    box.current.querySelectorAll("[data-month-copy]").forEach(el => el.remove());
    const copy = grid.cloneNode(true) as HTMLElement;
    copy.removeAttribute("role");
    copy.removeAttribute("id");
    copy.dataset.monthCopy = "";
    copy.inert = true;
    copy.setAttribute("aria-hidden", "true");
    copy.style.cssText = `position:absolute;margin:0;translate:none;left:${grid.offsetLeft}px;top:${grid.offsetTop}px;width:${grid.offsetWidth}px`;
    old.current = { copy, dx };
  }, []);

  useLayoutEffect(() => {
    const from = shown.current;
    const last = old.current;
    shown.current = time;
    old.current = null;
    const el = box.current;
    const grid = el?.querySelector<HTMLElement>('[role="grid"]');
    if (!el || !grid) return;
    grid.style.translate = "";
    el.style.overflowX = "";
    if (from === time || !last) return;
    const dir = time > from ? 1 : -1;
    const width = el.clientWidth;
    const opts = { duration: MS, easing: EASE };
    el.style.overflowX = "clip";
    el.append(last.copy);
    grid.animate([{ translate: `${dir * width + last.dx}px 0` }, { translate: "0 0" }], opts);
    last.copy.animate([{ translate: `${last.dx}px 0` }, { translate: `${-dir * width}px 0` }], {
      ...opts,
      fill: "forwards",
    });
    // By time, not `onfinish`: a tab in the background would leave the old month behind.
    window.setTimeout(() => {
      last.copy.remove();
      if (!el.querySelector("[data-month-copy]")) el.style.overflowX = "";
    }, MS);
  }, [time]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let start: { x: number; y: number; at: number } | null = null;
    let dx = 0;
    const grid = () => el.querySelector<HTMLElement>('[role="grid"]');
    const down = (e: TouchEvent) => {
      const f = e.touches[0];
      start = e.touches.length === 1 ? { x: f.clientX, y: f.clientY, at: performance.now() } : null;
      dx = 0;
    };
    const move = (e: TouchEvent) => {
      const g = grid();
      if (!start || !g) return;
      const x = e.touches[0].clientX - start.x;
      const y = e.touches[0].clientY - start.y;
      if (!dx) {
        if (Math.hypot(x, y) < 8) return;
        // Up or down is the page scrolling: leave it alone until the next touch.
        if (Math.abs(y) > Math.abs(x)) return void (start = null);
      }
      dx = live.current.can(x < 0 ? 1 : -1) ? x : x * 0.2;
      el.style.overflowX = "clip";
      g.style.translate = `${dx}px 0`;
    };
    const up = (e: TouchEvent) => {
      const g = grid();
      if (!start || !dx || !g) return;
      const dir = dx < 0 ? 1 : -1;
      const fast = Math.abs(dx) / (performance.now() - start.at) > 0.4;
      start = null;
      if (
        e.type === "touchend" &&
        live.current.can(dir) &&
        (fast || Math.abs(dx) > el.clientWidth / 4)
      ) {
        leave(dx);
        live.current.go(dir);
        return;
      }
      g.style.translate = "";
      el.style.overflowX = "";
      if (!reducedMotion())
        g.animate([{ translate: `${dx}px 0` }, { translate: "0 0" }], {
          duration: 260,
          easing: EASE,
        });
    };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", up);
    el.addEventListener("touchcancel", up);
    return () => {
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", up);
      el.removeEventListener("touchcancel", up);
    };
  }, [leave]);

  return { box, leave };
}
