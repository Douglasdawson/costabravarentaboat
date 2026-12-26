import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CirclePlus,
  Flag,
  Gift,
  Ship,
  UserCheck,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Link } from "wouter";
import { PILL_ARROW } from "@/components/page";
import { getLocalizedPath, type SchoolHubLang } from "@shared/i18n-routes";
import { SCHOOL_PRICES } from "@shared/escolaNauticaHub";
import {
  SCHOOL_DISCOUNT_CAP,
  SCHOOL_GROUP_MAX,
  SCHOOL_WAITLIST_DISCOUNT,
  type SchoolPerkIcon,
  type SchoolPlansCopy,
} from "@shared/escolaNauticaPlans";
import { AnimatedPrice } from "./AnimatedPrice";
import { eur } from "./eur";
import { GrupoModal } from "./GrupoModal";
import { Pastilla } from "./Pastilla";
import { ToteModal } from "./ToteModal";

interface Tier {
  name: string;
  summary: string;
  /** Per person, which is what gets compared; the total goes under it. */
  each: number;
  from?: string;
  unit: string;
  total: string;
  saving?: string;
  early: string;
  lines: Array<{ Icon: LucideIcon; text: string; modal?: boolean }>;
  best?: boolean;
  /** The navy card. */
  featured?: boolean;
}

const MODES = ["weekday", "weekend"] as const;
const CARD = "rounded-[calc(13.33px*var(--rs,1))]";
// 44px touch targets come from the padding and are paid back with the negative margin, so the rows keep their height.
const LINK =
  "inline-flex items-center rounded-sm pointer-coarse:-my-3 pointer-coarse:py-3 font-medium text-pretty underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

const PERK_ICONS: Record<SchoolPerkIcon, LucideIcon> = {
  date: CalendarClock,
  organizer: UserCheck,
  priority: Flag,
  rental: Ship,
  meal: Utensils,
  gift: Gift,
};

const pct = (x: number) => `${Math.round(x * 100)}\u00a0%`;

/**
 * The course plans of Escola Nàutica Blanes, same design as the school's own home: one days switch, three plans by
 * group size with the price per person, and what else comes with the course. Expected prices (`SCHOOL_PRICES`) and
 * the school's words (`escolaNauticaPlans.ts`); nothing is sold, so every button goes to the waiting list.
 */
export function PlansTiers({
  copy,
  lang,
  headingId,
  cta,
  waitlistUrl,
  schoolLink,
}: {
  copy: SchoolPlansCopy;
  lang: SchoolHubLang;
  headingId: string;
  cta: string;
  waitlistUrl: string;
  schoolLink: { href: string; label: string };
}) {
  const label = copy.title;
  const [mod, setMod] = useState(0);
  // Phones only: the plan on show (from 740px the three are visible).
  const [tier, setTier] = useState(0);
  const pista = useRef<HTMLUListElement>(null);
  // Phones: the row is as tall as the card on show, not as the tallest one.
  useEffect(() => {
    const ul = pista.current;
    const li = ul?.children[tier] as HTMLElement | undefined;
    if (!ul || !li) return;
    const medir = () => ul.style.setProperty("--alto", `${li.offsetHeight}px`);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(li);
    return () => ro.disconnect();
  }, [tier]);
  // Tab pressed while the row travels to it: the scroll must not send it back on the way.
  const destino = useRef<number | null>(null);
  const ir = (n: number) => {
    const el = pista.current;
    setTier(n);
    if (el && el.scrollWidth > el.clientWidth) {
      if (n !== Math.round(el.scrollLeft / (el.clientWidth + 12))) destino.current = n;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: n * (el.clientWidth + 12), behavior: reduce ? "auto" : "smooth" });
    }
  };
  const [toteOpen, setToteOpen] = useState(false);
  const [grupoOpen, setGrupoOpen] = useState(false);

  const max = String(SCHOOL_GROUP_MAX);
  const [solo, pair, group] = SCHOOL_PRICES.map(p => p[MODES[mod]]);
  const common = [
    { Icon: BookOpen, text: copy.common.theory },
    { Icon: Ship, text: copy.common.practice },
    { Icon: BadgeCheck, text: copy.common.licence },
  ];
  const tiers: Tier[] = [
    {
      ...copy.solo,
      each: solo,
      unit: copy.perPerson,
      total: copy.total.solo.replace("{amount}", eur(lang, solo)),
      early: copy.early.one,
      lines: common,
    },
    {
      name: copy.duo.name,
      summary: copy.duo.summary,
      each: pair / 2,
      unit: copy.perPerson,
      total: copy.total.pair.replace("{amount}", eur(lang, pair)),
      saving: copy.saving.replace("{amount}", eur(lang, 2 * solo - pair)),
      early: copy.early.many,
      lines: [...common, { Icon: Users, text: copy.duo.people }],
      featured: true,
    },
    {
      name: copy.group.name,
      summary: copy.group.summary,
      each: group / SCHOOL_GROUP_MAX,
      from: copy.from,
      unit: copy.groupLine.replace("{each}", "").replace("{max}", max).trim(),
      total: copy.total.group.replace("{amount}", eur(lang, group)).replace("{max}", max),
      early: copy.early.many,
      lines: [
        ...common,
        { Icon: Ship, text: copy.group.boat },
        { Icon: CirclePlus, text: copy.groupExtras.more, modal: true },
      ],
      best: true,
    },
  ];

  const b = copy.block;
  const [antesClub, despuesClub] = b.pending.text.split("{club}");

  return (
    <>
      <div className="mx-auto max-w-[44rem] text-center">
        <h2
          id={headingId}
          className="font-heading text-h2 font-semibold leading-[1.08] tracking-tight text-balance text-foreground"
        >
          {copy.title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {copy.lead}{" "}
          <Link
            href={schoolLink.href}
            className="font-medium text-foreground underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
            data-testid="link-plans-school"
          >
            {schoolLink.label}
          </Link>
          .
        </p>
      </div>

      <div className="mt-6 flex justify-center">
        <div
          role="group"
          aria-label={copy.daysLabel}
          className="relative grid w-fit grid-cols-2 gap-[2px] rounded-full bg-foreground/5 p-[4px]"
        >
          <Pastilla
            indice={mod}
            total={MODES.length}
            margen={4}
            hueco={2}
            className="rounded-full"
          />
          {MODES.map((m, j) => (
            <button
              key={m}
              type="button"
              aria-pressed={mod === j}
              onClick={() => setMod(j)}
              className={`relative min-h-9 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-300 pointer-coarse:min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta ${
                mod === j
                  ? "text-foreground"
                  : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
              }`}
            >
              {copy.days[j]}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tablist"
        aria-label={label}
        className="relative mt-6 grid grid-cols-3 gap-[4px] rounded-2xl bg-foreground/5 p-[4px] min-[740px]:hidden"
        onKeyDown={e => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          const n = (tier + (e.key === "ArrowRight" ? 1 : tiers.length - 1)) % tiers.length;
          ir(n);
          document.getElementById(`plan-tab-${n}`)?.focus();
        }}
      >
        <Pastilla indice={tier} total={tiers.length} margen={4} hueco={4} className="rounded-xl" />
        {tiers.map((p, i) => (
          <button
            key={p.name}
            id={`plan-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={tier === i}
            aria-controls={`plan-panel-${i}`}
            tabIndex={tier === i ? 0 : -1}
            onClick={() => ir(i)}
            className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta ${
              tier === i ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            <span className="text-xs font-medium leading-tight">{p.name}</span>
            <span className="font-heading text-base font-semibold leading-none tabular-nums tracking-[-0.01em]">
              {p.from && (
                <span className="mr-1 font-sans text-[11px] font-medium tracking-normal">
                  {p.from}
                </span>
              )}
              <AnimatedPrice value={p.each} text={eur(lang, Math.round(p.each))} lang={lang} />
            </span>
          </button>
        ))}
      </div>

      <ul
        ref={pista}
        role="list"
        aria-label={label}
        onScroll={e => {
          const el = e.currentTarget;
          if (el.scrollWidth <= el.clientWidth) return;
          if (el.scrollTop) el.scrollTop = 0;
          const n = Math.round(el.scrollLeft / (el.clientWidth + 12));
          if (destino.current !== null) {
            if (n === destino.current) destino.current = null;
            return;
          }
          if (n !== tier) setTier(n);
        }}
        onTouchStart={() => {
          destino.current = null;
        }}
        className="scrollbar-hide relative mt-3 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain max-[739px]:h-[var(--alto)] max-[739px]:items-start max-[739px]:overflow-y-hidden max-[739px]:transition-[height] max-[739px]:duration-300 max-[739px]:ease-out-quint motion-reduce:transition-none min-[740px]:mt-6 min-[740px]:grid min-[740px]:grid-cols-3 min-[740px]:gap-y-0 min-[740px]:overflow-visible"
      >
        {tiers.map((p, i) => {
          const muted = p.featured ? "text-cta-foreground/80" : "text-muted-foreground";
          const early = Math.round(p.each * (1 - SCHOOL_WAITLIST_DISCOUNT) * 100) / 100;
          return (
            <li
              key={p.name}
              id={`plan-panel-${i}`}
              className={`relative flex w-full shrink-0 snap-start flex-col p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] min-[740px]:row-span-7 min-[740px]:grid min-[740px]:w-auto min-[740px]:grid-rows-subgrid min-[740px]:max-lg:p-4 min-[740px]:max-md:p-3 lg:p-6 ${CARD} ${
                p.featured ? "bg-cta text-cta-foreground" : "bg-background dark:bg-card"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold tracking-[-0.01em]">{p.name}</h3>
                {p.best && (
                  <span className="rounded-full bg-foreground px-2.5 py-1 text-xs font-medium text-background min-[740px]:max-lg:absolute min-[740px]:max-lg:inset-x-0 min-[740px]:max-lg:-top-3 min-[740px]:max-lg:mx-auto min-[740px]:max-lg:w-fit">
                    {copy.best}
                  </span>
                )}
              </div>
              <p className={`mt-1 text-sm text-pretty ${muted}`}>{p.summary}</p>

              <p className="mt-5 flex flex-wrap items-baseline gap-x-1.5">
                {p.from && <span className={`text-sm ${muted}`}>{p.from}</span>}
                <span className="font-heading text-[length:calc(44px_-_var(--fs-cut))] font-semibold leading-none tabular-nums tracking-[-0.02em]">
                  <AnimatedPrice value={p.each} text={eur(lang, Math.round(p.each))} lang={lang} />
                </span>
                <span className={`text-sm ${muted}`}>{p.unit}</span>
              </p>
              <p className="mt-2 flex flex-wrap content-start items-baseline gap-x-2 text-sm">
                <span className="font-medium">{p.total}</span>
                {p.saving && <span className={muted}>{p.saving}</span>}
              </p>

              <p className="mt-4 flex min-h-[52px] w-fit items-center gap-[10px] rounded-full bg-background p-[4px] pr-[16px] text-foreground shadow-hundida min-[740px]:max-lg:gap-[8px] min-[740px]:max-lg:pr-[10px]">
                <span className="flex h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-cta px-[4px] font-heading text-[14px] font-semibold leading-none tabular-nums text-cta-foreground">
                  −{pct(SCHOOL_WAITLIST_DISCOUNT)}
                </span>
                <span className="leading-tight">
                  <span className="block font-heading text-[17px] font-semibold tabular-nums tracking-[-0.01em]">
                    <AnimatedPrice value={early} text={eur(lang, early)} lang={lang} />
                  </span>
                  <span className="block text-[12.5px] text-pretty text-muted-foreground min-[740px]:max-lg:text-[12px]">
                    {p.early}
                  </span>
                </span>
              </p>

              <ul
                role="list"
                className={`mt-5 flex flex-col gap-3 border-t pt-5 text-sm ${p.featured ? "border-cta-foreground/20" : "border-border"}`}
              >
                {p.lines.map(({ Icon, text, modal }) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <Icon className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
                    {modal ? (
                      <button
                        type="button"
                        onClick={() => setGrupoOpen(true)}
                        className={`${LINK} text-left`}
                      >
                        {text}
                      </button>
                    ) : (
                      <span className="text-pretty">{text}</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href={waitlistUrl}
                  data-testid={`cta-plan-${i}`}
                  aria-label={`${cta}: ${p.name}`}
                  className={`group flex h-[52px] w-full items-center justify-between gap-2 rounded-full pl-[22px] pr-[18px] text-left text-[15px] font-medium leading-tight transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none min-[740px]:max-lg:pl-[16px] min-[740px]:max-lg:pr-[12px] min-[740px]:max-lg:text-[14px] ${
                    p.featured
                      ? "bg-background text-foreground shadow-hundida"
                      : "bg-cta text-cta-foreground"
                  }`}
                >
                  {cta}
                  <ArrowRight
                    aria-hidden="true"
                    className={`h-[18px] w-[18px] shrink-0 ${PILL_ARROW}`}
                  />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      <div id="incluido-planes" className="mt-10 scroll-mt-28">
        <h3 className="font-heading text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
          {b.title}
        </h3>
        <div className="mt-4 grid gap-3 min-[740px]:grid-cols-5 lg:grid-cols-3">
          <div
            className={`relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden bg-cta p-5 text-cta-foreground sm:p-6 min-[740px]:col-span-3 min-[740px]:min-h-[23rem] lg:col-span-2 ${CARD}`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 -z-10 h-[62%] min-[740px]:left-auto min-[740px]:h-full min-[740px]:w-[58%] lg:w-[64%]"
            >
              <img
                src="/images/boats/mingolla/alquiler-barco-mingolla-brava-19-rent-a-boat-costa-brava-blanes-puerto-blanes.webp"
                alt=""
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_68%] min-[740px]:object-[50%_48%]"
              />
              <div className="absolute -inset-px bg-gradient-to-t from-cta via-cta/75 via-30% to-transparent to-65% min-[740px]:bg-gradient-to-r min-[740px]:via-cta/50 min-[740px]:to-70%" />
            </div>
            <p className="font-heading font-semibold min-[740px]:max-w-[16rem]">
              <span className="block text-[4.5rem] leading-[0.9] tabular-nums tracking-[-0.04em] lg:text-[6rem]">
                {b.rental.pct}
              </span>
              <span className="mt-3 block text-xl leading-tight tracking-[-0.02em] lg:text-2xl">
                {b.rental.first}
              </span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-pretty text-cta-foreground/85 min-[740px]:max-w-[15rem]">
              {b.rental.where} {b.rental.then}
            </p>
            <Link
              href={getLocalizedPath("categoryLicensed", lang)}
              className="mt-5 inline-flex h-[44px] w-fit items-center gap-2 rounded-full bg-background px-[18px] text-sm font-medium text-foreground shadow-hundida transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              {b.rental.link}
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setToteOpen(true)}
            className={`group flex items-stretch overflow-hidden bg-background text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta dark:bg-card min-[740px]:col-span-2 min-[740px]:flex-col lg:col-span-1 ${CARD}`}
          >
            <span className="relative block w-[42%] shrink-0 overflow-hidden max-[739px]:min-h-[10rem] min-[740px]:w-full min-[740px]:flex-1">
              <picture>
                <source type="image/avif" srcSet="/images/tote-bag-costa-brava-editorial.avif" />
                <img
                  src="/images/tote-bag-costa-brava-editorial.webp"
                  alt={copy.tote.views[0].alt}
                  width={1200}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[42%_30%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
              </picture>
            </span>
            <span className="flex min-w-0 flex-1 flex-col justify-center p-5 min-[740px]:flex-none sm:p-6">
              <span className="font-heading text-lg font-semibold leading-tight tracking-[-0.01em]">
                {b.tote.title}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">{b.tote.text}</span>
              <span className="mt-3 text-sm font-medium underline underline-offset-4 group-hover:decoration-2">
                {b.tote.link}
              </span>
            </span>
          </button>
        </div>

        <dl
          className={`mt-3 divide-y divide-border bg-background px-5 text-sm shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:bg-card sm:px-6 ${CARD}`}
        >
          <div className="py-4 md:grid md:grid-cols-[11rem_1fr] md:gap-6 md:py-5">
            <dt className="font-semibold">{b.apart.title}</dt>
            <dd className="mt-1 leading-relaxed text-pretty md:mt-0">{b.apart.text}</dd>
          </div>
          <div className="py-4 text-muted-foreground md:grid md:grid-cols-[11rem_1fr] md:gap-6 md:py-5">
            <dt className="font-semibold">{b.pending.title}</dt>
            <dd className="mt-1 leading-relaxed text-pretty md:mt-0">
              {antesClub}
              <Link
                href={getLocalizedPath("boatClub", lang)}
                className="font-medium underline underline-offset-4 hover:decoration-2"
              >
                {b.pending.club}
              </Link>
              {despuesClub}
            </dd>
          </div>
          <div className="py-4 text-muted-foreground md:grid md:grid-cols-[11rem_1fr] md:gap-6 md:py-5">
            <dt className="font-semibold">{b.later.title}</dt>
            <dd className="mt-1 leading-relaxed text-pretty md:mt-0">{b.later.text}</dd>
          </div>
        </dl>
      </div>

      <p
        className={`mt-8 bg-background p-5 leading-relaxed text-pretty text-muted-foreground shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:bg-card sm:px-6 ${CARD}`}
      >
        <strong className="font-semibold text-foreground">{copy.friend.question}</strong>{" "}
        {copy.friend.answer
          .replace("{amigo}", pct(SCHOOL_WAITLIST_DISCOUNT))
          .replace("{tope}", pct(SCHOOL_DISCOUNT_CAP))}
      </p>

      <p className="mx-auto mt-6 max-w-[34rem] text-center text-xs leading-snug text-balance text-muted-foreground">
        <span className="block">{copy.footnote}</span>
        <span className="block">{copy.accountNote}</span>
      </p>

      <GrupoModal
        open={grupoOpen}
        onClose={() => setGrupoOpen(false)}
        copy={copy.groupExtras}
        icons={PERK_ICONS}
      />
      <ToteModal open={toteOpen} onClose={() => setToteOpen(false)} copy={copy.tote} />
    </>
  );
}
