/**
 * Click effects of the public site: one press for every button plus one gesture per kind of action. A single delegated
 * listener recognises the action by what the button already is (its icon, `aria-pressed`, a wa.me link), so new buttons
 * get theirs for free. Everything is WAAPI: Tailwind `transition-*` classes cannot override it, and a phone tap (50-80 ms)
 * is too short for `:active`. Nothing here delays the action. Opt out with `data-no-effect`.
 */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const PRESS_IN = 60;
const PRESS_MIN = 120;
const PRESS_OUT = 260;
/** With a finger, wait a moment in case it is the start of a scroll; past this movement (px) it is one. */
const TOUCH_WAIT = 70;
const SCROLL_SLOP = 6;

const CONTROL = 'button, a[href], summary, [role="button"]';

let openingWhatsApp = "";
let last: { el: HTMLElement; x: number; y: number; at: number } | null = null;
const running = new WeakMap<HTMLElement, () => void>();

export const reducedMotion = (): boolean =>
  matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate;

const isAdmin = (): boolean =>
  document.body.classList.contains("crm-scope") || /^\/(crm|admin)(\/|$)/.test(location.pathname);

const isVisible = (el: Element): boolean => {
  const r = el.getBoundingClientRect();
  return (
    el.isConnected &&
    r.width > 0 &&
    r.bottom > 0 &&
    r.top < innerHeight &&
    r.right > 0 &&
    r.left < innerWidth &&
    getComputedStyle(el).visibility !== "hidden"
  );
};

function controlOf(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element) || isAdmin()) return null;
  const el = target.closest<HTMLElement>(CONTROL);
  if (!el || el.closest("[data-no-effect]") || el.matches(':disabled, [aria-disabled="true"]'))
    return null;
  return el;
}

/* ------------------------------------------------------------------ press */

/** Round buttons sink 10 %, wide ones 3.5 %, big cards and rows barely move: to the eye they all go down the same. */
const depth = (w: number, h: number): number =>
  w <= 64 && h <= 64 ? 0.9 : w > 480 || h > 100 ? 0.985 : 0.965;

function onPointerDown(e: PointerEvent): void {
  if (e.button !== 0) return;
  const el = controlOf(e.target);
  if (!el) return;
  last = { el, x: e.clientX, y: e.clientY, at: performance.now() };
  // A link inside a sentence is text, not a button.
  if (reducedMotion() || getComputedStyle(el).display === "inline") return;

  const scale = String(depth(el.offsetWidth, el.offsetHeight));
  let down: Animation | null = null;
  let since = 0;
  const sink = () => {
    since = performance.now();
    down = el.animate([{ scale }], { duration: PRESS_IN, easing: EASE, fill: "forwards" });
  };
  const timer = e.pointerType === "mouse" ? (sink(), 0) : window.setTimeout(sink, TOUCH_WAIT);

  const end = (ev: PointerEvent) => {
    if (ev.pointerId !== e.pointerId) return;
    const moved = Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) >= SCROLL_SLOP;
    if (ev.type === "pointermove" && (e.pointerType === "mouse" || !moved)) return;
    const scrolled = ev.type !== "pointerup";
    window.removeEventListener("pointermove", end, true);
    window.removeEventListener("pointerup", end, true);
    window.removeEventListener("pointercancel", end, true);
    if (!down) {
      window.clearTimeout(timer);
      if (scrolled) return;
      sink();
    }
    window.setTimeout(
      () => {
        down?.cancel();
        el.animate([{ scale }, { scale: "1" }], { duration: PRESS_OUT, easing: EASE });
      },
      scrolled ? 0 : Math.max(0, PRESS_MIN - (performance.now() - since))
    );
  };
  window.addEventListener("pointermove", end, { capture: true, passive: true });
  window.addEventListener("pointerup", end, true);
  window.addEventListener("pointercancel", end, true);
}

/* ------------------------------------------------------------------ icons */

/** The arrow leaves by its side and another one comes in behind. The clip travels with it, so no wrapper is needed. */
function relay(svg: Element, x: -1 | 0 | 1, y: -1 | 0 | 1 = 0): void {
  const at = (d: 1 | -1) => {
    const [dx, dy] = [x * d, y * d];
    const side = (on: boolean) => (on ? "100%" : "0%");
    return {
      translate: `${dx * 100}% ${dy * 100}%`,
      clipPath: `inset(${side(dy < 0)} ${side(dx > 0)} ${side(dy > 0)} ${side(dx < 0)})`,
    };
  };
  const rest = { translate: "0 0", clipPath: "inset(0% 0% 0% 0%)" };
  svg.animate(
    [
      { ...rest, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
      { ...at(1), offset: 0.4 },
      { ...at(-1), offset: 0.4, easing: EASE },
      rest,
    ],
    { duration: 360 }
  );
}

const push = (svg: Element, x: -1 | 1) =>
  svg.animate(
    [{ translate: "0 0" }, { translate: `${x * 5}px 0`, offset: 0.35 }, { translate: "0 0" }],
    { duration: 320, easing: EASE }
  );

const ICONS: Array<[string, (svg: Element) => void]> = [
  [".lucide-arrow-right", s => relay(s, 1)],
  [".lucide-arrow-left", s => relay(s, -1)],
  [".lucide-arrow-up-right, .lucide-external-link", s => relay(s, 1, -1)],
  [".lucide-chevron-right", s => push(s, 1)],
  [".lucide-chevron-left", s => push(s, -1)],
  [
    ".lucide-x",
    s => s.animate([{ rotate: "0deg" }, { rotate: "90deg" }], { duration: 220, easing: EASE }),
  ],
  [
    ".lucide-phone",
    s =>
      s.animate(
        [
          { rotate: "0deg", translate: "0 0" },
          { rotate: "-22deg", translate: "1px -3px", offset: 0.4 },
          { rotate: "0deg", translate: "0 0" },
        ],
        { duration: 420, easing: EASE }
      ),
  ],
];

/* ------------------------------------------------------------------ ink */

const TRANSPARENT = /^(transparent|rgba\(.*, 0\)|color\(.*\/ 0\))$/;

/** A circle of `color` grows from a point, over the background of the button and under its content. */
function ink(el: HTMLElement, x: number, y: number, color: string, under?: string, hold = 0): void {
  running.get(el)?.();
  const r = el.getBoundingClientRect();
  const d = 2 * Math.hypot(Math.max(x - r.left, r.right - x), Math.max(y - r.top, r.bottom - y));
  const saved = el.style.cssText;
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  el.style.isolation = "isolate";
  el.style.overflow = "hidden";
  if (under) {
    // Back to the old look until the circle covers it; the ring of the picked cards waits too.
    el.style.transition = "none";
    el.style.backgroundColor = under;
    el.style.boxShadow = "none";
  }
  const box = document.createElement("span");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = `position:absolute;inset:0;z-index:-1;overflow:hidden;border-radius:inherit;pointer-events:none`;
  const drop = document.createElement("span");
  drop.style.cssText = `position:absolute;left:${x - r.left - d / 2}px;top:${y - r.top - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:${color}`;
  box.append(drop);
  el.append(box);
  let done = false;
  const clean = () => {
    if (done) return;
    done = true;
    running.delete(el);
    if (under) {
      // The background changes at once, hidden by the circle; the ring fades in with the button's own transition.
      el.style.backgroundColor = "";
      void el.offsetWidth;
      el.style.transition = "";
      void el.offsetWidth;
    }
    box.remove();
    el.style.cssText = saved;
  };
  running.set(el, clean);
  drop.animate([{ scale: "0" }, { scale: "1" }], {
    duration: 460,
    easing: EASE,
    fill: "forwards",
  });
  window.setTimeout(() => {
    if (!hold || done) return clean();
    box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).onfinish = clean;
  }, 460 + hold);
}

const CHOICE_STATE = ["aria-pressed", "aria-checked", "aria-selected"];
const isChosen = (el: Element): boolean => CHOICE_STATE.some(a => el.getAttribute(a) === "true");

/* ------------------------------------------------------------------ WhatsApp */

/** Dark green floods from the icon and, where it fits, the label says WhatsApp is opening. */
export function floodWhatsApp(el: HTMLElement): void {
  const style = getComputedStyle(el);
  if (TRANSPARENT.test(style.backgroundColor)) return;
  const box = (el.querySelector("svg") ?? el).getBoundingClientRect();
  if (!reducedMotion())
    ink(
      el,
      box.left + box.width / 2,
      box.top + box.height / 2,
      "hsl(var(--whatsapp-active))",
      undefined,
      1300
    );
  if (!reducedMotion()) el.style.color = "#fff";

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const filled = texts.filter(n => n.data.trim());
  if (!openingWhatsApp || filled.length !== 1) return;
  const [node] = filled;
  const before = node.data;
  const { width, height } = el.getBoundingClientRect();
  node.data = openingWhatsApp;
  const now = el.getBoundingClientRect();
  if (now.width > width + 1 || now.height > height + 1 || el.scrollWidth > el.clientWidth + 1) {
    node.data = before;
    return;
  }
  const minWidth = el.style.minWidth;
  el.style.minWidth = `${el.offsetWidth ? Math.ceil(width) : 0}px`;
  window.setTimeout(() => {
    if (node.data === openingWhatsApp) node.data = before;
    el.style.minWidth = minWidth;
  }, 1760);
}

/* ------------------------------------------------------------------ click */

function onClick(e: MouseEvent): void {
  const el = controlOf(e.target);
  if (!el) return;
  const r = el.getBoundingClientRect();
  // detail 0 = keyboard: no finger, so everything starts from the middle.
  const byPointer = e.detail > 0;
  const x = byPointer ? e.clientX : r.left + r.width / 2;
  const y = byPointer ? e.clientY : r.top + r.height / 2;
  last = { el, x, y, at: performance.now() };

  const href = el.getAttribute("href") ?? "";
  if (/wa\.me|api\.whatsapp\.com/.test(href) || el.hasAttribute("data-whatsapp")) floodWhatsApp(el);
  if (reducedMotion()) return;

  for (const [selector, play] of ICONS) {
    const found = el.querySelectorAll(selector);
    if (found.length) play(found[found.length - 1]);
  }

  if (!CHOICE_STATE.some(a => el.hasAttribute(a)) || isChosen(el)) return;
  const under = getComputedStyle(el).backgroundColor;
  requestAnimationFrame(() => {
    if (!el.isConnected || !isChosen(el)) return;
    // The colour transition of the button is replaced by the ink.
    el.getAnimations().forEach(a => {
      if (a instanceof CSSTransition && a.transitionProperty !== "scale") a.finish();
    });
    const color = getComputedStyle(el).backgroundColor;
    if (color !== under && !TRANSPARENT.test(color)) ink(el, x, y, color, under);
  });
}

export function setOpeningWhatsAppLabel(label: string): void {
  openingWhatsApp = label;
}

export function installClickEffects(): () => void {
  window.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });
  window.addEventListener("click", onClick, true);
  return () => {
    window.removeEventListener("pointerdown", onPointerDown, true);
    window.removeEventListener("click", onClick, true);
  };
}

/* ------------------------------------------------------------------ windows */

/** Makes the next window come out of this element instead of the last button clicked. */
export function setWindowOrigin(el: HTMLElement): void {
  const r = el.getBoundingClientRect();
  last = { el, x: r.left + r.width / 2, y: r.top + r.height / 2, at: performance.now() };
}

export const lastButton = (): HTMLElement | null => last?.el ?? null;

export const lastPoint = (): { x: number; y: number } | null =>
  last && performance.now() - last.at < 1000 ? { x: last.x, y: last.y } : null;

const cut = (el: Element, r = el.getBoundingClientRect()): string => {
  const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, r.height / 2);
  return `inset(${r.top}px ${document.documentElement.clientWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${radius}px)`;
};

/**
 * The window grows out of the button that opened it and folds back into it. The button is often outside the window (header,
 * price rows), so what moves is a full-screen veil cut from one box to the other; the window shows once it is covered.
 * With no recent click (a promo that opens by itself) or no button left to return to, the CSS animation stays.
 */
export function growFromButton(win: HTMLElement): (() => void) | undefined {
  if (isAdmin() || reducedMotion() || !last || performance.now() - last.at > 1000) return;
  const from = last.el;
  if (!isVisible(from) || win.contains(from)) return;
  // `background` of the button, or navy when it is see-through.
  const own = getComputedStyle(from).backgroundColor;
  const color = /^rgb\(/.test(own) ? own : "hsl(var(--cta))";
  const veil = () => {
    const v = document.createElement("div");
    v.setAttribute("aria-hidden", "true");
    v.style.cssText = `position:fixed;inset:0;z-index:400;pointer-events:none;background:${color}`;
    document.body.append(v);
    return v;
  };

  win.dataset.grow = "";
  const v = veil();
  v.animate([{ clipPath: cut(from) }, { clipPath: cut(win) }], { duration: 480, easing: EASE });
  v.animate(
    [{ opacity: 1 }, { opacity: 1, offset: 0.42 }, { opacity: 0, offset: 0.85 }, { opacity: 0 }],
    480
  ).onfinish = () => v.remove();

  const watch = new MutationObserver(() => {
    if (win.dataset.state !== "closed") return;
    watch.disconnect();
    if (!isVisible(from)) {
      delete win.dataset.grow;
      return;
    }
    const w = veil();
    const start = cut(win);
    w.animate(
      [{ opacity: 0 }, { opacity: 1, offset: 0.24 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }],
      { duration: 380, fill: "forwards" }
    );
    w.animate(
      [
        { clipPath: start },
        { clipPath: start, offset: 0.24, easing: "cubic-bezier(0.5, 0, 0.15, 1)" },
        { clipPath: cut(from) },
      ],
      { duration: 380, fill: "forwards" }
    ).onfinish = () => w.remove();
  });
  watch.observe(win, { attributes: true, attributeFilter: ["data-state"] });
  return () => watch.disconnect();
}

/* ------------------------------------------------------------------ one-off gestures */

/** Says no: a limit reached, a form that failed. */
export function shake(el: Element | null, px = 6): void {
  if (!el || reducedMotion()) return;
  el.animate(
    [0, -px, px, -px / 2, 0].map(x => ({ translate: `${x}px 0` })),
    { duration: 320, easing: "ease-in-out" }
  );
}

/** The garment flies to the bag. Resolves on landing, or at once if either is out of sight. */
export async function flyToBag(
  img: HTMLImageElement | null,
  bag: HTMLElement | null
): Promise<void> {
  if (!img || !bag || reducedMotion() || !isVisible(img) || !isVisible(bag)) return;
  const a = img.getBoundingClientRect();
  const z = bag.getBoundingClientRect();
  const size = Math.min(a.width, 220);
  const left = a.left + (a.width - size) / 2;
  const top = Math.max(a.top, 0) + 20;
  const mover = document.createElement("div");
  mover.setAttribute("aria-hidden", "true");
  mover.style.cssText = `position:fixed;z-index:400;pointer-events:none;left:${left}px;top:${top}px;width:${size}px;height:${size}px`;
  const copy = document.createElement("img");
  copy.src = img.currentSrc || img.src;
  copy.alt = "";
  copy.style.cssText =
    "width:100%;height:100%;object-fit:contain;border-radius:20px;background:#fff";
  mover.append(copy);
  document.body.append(mover);
  const dx = z.left + z.width / 2 - left - size / 2;
  const dy = z.top + z.height / 2 - top - size / 2;
  mover.animate([{ translate: "0 0" }, { translate: `${dx}px 0` }], {
    duration: 480,
    easing: "cubic-bezier(0.4, 0, 0.7, 1)",
    fill: "forwards",
  });
  const fly = copy.animate(
    [
      { translate: "0 0", scale: "1", opacity: 1 },
      { opacity: 1, offset: 0.8 },
      { translate: `0 ${dy}px`, scale: "0.1", opacity: 0.2 },
    ],
    { duration: 480, easing: "cubic-bezier(0.2, 0.6, 0.3, 1)", fill: "forwards" }
  );
  // A tab sent to the background can leave the animation waiting: the cart must open anyway.
  await Promise.race([fly.finished, new Promise(done => setTimeout(done, 700))]);
  mover.remove();
  bag.animate([{ translate: "0 0" }, { translate: "0 4px" }, { translate: "0 0" }], {
    duration: 280,
    easing: EASE,
  });
}
