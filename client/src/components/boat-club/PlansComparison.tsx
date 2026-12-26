import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { CalendarDays, Sun, Users, type LucideIcon } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { Pastilla } from "@/components/titulin/Pastilla";
import { MiniCalendar, MiniClipboard } from "@/components/TitulinIllustrations";
import {
  BOAT_CLUB_DUO_INDEX,
  BOAT_CLUB_FEATURE_KINDS,
  BOAT_CLUB_MONTHLY_EUR,
  BOAT_CLUB_OFFSEASON_MONTHLY_EUR,
  BOAT_CLUB_OFFSEASON_MONTHS,
  BOAT_CLUB_SEASON_MONTHS,
  BOAT_CLUB_SIGNUP_EUR,
  boatClubSeasonTotals,
  type BoatClubFeatureKind,
} from "@shared/boatClubPricing";

interface Plan {
  name: string;
  price: string;
  per: string;
  summary: string;
  features: string[];
  /** A limit that decides the purchase (weekend places, months left out). */
  note?: string;
}

interface OffSeasonCopy extends Plan {
  /** "{total}" = season total */
  totalLine: string;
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
  /** "{amount}" = the Duo fee split between its two members */
  perPartner: string;
  /** "{amount}" = one-off joining fee */
  signupLine: string;
  allPlans: string;
  planCta: string;
}

type Mode = "monthly" | "upfront";

interface Tab extends Plan {
  /** One kind per `features` line; picks its icon (see BOAT_CLUB_FEATURE_KINDS). */
  kinds: ReadonlyArray<BoatClubFeatureKind>;
  /** Season total first: monthly fees of rivals that charge 12 months look cheaper than they are. */
  season: { total: string; detail: string };
  /** Duo only: what each member pays per month. */
  perPartner?: string;
  /** null = the plan has no one-off payment (Primavera y Otoño). */
  upfront: { price: string; line: string; saving: string } | null;
}

/** "7 cuotas de abril a octubre: {total} la temporada" -> the total and the payments, on two lines. */
function splitSeason(line: string, amount: string) {
  const [detail, rest] = line.split("{total}");
  return { total: amount + rest, detail: detail.replace(/[\s:.]+$/, "") };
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
  /** Opens the waitlist with this plan chosen (index in [...plans, offSeason]). */
  onCta: (plan: number) => void;
  /** "Free and without commitment", said once for the four buttons. */
  ctaNote: string;
  footnote: string;
  /** Section title block (h2 + intro). From lg it shares one row with the billing toggle: title centred, toggle at the end. */
  heading: ReactNode;
}

const CARD =
  "flex min-h-[4.25rem] min-w-0 flex-1 flex-col justify-center rounded-[calc(14.67px*var(--rs,1))] px-3.5 py-2.5 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
const CARD_ON =
  "bg-gradient-to-b from-white/[0.04] to-white/[0.12] ring-2 ring-inset ring-primary-foreground dark:ring-foreground";
const CARD_OFF = "ring-1 ring-inset ring-white/25 hover:ring-white/50";
const FEATURE_ICONS: Record<BoatClubFeatureKind, LucideIcon> = {
  weekday: CalendarDays,
  weekend: Sun,
  partner: Users,
};
const MUTED = "text-primary-foreground/75 dark:text-foreground/75";

/** React 18 has no typed `inert` prop: pass it as a plain attribute (as Navigation does). */
const inertAttr = (on: boolean): Record<string, string> => (on ? { inert: "" } : {});

function Features({ tab }: { tab: Tab }) {
  return (
    <ul className="flex flex-col gap-3 text-sm">
      {tab.features.map((f, i) => {
        const Icon = FEATURE_ICONS[tab.kinds[i]];
        return (
          <li key={f} className="flex items-start gap-2.5">
            <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="leading-snug text-pretty">{f}</span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The four plans. From lg, one light card per plan side by side, all in view. Below, one navy panel: a 2x2 tab grid
 * with every name and price (so they compare at a glance), and a swipeable track with the chosen plan: price, button,
 * then what it includes. All tabpanels stay in the DOM, so every plan's copy is still there for crawlers.
 */
export function PlansComparison({
  plans,
  offSeason,
  copy,
  lang,
  label,
  onCta,
  ctaNote,
  footnote,
  heading,
}: PlansComparisonProps) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("monthly");
  const [trackHeight, setTrackHeight] = useState<number>();
  const cut = footnote.indexOf(". ") + 1; // 0 when there is no second sentence
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  /** True while a tab click is animating the track, so the scroll handler doesn't fight it. */
  const driving = useRef<number | null>(null);
  const activeRef = useRef(0);

  const signupLine = copy.signupLine.replace("{amount}", eur(lang, BOAT_CLUB_SIGNUP_EUR));
  const tabs: Tab[] = [
    ...plans.map((plan, i) => {
      const { monthlyTotal, upfrontTotal } = boatClubSeasonTotals(BOAT_CLUB_MONTHLY_EUR[i]);
      return {
        ...plan,
        kinds: BOAT_CLUB_FEATURE_KINDS[i],
        season: splitSeason(
          copy.monthlyLine.replace("{months}", String(BOAT_CLUB_SEASON_MONTHS)),
          eur(lang, monthlyTotal)
        ),
        perPartner:
          i === BOAT_CLUB_DUO_INDEX
            ? copy.perPartner.replace("{amount}", eur(lang, BOAT_CLUB_MONTHLY_EUR[i] / 2))
            : undefined,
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
      season: splitSeason(
        offSeason.totalLine,
        eur(lang, BOAT_CLUB_OFFSEASON_MONTHLY_EUR * BOAT_CLUB_OFFSEASON_MONTHS)
      ),
      upfront: null,
    },
  ];
  activeRef.current = active;

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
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
    if (best !== active) setActive(best);
  };

  // The track is as tall as the plan on show (no gap under the short ones), and a width change, which moves every
  // panel, keeps the active one aligned instead of stranding the track between two.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const panel = panelRefs.current[active];
    if (!track || !panel) return;
    const fit = () => setTrackHeight(panel.offsetHeight || undefined);
    fit();
    if (typeof ResizeObserver === "undefined") return;
    let lastWidth = track.clientWidth;
    const ro = new ResizeObserver(() => {
      fit();
      if (track.clientWidth === lastWidth) return;
      lastWidth = track.clientWidth;
      const left = panelRefs.current[activeRef.current]?.offsetLeft;
      if (left !== undefined) track.scrollTo({ left, behavior: "auto" });
    });
    ro.observe(panel);
    return () => ro.disconnect();
  }, [active]);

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
      <div className="lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4 lg:rounded-full lg:bg-background lg:px-3 lg:py-2.5 lg:shadow-hundida dark:lg:ring-1 dark:lg:ring-inset dark:lg:ring-white/15">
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
              className={`relative min-h-9 rounded-full px-2.5 text-[13px] leading-tight text-balance font-medium transition-colors duration-300 pointer-coarse:min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta ${
                mode === m ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m === "monthly" ? copy.payMonthly : copy.payUpfront}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-2xl [--pr:calc(22px*var(--rs,1))] rounded-[var(--pr)] bg-primary p-3 text-primary-foreground shadow-[0_2px_6px_rgba(0,0,0,0.12)] dark:bg-[hsl(215_45%_16%)] dark:text-foreground sm:p-4 lg:hidden">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="grid grid-cols-2 gap-1 rounded-[calc(14.67px*var(--rs,1))] bg-white/10 p-1 sm:grid-cols-4"
        >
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
                className={`flex min-h-[3.25rem] min-w-0 flex-col justify-center rounded-[calc(14.67px*var(--rs,1)_-_4px)] px-3 py-1.5 text-start text-sm font-medium leading-tight transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current ${
                  on
                    ? "bg-background text-foreground shadow-hundida dark:bg-white/20"
                    : `${MUTED} hover:text-primary-foreground dark:hover:text-foreground`
                }`}
              >
                <span className="text-balance">{t.name}</span>
                <span className="mt-0.5 text-xs font-normal tabular-nums">
                  {t.price} {t.per}
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={trackRef}
          onScroll={onTrackScroll}
          style={{ height: trackHeight }}
          className="relative mt-5 flex snap-x snap-mandatory items-start gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide transition-[height] duration-300 ease-out motion-reduce:transition-none"
        >
          {tabs.map((t, i) => {
            const up = mode === "upfront" && t.upfront !== null;
            return (
              <div
                key={t.name}
                ref={el => {
                  panelRefs.current[i] = el;
                }}
                role="tabpanel"
                id={`${baseId}-panel-${i}`}
                aria-labelledby={`${baseId}-tab-${i}`}
                {...inertAttr(i !== active)}
                className="w-full shrink-0 snap-start px-2 pb-3"
              >
                <h3 className="font-heading text-2xl font-semibold text-balance">{t.name}</h3>
                <p className={`mt-1 text-sm text-pretty ${MUTED}`}>{t.summary}</p>
                <div role="group" aria-label={copy.payLabel} className="mt-4 flex gap-2">
                  <button
                    type="button"
                    aria-pressed={!up}
                    disabled={!t.upfront}
                    onClick={() => setMode("monthly")}
                    className={`${CARD} ${!up ? CARD_ON : CARD_OFF} disabled:cursor-default`}
                  >
                    <span className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-heading text-xl font-semibold tabular-nums">
                        {t.price}
                      </span>
                      <span className={`text-sm ${MUTED}`}>{t.per}</span>
                    </span>
                    <span className={`text-xs ${MUTED}`}>{copy.payMonthly}</span>
                  </button>
                  {t.upfront && (
                    <button
                      type="button"
                      aria-pressed={up}
                      onClick={() => setMode("upfront")}
                      className={`${CARD} ${up ? CARD_ON : CARD_OFF}`}
                    >
                      <span className="font-heading text-xl font-semibold tabular-nums">
                        {t.upfront.price}
                      </span>
                      <span className={`flex flex-wrap gap-x-1.5 text-xs ${MUTED}`}>
                        {copy.payUpfront}
                        <span className="font-medium text-emerald-300">{t.upfront.saving}</span>
                      </span>
                    </button>
                  )}
                </div>
                <div className="mt-3 text-sm leading-snug text-pretty">
                  {!up && t.perPartner && <p className="font-medium">{t.perPartner}</p>}
                  {!up && <p className="text-lg font-semibold tabular-nums">{t.season.total}</p>}
                  <p className={MUTED}>{up && t.upfront ? t.upfront.line : t.season.detail}</p>
                  <p className={MUTED}>{signupLine}</p>
                </div>
                <PillButton
                  tone="light"
                  onClick={() => onCta(i)}
                  aria-label={`${copy.planCta}: ${t.name}`}
                  className="mt-4 max-sm:max-w-none sm:w-full"
                >
                  {copy.planCta}
                </PillButton>
                <div className="mt-5 border-t border-white/15 pt-5">
                  <Features tab={t} />
                  {t.note && <p className="mt-4 text-sm font-medium text-pretty">{t.note}</p>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex flex-col gap-2 border-t border-white/15 px-2 pb-2 pt-4 text-pretty">
          <p className="text-sm">{copy.allPlans}</p>
          <p className="text-sm">{ctaNote}</p>
          <p className={`text-xs leading-snug ${MUTED}`}>{footnote}</p>
        </div>
      </div>

      <div className="mt-6 hidden lg:block">
        <ul
          role="list"
          aria-label={label}
          className="grid list-none grid-cols-4 grid-rows-[auto_auto_1fr_auto] gap-x-3"
        >
          {tabs.map((t, i) => {
            const up = mode === "upfront" && t.upfront !== null;
            return (
              <li
                key={t.name}
                className="row-span-4 grid min-w-0 grid-rows-subgrid rounded-[calc(13.33px*var(--rs,1))] bg-background p-5 shadow-hundida dark:bg-card dark:ring-1 dark:ring-inset dark:ring-white/15"
              >
                <div>
                  <h3 className="text-base font-medium text-foreground">{t.name}</h3>
                  <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{t.summary}</p>
                </div>
                <div className="flex flex-col pt-5">
                  <p className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-heading text-[length:calc(36px_-_var(--fs-cut))] font-semibold leading-none tabular-nums tracking-[-0.01em] text-foreground">
                      <AnimatedPrice
                        text={up && t.upfront ? t.upfront.price : t.price}
                        lang={lang}
                      />
                    </span>
                    {!up && <span className="text-sm text-muted-foreground">{t.per}</span>}
                  </p>
                  <div className="mt-2 flex flex-col gap-0.5 text-[13px] leading-snug text-pretty text-muted-foreground">
                    {up && t.upfront && (
                      <p className="font-medium text-emerald-700 dark:text-emerald-300">
                        {t.upfront.saving}
                      </p>
                    )}
                    {!up && t.perPartner && (
                      <p className="font-medium text-foreground">{t.perPartner}</p>
                    )}
                    {!up && (
                      <p className="text-lg font-semibold tabular-nums text-foreground">
                        {t.season.total}
                      </p>
                    )}
                    <p>{up && t.upfront ? t.upfront.line : t.season.detail}</p>
                    <p>{signupLine}</p>
                  </div>
                  <div className="mt-auto pt-4">
                    <PillButton
                      onClick={() => onCta(i)}
                      aria-label={`${copy.planCta}: ${t.name}`}
                      className="sm:w-full"
                    >
                      {copy.planCta}
                    </PillButton>
                  </div>
                </div>
                <div className="pt-6 text-foreground">
                  <Features tab={t} />
                </div>
                <div className="text-foreground">
                  {t.note && (
                    <p className="mt-5 border-t border-border pt-4 text-[13px] font-medium leading-snug text-pretty">
                      {t.note}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto mt-6 max-w-3xl text-center text-pretty">
          <p className="text-sm text-foreground">{copy.allPlans}</p>
          <p className="mt-1 text-sm text-foreground">{ctaNote}</p>
          <p className="mt-3 text-xs leading-snug text-muted-foreground">
            {/* Two lines: the price sentence, then the contract + written-confirmation ones */}
            <span className="block">{cut ? footnote.slice(0, cut) : footnote}</span>
            {cut > 0 && <span className="block">{footnote.slice(cut + 1)}</span>}
          </p>
        </div>
      </div>
    </>
  );
}
