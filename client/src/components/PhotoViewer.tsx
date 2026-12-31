import { useEffect, useRef, useState, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { reducedMotion } from "@/lib/clickEffects";
import {
  croppedTo,
  EASE,
  FLIGHT_IN,
  FLIGHT_OUT,
  onScreen,
  radiusOf,
  uncropped,
} from "@/lib/photoFlight";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";

export interface ViewerPhoto {
  src: string;
  alt: string;
  caption?: ReactNode;
}

interface PhotoViewerProps {
  photos: ViewerPhoto[];
  /** Photo it opens on; read once per opening. */
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange?: (index: number) => void;
  /** Box of photo `i` on the page: the viewer grows out of it and folds back into it. */
  getOrigin?: (index: number) => HTMLElement | null;
}

const GAP = 24;
const ZOOM = 2.5;
const MAX_ZOOM = 4;
const TAP = 8;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - (1 - t) ** 4;

/** Runs `frame(0..1)` for `ms`; returns how to stop it. */
function tween(ms: number, frame: (p: number) => void): () => void {
  if (reducedMotion()) {
    frame(1);
    return () => {};
  }
  let id = 0;
  let from: number | undefined;
  const tick = (now: number) => {
    from ??= now;
    const p = Math.min(1, (now - from) / ms);
    frame(easeOut(p));
    if (p < 1) id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(id);
}

/** Full-screen photos: drag sideways to change, pinch or double tap to zoom, drag down to close. */
export default function PhotoViewer(props: PhotoViewerProps) {
  const { open, photos } = props;
  const close = useRef<() => void>(() => {});
  if (!photos.length) return null;
  return (
    <DialogPrimitive.Root open={open} onOpenChange={next => !next && close.current()}>
      <DialogPrimitive.Portal>
        {/* The portal hands its child a ref: it needs a real element. */}
        <div className="contents">
          <Stage {...props} closeRef={close} />
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Stage({
  photos,
  index,
  onOpenChange,
  onIndexChange,
  getOrigin,
  closeRef,
}: PhotoViewerProps & { closeRef: React.MutableRefObject<() => void> }) {
  const t = useTranslations();
  const [current, setCurrent] = useState(() => clamp(index, 0, photos.length - 1));
  const stage = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const go = useRef<(i: number) => void>(() => {});
  // The gestures live outside React: they read the latest props from here.
  const live = useRef({ onOpenChange, onIndexChange, getOrigin });
  live.current = { onOpenChange, onIndexChange, getOrigin };

  useEffect(() => {
    const box = stage.current;
    const strip = row.current;
    const back = backdrop.current;
    if (!box || !strip || !back) return;

    const last = photos.length - 1;
    let i = clamp(index, 0, last);
    let [z, x, y, rowX] = [1, 0, 0, 0];
    let closing = false;
    let stopRow = () => {};
    let stopPhoto = () => {};
    const photo = () => strip.children[i].querySelector("img") as HTMLImageElement;
    const page = () => box.clientWidth + GAP;
    const chrome = () => Array.from(box.querySelectorAll<HTMLElement>("[data-chrome]"));

    const place = () => {
      photo().style.transform = z === 1 && !x && !y ? "" : `translate(${x}px, ${y}px) scale(${z})`;
    };
    const placeRow = (v: number) => {
      rowX = v;
      strip.style.transform = `translateX(${v}px)`;
    };
    /** How far the zoomed photo can move before its edge shows. */
    const reach = (zoom: number): [number, number] => {
      const im = photo();
      return [
        Math.max(0, (im.offsetWidth * zoom - box.clientWidth) / 2),
        Math.max(0, (im.offsetHeight * zoom - box.clientHeight) / 2),
      ];
    };
    const zoomTo = (Z: number, X: number, Y: number) => {
      const [z0, x0, y0] = [z, x, y];
      const [mx, my] = reach(Z);
      const [x1, y1] = [clamp(X, -mx, mx), clamp(Y, -my, my)];
      stopPhoto();
      stopPhoto = tween(320, p => {
        [z, x, y] =
          p === 1 ? [Z, x1, y1] : [z0 + (Z - z0) * p, x0 + (x1 - x0) * p, y0 + (y1 - y0) * p];
        place();
      });
    };
    const show = (next: number) => {
      if (closing) return;
      const to = clamp(next, 0, last);
      stopPhoto();
      [z, x, y] = [1, 0, 0];
      place();
      if (to !== i) {
        i = to;
        setCurrent(i);
        live.current.onIndexChange?.(i);
      }
      const [a, b] = [rowX, -i * page()];
      // Past the end: a short push that comes back.
      const push = next === to ? 0 : (next < to ? 1 : -1) * 40;
      stopRow();
      stopRow = tween(380, p => placeRow(a + (b - a) * p + push * Math.sin(Math.PI * p) * (1 - p)));
    };
    go.current = d => show(i + d);

    /** Grows from the photo on the page, or fades when it is not in sight. */
    const enter = () => {
      placeRow(-i * page());
      if (reducedMotion()) return;
      const im = photo();
      const origin = live.current.getOrigin?.(i);
      const from = origin?.getBoundingClientRect();
      const fade = [{ opacity: 0 }, { opacity: 1 }];
      back.animate(fade, { duration: 300 });
      chrome().forEach(c =>
        c.animate([{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], FLIGHT_IN)
      );
      if (!origin || !from || !onScreen(from) || !im.offsetHeight) {
        im.animate(fade, { duration: 200 });
        return;
      }
      origin.style.visibility = "hidden";
      const grow = im.animate(
        [croppedTo(im.getBoundingClientRect(), from, radiusOf(origin)), uncropped()],
        { duration: FLIGHT_IN, easing: EASE }
      );
      grow.onfinish = grow.oncancel = () => (origin.style.visibility = "");
      window.setTimeout(() => (origin.style.visibility = ""), FLIGHT_IN + 300);
    };

    const leave = () => {
      if (closing) return;
      closing = true;
      const end = () => live.current.onOpenChange(false);
      if (reducedMotion()) return end();
      stopPhoto();
      stopRow();
      const im = photo();
      const start = { ...uncropped(), transform: im.style.transform || "none" };
      im.style.transform = "";
      placeRow(-i * page());
      const origin = live.current.getOrigin?.(i);
      const to = origin?.getBoundingClientRect();
      const home = origin && to && onScreen(to) && im.offsetHeight;
      const opts: KeyframeAnimationOptions = {
        duration: FLIGHT_OUT,
        easing: EASE,
        fill: "forwards",
      };
      back.animate([{ opacity: back.style.opacity || 1 }, { opacity: 0 }], {
        duration: FLIGHT_OUT - 60,
        fill: "forwards",
      });
      chrome().forEach(c => (c.style.opacity = "0"));
      if (home) origin.style.visibility = "hidden";
      im.animate(
        home
          ? [start, croppedTo(im.getBoundingClientRect(), to, radiusOf(origin))]
          : [
              { ...start, opacity: 1 },
              { ...start, opacity: 0 },
            ],
        opts
      );
      window.setTimeout(() => {
        if (home) origin.style.visibility = "";
        end();
      }, FLIGHT_OUT);
    };
    closeRef.current = leave;

    /* ---- fingers ---- */
    type Point = { x: number; y: number };
    type Gesture = {
      kind: "" | "pinch" | "pan" | "swipe" | "dismiss";
      from: Point;
      start: { z: number; x: number; y: number; row: number; gap: number };
      at: number;
    };
    const fingers = new Map<number, Point>();
    let g: Gesture | null = null;
    let tappedAt = 0;
    const middle = (): Point & { gap: number } => {
      const [a, b] = Array.from(fingers.values());
      return {
        x: (a.x + b.x) / 2 - box.clientWidth / 2,
        y: (a.y + b.y) / 2 - box.clientHeight / 2,
        gap: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      };
    };
    const begin = () => {
      const start = { z, x, y, row: rowX, gap: 1 };
      const at = performance.now();
      if (fingers.size === 2) {
        const m = middle();
        g = { kind: "pinch", from: m, start: { ...start, gap: m.gap }, at };
      } else if (fingers.size === 1) {
        g = { kind: z > 1.01 ? "pan" : "", from: Array.from(fingers.values())[0], start, at };
      } else g = null;
    };
    const down = (e: PointerEvent) => {
      if (closing || e.button !== 0 || (e.target as Element).closest("button, a")) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      box.setPointerCapture(e.pointerId);
      stopPhoto();
      stopRow();
      begin();
    };
    const move = (e: PointerEvent) => {
      if (closing || !g || !fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const { start } = g;
      if (g.kind === "pinch") {
        if (fingers.size !== 2) return;
        const m = middle();
        z = clamp((start.z * m.gap) / start.gap, 0.7, MAX_ZOOM + 1);
        const r = z / start.z;
        x = m.x - (g.from.x - start.x) * r;
        y = m.y - (g.from.y - start.y) * r;
        return place();
      }
      const dx = e.clientX - g.from.x;
      const dy = e.clientY - g.from.y;
      if (!g.kind) {
        if (Math.hypot(dx, dy) < TAP) return;
        g.kind = Math.abs(dx) > Math.abs(dy) ? "swipe" : "dismiss";
      }
      if (g.kind === "pan") {
        x = start.x + dx;
        y = start.y + dy;
        place();
      } else if (g.kind === "swipe") {
        const edge = (i === 0 && dx > 0) || (i === last && dx < 0);
        placeRow(start.row + dx * (edge ? 0.3 : 1));
      } else {
        const away = Math.min(1, Math.abs(dy) / box.clientHeight);
        [z, x, y] = [1 - away * 0.45, dx, dy];
        place();
        back.style.opacity = String(Math.max(0, 1 - away * 1.3));
      }
    };
    const offPhoto = (p: Point) => {
      const r = photo().getBoundingClientRect();
      return p.x < r.left || p.x > r.right || p.y < r.top || p.y > r.bottom;
    };
    let toggledAt = 0;
    const toggleZoom = (e: MouseEvent) => {
      tappedAt = 0;
      toggledAt = performance.now();
      if (z > 1.01) return zoomTo(1, 0, 0);
      const cx = e.clientX - box.clientWidth / 2;
      const cy = e.clientY - box.clientHeight / 2;
      zoomTo(ZOOM, cx * (1 - ZOOM), cy * (1 - ZOOM));
    };
    // iPhone Safari keeps the second tap to itself: no pointer events, only dblclick.
    // Elsewhere both arrive, so the one that comes right after the pointer is dropped.
    const twice = (e: MouseEvent) => {
      if (closing || (e.target as Element).closest("button, a")) return;
      if (performance.now() - toggledAt > 500) toggleZoom(e);
    };
    const up = (e: PointerEvent) => {
      if (!fingers.delete(e.pointerId) || !g || closing) return;
      const { kind, from, at, start } = g;
      const dx = e.clientX - from.x;
      const dy = e.clientY - from.y;
      const ms = Math.max(1, performance.now() - at);
      const cancelled = e.type === "pointercancel";
      // The finger left over from a pinch does nothing: the zoom settles as soon as one is lifted.
      g = null;
      if (kind === "pinch" || (kind === "pan" && Math.hypot(dx, dy) > TAP)) {
        const Z = clamp(z, 1, MAX_ZOOM);
        return zoomTo(Z < 1.02 ? 1 : Z, (x * Z) / z, (y * Z) / z);
      }
      if (fingers.size) return begin();
      if (kind === "swipe") {
        const far = Math.abs(dx) > box.clientWidth * 0.25 || Math.abs(dx) / ms > 0.4;
        return show(far && !cancelled ? i - Math.sign(dx) : i);
      }
      if (kind === "dismiss") {
        if (!cancelled && (Math.abs(dy) > 110 || Math.abs(dy) / ms > 0.6)) return leave();
        back.style.opacity = "";
        return zoomTo(1, 0, 0);
      }
      // A tap that caught the row half way: finish the trip.
      if (Math.abs(start.row + i * page()) > 1) return show(i);
      if (cancelled) return;
      const now = performance.now();
      if (now - tappedAt < 320) return toggleZoom(e);
      tappedAt = now;
      if (z <= 1.01 && offPhoto({ x: e.clientX, y: e.clientY })) leave();
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (closing || g) return;
      stopPhoto();
      const Z = clamp(z * Math.exp(-e.deltaY * 0.004), 1, MAX_ZOOM);
      const cx = e.clientX - box.clientWidth / 2;
      const cy = e.clientY - box.clientHeight / 2;
      const [mx, my] = reach(Z);
      x = clamp(cx - ((cx - x) * Z) / z, -mx, mx);
      y = clamp(cy - ((cy - y) * Z) / z, -my, my);
      z = Z;
      place();
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") show(i + 1);
      else if (e.key === "ArrowLeft") show(i - 1);
    };
    const resize = () => {
      stopRow();
      stopPhoto();
      [z, x, y] = [1, 0, 0];
      place();
      placeRow(-i * page());
    };
    const block = (e: Event) => e.preventDefault();

    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("dblclick", twice);
    box.addEventListener("wheel", wheel, { passive: false });
    // iOS Safari zooms the whole page unless its own gestures are cancelled.
    box.addEventListener("touchmove", block, { passive: false });
    box.addEventListener("gesturestart", block, { passive: false });
    window.addEventListener("keydown", keys);
    window.addEventListener("resize", resize);

    // Wait for the photo's real size (it is usually cached), but never hold the window for it.
    let gone = false;
    const first = photo();
    placeRow(-i * page());
    if (first.complete && first.naturalWidth) enter();
    else
      void Promise.race([first.decode(), new Promise(r => setTimeout(r, 250))])
        .catch(() => {})
        .then(() => !gone && enter());

    return () => {
      gone = true;
      stopRow();
      stopPhoto();
      window.removeEventListener("keydown", keys);
      window.removeEventListener("resize", resize);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      box.removeEventListener("dblclick", twice);
      box.removeEventListener("wheel", wheel);
      box.removeEventListener("touchmove", block);
      box.removeEventListener("gesturestart", block);
    };
    // One set-up per opening: the stage is unmounted on close.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const round =
    "absolute z-10 flex size-11 items-center justify-center rounded-full bg-black/55 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const many = photos.length > 1;
  return (
    <>
      <DialogPrimitive.Overlay
        ref={backdrop}
        className="fixed inset-0 z-[90] bg-[hsl(215_55%_7%)]"
      />
      <DialogPrimitive.Content
        ref={stage}
        aria-describedby={undefined}
        onOpenAutoFocus={e => {
          e.preventDefault();
          stage.current?.focus({ preventScroll: true });
        }}
        onCloseAutoFocus={e => {
          e.preventDefault();
          getOrigin?.(current)?.closest<HTMLElement>("button, a")?.focus({ preventScroll: true });
        }}
        className="fixed inset-0 z-[90] touch-none select-none overflow-hidden text-white focus:outline-none"
        data-testid="photo-viewer"
      >
        <DialogPrimitive.Title className="sr-only">{t.photoLightbox.title}</DialogPrimitive.Title>
        <div ref={row} className="absolute inset-0">
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="absolute top-0 flex h-full w-full items-center justify-center"
              style={{ left: `calc(${i * 100}% + ${i * GAP}px)` }}
              aria-hidden={i !== current}
            >
              {/* Only the neighbours load: the rest wait until they are next. */}
              <img
                src={Math.abs(i - current) <= 1 ? p.src : undefined}
                alt={p.alt}
                draggable={false}
                className="pointer-events-none max-h-full max-w-full flex-none will-change-transform lg:max-h-[88%] lg:max-w-[86%]"
              />
            </div>
          ))}
        </div>
        <p
          data-chrome
          aria-live="polite"
          className="absolute left-5 top-[calc(1.25rem+env(safe-area-inset-top,0px))] text-sm tabular-nums"
        >
          {current + 1} / {photos.length}
        </p>
        {photos[current].caption && (
          <div
            data-chrome
            className="absolute inset-x-0 bottom-0 bg-black/55 px-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-4"
          >
            {photos[current].caption}
          </div>
        )}
        <DialogPrimitive.Close
          data-chrome
          aria-label={t.photoLightbox.close}
          className={cn(round, "right-3 top-[calc(0.75rem+env(safe-area-inset-top,0px))]")}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </DialogPrimitive.Close>
        {many &&
          ([-1, 1] as const).map(d => {
            const Icon = d < 0 ? ChevronLeft : ChevronRight;
            return (
              <button
                key={d}
                type="button"
                data-chrome
                onClick={() => go.current(d)}
                aria-label={d < 0 ? t.photoLightbox.previous : t.photoLightbox.next}
                className={cn(
                  round,
                  // With a finger the photo itself is the control.
                  "top-1/2 -mt-[22px] pointer-coarse:sr-only",
                  d < 0 ? "left-3" : "right-3"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            );
          })}
      </DialogPrimitive.Content>
    </>
  );
}
