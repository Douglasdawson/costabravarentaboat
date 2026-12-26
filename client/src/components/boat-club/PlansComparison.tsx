import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { CalendarClock, CalendarDays, Sun, Users, type LucideIcon } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { Pastilla } from "@/components/titulin/Pastilla";
import { MiniCalendar, MiniClipboard } from "@/components/TitulinIllustrations";
import {
  BOAT_CLUB_FEATURE_KINDS,
  BOAT_CLUB_MONTHLY_EUR,
  BOAT_CLUB_OFFSEASON_MONTHLY_EUR,
  BOAT_CLUB_OFFSEASON_MONTHS,
  BOAT_CLUB_SEASON_MONTHS,
  boatClubSeasonTotals,
  type BoatClubFeatureKind,
} from "@shared/boatClubPricing";

interface Plan {
  name: string;
  price: string;
  per: string;
  summary: string;
  features: string[];
}

interface OffSeasonCopy extends Plan {
  /** "{total}" = season total */
  totalLine: string;
  note: string;
}

interface PricingCopy {
  payLabel: string;
  payMonthly: string;
  payUpfront: string;
  paySaving: string;
  /** "{months} cuotas ...: {total}" */
  monthlyLine: string;
  /** "Por temporada, en un solo pago. Mes a mes serian {total}" */
  upfrontLine: string;
  groupOutings: string;
  groupPerks: string;
}

type Mode = "monthly" | "upfront";

interface Tab extends Plan {
  /** One kind per `features` line; picks its icon (see BOAT_CLUB_FEATURE_KINDS). */
  kinds: ReadonlyArray<BoatClubFeatureKind>;
  monthlyLine: string;
  note?: string;
  /** null = the plan has no one-off payment (Primavera y Otoño). */
  upfront: { price: string; line: string; saving: string } | null;
}

export function eur(lang: string, amount: number) {
  // "always": a 4-digit total reads 1.260 (not 1260) in every locale; the DOM lib types lag behind.
  return new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    useGrouping: "always",
  } as Intl.NumberFormatOptions).format(amount);
}

/**
 * A price that counts from the old figure to the new one when the payment toggle flips (ease-out, 0.7 s).
 * The number is read off the string ("3.430 €" -> 3430); at rest and for screen readers the original
 * string is shown untouched. Still when reduced motion, and on first paint.
 */
function AnimatedPrice({ text, lang }: { text: string; lang: string }) {
  const target = Number(text.replace(/\D/g, ""));
  const [shown, setShown] = useState(target);
  const [running, setRunning] = useState(false);
  const from = useRef(target);

  useEffect(() => {
    if (
      !Number.isFinite(target) ||
      from.current === target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      from.current = target;
      setShown(target);
      setRunning(false);
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    setRunning(true);
    const tick = (now: number) => {
      const k = Math.min((now - t0) / 700, 1);
      const v = start + (target - start) * (1 - Math.pow(1 - k, 3));
      from.current = v;
      setShown(Math.round(v));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        from.current = target;
        setRunning(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  if (!Number.isFinite(target)) return <>{text}</>;
  return (
    <>
      <span aria-hidden="true">{running ? eur(lang, shown) : text}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}

interface PlansComparisonProps {
  plans: Plan[];
  offSeason: OffSeasonCopy;
  copy: PricingCopy;
  lang: string;
  /** Accessible name of the plan tablist. */
  label: string;
  cta: string;
  onCta: () => void;
  footnote: string;
  /** Section title block (h2 + intro). From lg it shares one row with the billing toggle: title centred, toggle at the end. */
  heading: ReactNode;
}

const CARD =
  "flex min-h-[4.25rem] min-w-0 flex-1 flex-col justify-center rounded-[calc(14.67px*var(--rs,1))] px-3.5 py-2.5 text-start transition-colors";
const CARD_ON =
  "bg-gradient-to-b from-white/[0.04] to-white/[0.12] ring-2 ring-inset ring-primary-foreground dark:ring-foreground";
const CARD_OFF = "ring-1 ring-inset ring-white/25 hover:ring-white/50";
const FEATURE_ICONS: Record<BoatClubFeatureKind, LucideIcon> = {
  weekday: CalendarDays,
  weekend: Sun,
  advance: CalendarClock,
  partner: Users,
};

/** Which heading a feature sits under: what you can sail, or what comes with it. */
const FEATURE_GROUP: Record<BoatClubFeatureKind, "groupOutings" | "groupPerks"> = {
  weekday: "groupOutings",
  weekend: "groupOutings",
  advance: "groupPerks",
  partner: "groupPerks",
};

/** Same timing as titulin/Pastilla. */
const PILL_LEAD = "240ms cubic-bezier(0.3, 0.7, 0.2, 1)";
const PILL_TRAIL = "480ms cubic-bezier(0.5, 0, 0.1, 1)";
const MUTED = "text-primary-foreground/75 dark:text-foreground/75";

/**
 * A caption that stays on one line: when the translation is wider than its box the
 * font shrinks to fit (never below 10px; past that it wraps, so no price is ever cut).
 */
function FitLine({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastWidth = -1;
    const fit = () => {
      lastWidth = el.clientWidth;
      el.style.fontSize = "";
      el.style.whiteSpace = "";
      const base = parseFloat(getComputedStyle(el).fontSize);
      const over = el.scrollWidth / el.clientWidth;
      el.style.whiteSpace = base / over < 10 ? "normal" : "";
      if (over > 1) el.style.fontSize = `${Math.max(base / over, 10)}px`;
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => el.clientWidth !== lastWidth && fit());
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);
  return (
    <p
      ref={ref}
      aria-live="polite"
      className={`overflow-hidden text-ellipsis whitespace-nowrap text-center text-xs ${className ?? ""}`}
    >
      {text}
    </p>
  );
}

/**
 * One navy panel for every plan: a tab per plan (the pill slides between them), what the selected plan
 * includes on the left, and the purchase on the right (monthly vs one-off price, CTA, small print).
 * All tabpanels stay in the DOM (hidden), so every plan's copy is still there for crawlers.
 */
export function PlansComparison({
  plans,
  offSeason,
  copy,
  lang,
  label,
  cta,
  onCta,
  footnote,
  heading,
}: PlansComparisonProps) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("monthly");
  const cut = footnote.indexOf(". ") + 1; // 0 when there is no second sentence
  const [pill, setPill] = useState<{ left: number; right: number } | null>(null);
  // Which way the pill travels: its leading edge runs and the other one follows (as in titulin/Pastilla, whose
  // columns are equal; these tabs have the width of their name, so they are measured).
  const cameFrom = useRef(0);
  const toRight = useRef(true);
  if (cameFrom.current !== active) {
    toRight.current = active > cameFrom.current;
    cameFrom.current = active;
  }
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  // Desktop row: fade each edge only while there are cards hidden beyond it (CSS vars read by the mask).
  const updateFade = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.style.setProperty("--fade-start", `${Math.min(Math.abs(el.scrollLeft), 32)}px`);
    el.style.setProperty(
      "--fade-end",
      `${Math.min(Math.max(max - Math.abs(el.scrollLeft), 0), 32)}px`
    );
  }, []);
  useLayoutEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    updateFade();
    const ro = new ResizeObserver(updateFade);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateFade]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  /** True while a tab click is animating the track, so the scroll handler doesn't fight it. */
  const driving = useRef<number | null>(null);
  const activeRef = useRef(0);

  const tabs: Tab[] = [
    ...plans.map((plan, i) => {
      const { monthlyTotal, upfrontTotal } = boatClubSeasonTotals(BOAT_CLUB_MONTHLY_EUR[i]);
      return {
        ...plan,
        kinds: BOAT_CLUB_FEATURE_KINDS[i],
        monthlyLine: copy.monthlyLine
          .replace("{months}", String(BOAT_CLUB_SEASON_MONTHS))
          .replace("{total}", eur(lang, monthlyTotal)),
        upfront: {
          price: eur(lang, upfrontTotal),
          line: copy.upfrontLine.replace("{total}", eur(lang, monthlyTotal)),
          saving: copy.paySaving.replace("{amount}", eur(lang, monthlyTotal - upfrontTotal)),
        },
      };
    }),
    {
      ...offSeason,
      kinds: BOAT_CLUB_FEATURE_KINDS[plans.length],
      monthlyLine: offSeason.totalLine.replace(
        "{total}",
        eur(lang, BOAT_CLUB_OFFSEASON_MONTHLY_EUR * BOAT_CLUB_OFFSEASON_MONTHS)
      ),
      note: offSeason.note,
      upfront: null,
    },
  ];
  activeRef.current = active;
  const tab = tabs[active];
  const upfront = tab.upfront !== null && mode === "upfront";

  const measure = useCallback(() => {
    const el = tabRefs.current[active];
    const list = listRef.current;
    if (el && list)
      setPill({
        left: el.offsetLeft,
        right: list.clientWidth - el.offsetLeft - el.offsetWidth,
      });
  }, [active]);

  useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [measure]);

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scrolls only the tab row (never the page) so the active tab stays visible on a phone.
  const centerTab = (i: number) => {
    const list = listRef.current;
    const el = tabRefs.current[i];
    if (!list || !el) return;
    list.scrollTo({
      left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2,
      behavior: reduceMotion() ? "auto" : "smooth",
    });
  };

  const select = (i: number, focus = false) => {
    setActive(i);
    const el = tabRefs.current[i];
    if (focus) el?.focus();
    centerTab(i);
    const left = panelRefs.current[i]?.offsetLeft;
    if (left === undefined) return;
    if (driving.current) window.clearTimeout(driving.current);
    driving.current = window.setTimeout(() => (driving.current = null), 600);
    trackRef.current?.scrollTo({ left, behavior: reduceMotion() ? "auto" : "smooth" });
  };

  // Swiping the track changes the plan: the panel nearest to the left edge is the active one.
  const onTrackScroll = () => {
    if (driving.current) {
      // A tab click is animating the track: stay out of the way until the scrolling settles.
      window.clearTimeout(driving.current);
      driving.current = window.setTimeout(() => (driving.current = null), 120);
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    let best = 0;
    panelRefs.current.forEach((p, i) => {
      const cur = panelRefs.current[best];
      if (
        p &&
        cur &&
        Math.abs(p.offsetLeft - track.scrollLeft) < Math.abs(cur.offsetLeft - track.scrollLeft)
      )
        best = i;
    });
    if (best !== active) {
      setActive(best);
      centerTab(best);
    }
  };

  // A width change moves every panel: keep the active one aligned instead of stranding the track between two.
  // (Only on a real change: observe() also reports the initial size, which would yank an animation back.)
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    let lastWidth = track.clientWidth;
    const ro = new ResizeObserver(() => {
      if (track.clientWidth === lastWidth) return;
      lastWidth = track.clientWidth;
      const left = panelRefs.current[activeRef.current]?.offsetLeft;
      if (left !== undefined) track.scrollTo({ left, behavior: "auto" });
    });
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight"
        ? active === last
          ? 0
          : active + 1
        : e.key === "ArrowLeft"
          ? active === 0
            ? last
            : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <>
      <div className="lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4 lg:rounded-full lg:bg-background/50 lg:px-3 lg:py-2.5 lg:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.28)] lg:ring-1 lg:ring-border">
        <div
          aria-hidden="true"
          className="hidden items-center gap-1 text-primary dark:text-foreground lg:col-start-1 lg:row-start-1 lg:flex"
        >
          <MiniClipboard className="size-11" />
          <MiniCalendar className="size-11" />
        </div>
        <div className="lg:col-start-2">{heading}</div>
        <div
          role="group"
          aria-label={copy.payLabel}
          className="relative hidden w-fit grid-cols-2 gap-[2px] justify-self-end rounded-full bg-foreground/5 p-[4px] lg:col-start-3 lg:row-start-1 lg:grid"
        >
          <Pastilla
            indice={mode === "monthly" ? 0 : 1}
            total={2}
            margen={4}
            hueco={2}
            className="rounded-full"
          />
          {(["monthly", "upfront"] as const).map(m => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`relative min-h-9 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-300 pointer-coarse:min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta ${
                mode === m ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m === "monthly" ? copy.payMonthly : copy.payUpfront}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-4xl [--pr:calc(22px*var(--rs,1))] rounded-[var(--pr)] bg-primary p-3 text-primary-foreground shadow-[0_2px_6px_rgba(0,0,0,0.12)] dark:bg-[hsl(215_45%_16%)] dark:text-foreground sm:p-4 lg:hidden">
        <div className="overflow-hidden rounded-full bg-white/10 p-[4px]">
          <div
            ref={listRef}
            role="tablist"
            aria-label={label}
            onKeyDown={onKeyDown}
            className="relative flex overflow-x-auto overflow-y-hidden rounded-full scrollbar-hide"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 rounded-full bg-background shadow-hundida motion-reduce:!transition-none dark:bg-white/20"
              style={
                pill
                  ? {
                      ...pill,
                      transition: toRight.current
                        ? `right ${PILL_LEAD}, left ${PILL_TRAIL}`
                        : `left ${PILL_LEAD}, right ${PILL_TRAIL}`,
                    }
                  : { display: "none" }
              }
            />
            {tabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.name}
                  ref={el => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${baseId}-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative z-10 min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current max-sm:flex-none sm:flex-1 ${
                    on
                      ? `text-foreground dark:text-foreground ${pill ? "" : "bg-background shadow-hundida dark:bg-white/20"}`
                      : `${MUTED} hover:text-primary-foreground dark:hover:text-foreground`
                  }`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-6 px-2 pb-2 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-4 lg:pb-4 lg:pt-2">
          <div
            ref={trackRef}
            onScroll={onTrackScroll}
            className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide"
          >
            {tabs.map((t, i) => (
              <div
                key={t.name}
                ref={el => {
                  panelRefs.current[i] = el;
                }}
                role="tabpanel"
                id={`${baseId}-panel-${i}`}
                aria-labelledby={`${baseId}-tab-${i}`}
                aria-hidden={i !== active}
                className="w-full shrink-0 snap-start"
              >
                <h3 className="font-heading text-2xl font-semibold text-balance">{t.name}</h3>
                <p className={`mt-1 text-sm text-pretty ${MUTED}`}>{t.summary}</p>
                <div className="mt-5 flex flex-col gap-6 text-sm">
                  {(["groupOutings", "groupPerks"] as const).map(group => {
                    const rows = t.features
                      .map((f, fi) => ({ f, kind: t.kinds[fi] }))
                      .filter(r => FEATURE_GROUP[r.kind] === group);
                    if (rows.length === 0) return null;
                    return (
                      <div key={group} className="flex flex-col gap-3">
                        <p className="border-b border-white/15 pb-2">{copy[group]}</p>
                        <ul className="flex flex-col gap-3">
                          {rows.map(({ f, kind }) => {
                            const Icon = FEATURE_ICONS[kind];
                            return (
                              <li key={f} className="flex items-start gap-2.5">
                                <Icon
                                  className="mt-px h-[1.125rem] w-[1.125rem] shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="text-pretty">{f}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
                {t.note && <p className={`mt-3 text-sm text-pretty ${MUTED}`}>{t.note}</p>}
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <div role="group" aria-label={copy.payLabel} className="flex gap-2">
              <button
                type="button"
                aria-pressed={!upfront}
                disabled={!tab.upfront}
                onClick={() => setMode("monthly")}
                className={`${CARD} ${!upfront ? CARD_ON : CARD_OFF} disabled:cursor-default`}
              >
                <span className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-heading text-xl font-semibold tabular-nums">
                    {tab.price}
                  </span>
                  <span className={`text-sm ${MUTED}`}>{tab.per}</span>
                </span>
                <span className={`text-xs ${MUTED}`}>{copy.payMonthly}</span>
              </button>
              {tab.upfront && (
                <button
                  type="button"
                  aria-pressed={upfront}
                  onClick={() => setMode("upfront")}
                  className={`${CARD} ${upfront ? CARD_ON : CARD_OFF}`}
                >
                  <span className="font-heading text-xl font-semibold tabular-nums">
                    {tab.upfront.price}
                  </span>
                  <span className={`flex flex-wrap gap-x-1.5 text-xs ${MUTED}`}>
                    {copy.payUpfront}
                    <span className="font-medium text-emerald-300">{tab.upfront.saving}</span>
                  </span>
                </button>
              )}
            </div>
            <FitLine
              text={upfront && tab.upfront ? tab.upfront.line : tab.monthlyLine}
              className={MUTED}
            />
            <PillButton tone="light" onClick={onCta} className="sm:w-full">
              {cta}
            </PillButton>
            <p className={`text-center text-xs leading-snug text-pretty ${MUTED}`}>{footnote}</p>
          </div>
        </div>
      </div>

      {/* Desktop: one light card per plan side by side (price, CTA, then what it includes); the tabs above are for phones. */}
      <div className="mt-6 hidden lg:block">
        <ul
          role="list"
          aria-label={label}
          ref={rowRef}
          onScroll={updateFade}
          className="scrollbar-hide [mask-image:linear-gradient(to_right,transparent,black_var(--fade-start,0px),black_calc(100%_-_var(--fade-end,0px)),transparent)] -mx-3 grid list-none snap-x snap-mandatory auto-cols-[minmax(19rem,1fr)] grid-flow-col grid-rows-[auto_auto_auto_auto_1fr] gap-x-3 gap-y-0 overflow-x-auto overscroll-x-contain scroll-px-3 p-3"
        >
          {tabs.map(t => {
            const up = mode === "upfront" && t.upfront !== null;
            return (
              <li
                key={t.name}
                className="relative grid snap-start row-span-5 grid-rows-subgrid rounded-[calc(13.33px*var(--rs,1))] bg-background p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:bg-card"
              >
                <div className="flex flex-col gap-0.5 px-2 pt-2">
                  <h3 className="text-base font-medium text-foreground">{t.name}</h3>
                  <p className="text-sm text-pretty text-muted-foreground">{t.summary}</p>
                </div>
                <div className="flex flex-col gap-[15px] px-2 pt-5">
                  <div>
                    <p className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-heading text-[length:calc(36px_-_var(--fs-cut))] font-semibold leading-none tabular-nums tracking-[-0.01em] text-foreground">
                        <AnimatedPrice
                          text={up && t.upfront ? t.upfront.price : t.price}
                          lang={lang}
                        />
                      </span>
                      {!up && <span className="text-sm text-muted-foreground">{t.per}</span>}
                    </p>
                    {up && t.upfront ? (
                      <p className="mt-1 text-xs leading-snug text-pretty text-muted-foreground">
                        <span className="flex gap-x-1.5 whitespace-nowrap text-sm">
                          {copy.payUpfront}
                          <span className="font-medium text-emerald-700 dark:text-emerald-300">
                            {t.upfront.saving}
                          </span>
                        </span>
                        <span className="mt-1 block">{t.upfront.line}</span>
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs leading-snug text-pretty text-muted-foreground">
                        {t.monthlyLine}
                      </p>
                    )}
                  </div>
                  <PillButton onClick={onCta} className="mt-auto sm:w-full">
                    {cta}
                  </PillButton>
                </div>
                {/* One subgrid row per group so "Ventajas" starts at the same height in every card */}
                {(["groupOutings", "groupPerks"] as const).map(group => {
                  const rows = t.features
                    .map((f, fi) => ({ f, kind: t.kinds[fi] }))
                    .filter(r => FEATURE_GROUP[r.kind] === group);
                  if (rows.length === 0) return null;
                  return (
                    <div
                      key={group}
                      className={`flex flex-col gap-3 px-2 pt-6 ${group === "groupOutings" ? "row-start-3" : "row-start-4"}`}
                    >
                      <p className="border-b border-border pb-0.5 text-sm text-muted-foreground">
                        {copy[group]}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {rows.map(({ f, kind }) => {
                          const Icon = FEATURE_ICONS[kind];
                          return (
                            <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                              <Icon className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
                              <span className="text-pretty leading-[calc(16px_-_var(--fs-cut))]">
                                {f}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
                {t.note && (
                  <p className="row-start-5 px-2 pt-6 text-[12px] text-pretty text-muted-foreground">
                    {t.note}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-center text-xs leading-snug text-pretty text-muted-foreground">
          {/* Two lines: the price sentence, then the contract + written-confirmation ones */}
          <span className="block">{cut ? footnote.slice(0, cut) : footnote}</span>
          {cut > 0 && <span className="block">{footnote.slice(cut + 1)}</span>}
        </p>
      </div>
    </>
  );
}
