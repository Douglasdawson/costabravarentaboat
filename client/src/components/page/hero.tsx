import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FactStrip } from "./blocks";
import { NAVY, ON_NAVY_SOFT, SHEET, Sheet, TONE_BG, type Tone } from "./primitives";

/**
 * One hero for every page. Four variants:
 * - photo: full-bleed image sheet with white text (activity pages, town landings, category pages)
 * - navy: text-only hero on a navy sheet (pricing, content pages, legal pages)
 * - plain: same as navy but on the light page background
 * - framed: tinted card under the navbar, copy and actions on the tint and the photo inside the card (the hero of the
 *   school's web). Portrait: copy on top, actions at the foot. Landscape desktop: copy left, photo right.
 *
 * Divergences kept as explicit props so no page changes when it moves here:
 * - photo `layout`: "center" (h1 centred, 100svh on mobile), "bottom" (h1 anchored bottom-left) or "top" (the home hero:
 *   copy centred at the top, full-height photo, light home scrim, buttons in one centred row)
 * - photo `mediaMode`: "layer" (wrapped in an absolute -z-10 layer with a mount zoom, for <img>/<picture>)
 *   vs "bare" (the media paints itself, e.g. <HeroImage>, no mount animation)
 * - photo `minHeight`: desktop min height (80svh activity pages, 72svh town landings, 36rem categories)
 * - scrim: `center` keeps the strong scrim (70/45/65) because its copy sits in the middle of the photo; the home's
 *   light scrim (50/5/55) only works there because the copy is split top/bottom. Measured (95th percentile luminance
 *   under the text, 8 photo heroes, 390 and 1440): the light scrim drops the h1 to 1.7-2.5:1. `bottom` has its copy at the
 *   foot and measured 4.7:1 or more with 65/15/40, so it gets the lighter one.
 * - navy/plain `size`: "display" (text-display h1, pt-32/sm:pt-40, max-w-3xl) vs "h1" (text-h1 tracking-tight,
 *   pt-28/sm:pt-36, max-w-4xl, optional left alignment)
 */

const TEXT_SHADOW_H1 = "[text-shadow:0_1px_2px_rgba(0,0,0,0.35),0_4px_24px_rgba(0,0,0,0.4)]";

/**
 * Photo-hero headline: same size as `text-display` up to ~540px (32px, so no title gets a new line break
 * on phones), growing to 68px on desktop. `break-words` keeps a long German or Russian word inside the box.
 * Measured on every photo hero in es/de/ru/nl/fr: no mid-word breaks at 390 or 1440.
 */
const HERO_H1 =
  "font-heading text-[length:calc(clamp(2rem,5.2vw_+_0.5rem,4.25rem)_-_var(--fs-cut))] font-semibold leading-[1.05] tracking-[-0.025em] text-balance break-words";

/** Same scale and shadow as the home hero (components/Hero.tsx), for layout="top". */
const HERO_H1_TOP =
  "mb-5 font-heading font-semibold leading-[1.05] tracking-[-0.025em] text-balance break-words text-[length:calc(clamp(2.25rem,5.2vw_+_0.5rem,4.25rem)_-_var(--fs-cut))] md:text-[length:calc(clamp(1.75rem,3.9vw,3rem)_-_var(--fs-cut))] [text-shadow:0_2px_28px_rgba(0,0,0,0.38)]";

export type PageHeroProps = {
  variant?: "photo" | "navy" | "plain" | "framed";
  title: ReactNode;
  titleId?: string;
  /** Extra classes for the photo-hero h1 (e.g. a phone font size so a nowrap phrase fits). */
  titleClassName?: string;
  /** Extra classes for the photo-hero scrim (e.g. `max-sm:hidden` when the page paints its own veil). */
  scrimClassName?: string;
  subtitle?: ReactNode;
  /** Extra classes for the navy/plain subtitle (e.g. `lg:max-w-none lg:whitespace-nowrap` to keep it on one line). */
  subtitleClassName?: string;
  /** navy/plain: <picture>/<img> painted behind the text, under a dark scrim. */
  backdrop?: ReactNode;
  actions?: ReactNode;
  facts?: Array<string | undefined>;
  /** Colour of the band that follows: the sheet's rounded corners reveal it. */
  next?: Tone;
  /** Rendered after the subtitle (navy/plain) or before the h1 (photo). */
  extra?: ReactNode;
  /** Rendered after the subtitle (navy/plain) or after the fact strip (photo). */
  children?: ReactNode;

  /* photo */
  /** <img>, <picture> or <HeroImage>. No media on a photo hero falls back to a navy sheet. */
  media?: ReactNode;
  mediaMode?: "layer" | "bare";
  mediaClassName?: string;
  layout?: "center" | "bottom" | "top";
  minHeight?: string;
  factsVariant?: "photo" | "rule";

  /* navy / plain */
  size?: "display" | "h1";
  align?: "center" | "left";
  as?: "section" | "header";
};

function PhotoView({
  title,
  titleId,
  titleClassName,
  scrimClassName,
  subtitle,
  actions,
  facts,
  next = "background",
  extra,
  media,
  mediaMode = "layer",
  mediaClassName,
  layout = "center",
  minHeight,
  factsVariant = "photo",
  children,
}: PageHeroProps) {
  const layer = mediaMode === "layer";
  const bottom = layout === "bottom";
  const top = layout === "top";
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const hasMedia = media != null;
  const minH =
    minHeight ?? (bottom ? "sm:min-h-[36rem]" : top ? "sm:min-h-[100svh]" : "sm:min-h-[80svh]");

  return (
    <div className={TONE_BG[next]}>
      <section
        className={cn(
          "relative isolate flex min-h-[100svh] overflow-hidden",
          SHEET,
          bottom
            ? "w-full flex-col justify-end pt-28"
            : top
              ? "w-full flex-col items-center pb-10 pt-28 sm:pb-14 lg:pt-[clamp(9rem,20vh,14rem)]"
              : "items-center pb-16 pt-28",
          !hasMedia && NAVY,
          minH
        )}
      >
        {hasMedia && layer && (
          <div
            className={cn(
              "absolute inset-0 -z-10 will-change-transform transition-transform duration-[1200ms] ease-out motion-reduce:transition-none [&_picture]:block [&_picture]:h-full [&_picture]:w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover",
              mounted ? "scale-100" : "scale-[1.06]",
              mediaClassName
            )}
          >
            {media}
          </div>
        )}
        {hasMedia && !layer && media}
        {hasMedia && (
          <div
            className={cn(
              "absolute inset-0",
              layer && "-z-10",
              scrimClassName,
              bottom
                ? "bg-gradient-to-t from-black/65 via-black/15 via-[80%] to-black/40"
                : top
                  ? "bg-gradient-to-b from-black/50 via-black/5 to-black/55"
                  : "bg-gradient-to-b from-black/70 via-black/45 to-black/65"
            )}
          />
        )}

        <div
          className={cn(
            "mx-auto w-full px-4 sm:px-6",
            bottom
              ? "relative z-10 max-w-6xl pb-8 sm:pb-14 lg:px-8"
              : cn(
                  "text-center text-white",
                  top ? "flex max-w-5xl flex-col items-center px-5 sm:px-8" : "max-w-3xl",
                  layer
                    ? cn(
                        "transition-transform duration-700 ease-out motion-reduce:transition-none",
                        mounted ? "translate-y-0" : "translate-y-4"
                      )
                    : "relative z-10"
                )
          )}
        >
          {extra}
          <h1
            id={titleId}
            className={cn(
              top ? HERO_H1_TOP : cn(HERO_H1, bottom ? "max-w-3xl text-white" : "", TEXT_SHADOW_H1),
              titleClassName
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={
                bottom
                  ? "mt-4 max-w-xl text-pretty text-base text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-lg"
                  : top
                    ? "max-w-3xl text-lg font-normal leading-snug text-white/95 text-balance max-sm:text-[length:calc(clamp(14px,4.2vw,18px)_-_var(--fs-cut))] sm:text-xl [text-shadow:0_1px_16px_rgba(0,0,0,0.4)]"
                    : "mx-auto mt-5 max-w-xl text-lg text-white/90 text-pretty [text-shadow:0_1px_10px_hsl(215_45%_12%/0.45)]"
              }
            >
              {subtitle}
            </p>
          )}
          {actions && (
            <div
              className={
                bottom
                  ? "mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
                  : top
                    ? "mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3"
                    : "mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
              }
            >
              {actions}
            </div>
          )}
          {facts && <FactStrip items={facts} variant={factsVariant} />}
          {children}
        </div>
      </section>
    </div>
  );
}

function TextView({
  variant,
  title,
  titleId,
  subtitle,
  subtitleClassName,
  backdrop,
  facts,
  next = "background",
  children,
  size = "display",
  align = "center",
  as = "section",
}: PageHeroProps) {
  const plain = variant === "plain";
  const display = size === "display";
  const center = display || align === "center";
  return (
    <Sheet
      tone={plain ? "background" : "navy"}
      next={next}
      pad={display ? "none" : "lg"}
      as={as}
      className={cn(
        display
          ? "flex min-h-[100svh] flex-col justify-center pb-14 pt-32 sm:block sm:min-h-0 sm:pb-20 sm:pt-40"
          : "flex min-h-[100svh] flex-col justify-center pb-14 pt-28 sm:block sm:min-h-0 sm:pb-20 sm:pt-36",
        backdrop && "relative isolate overflow-hidden"
      )}
    >
      {backdrop && (
        <div className="absolute inset-0 -z-10 [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
          {backdrop}
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(215_45%_12%/0.6)] via-[hsl(215_45%_12%/0.4)] to-[hsl(215_45%_12%/0.6)]" />
        </div>
      )}
      <div
        className={cn(
          "container mx-auto w-full px-4",
          display ? "max-w-3xl" : "max-w-4xl",
          center ? "text-center" : "text-left"
        )}
      >
        <h1
          id={titleId}
          className={cn(
            "font-heading font-semibold text-balance",
            display ? "text-display" : "text-h1 tracking-tight"
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={cn(
              "text-pretty",
              plain ? "text-muted-foreground" : ON_NAVY_SOFT,
              display
                ? "mx-auto mt-5 max-w-xl text-lg"
                : cn("mt-4 max-w-2xl text-base sm:text-lg", center && "mx-auto"),
              subtitleClassName
            )}
          >
            {subtitle}
          </p>
        )}
        {children}
        {facts && <FactStrip items={facts} variant={plain ? "plain" : "navy"} />}
      </div>
    </Sheet>
  );
}

function FramedView({ title, titleId, titleClassName, subtitle, media, actions }: PageHeroProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const enter = cn(
    "transition-transform duration-700 ease-out-expo motion-reduce:transition-none",
    mounted ? "translate-y-0" : "translate-y-6"
  );
  return (
    <section
      data-framed-hero=""
      className="bg-background px-[16px] pt-[calc(max(16px,env(safe-area-inset-top))+68px)] sm:pt-[88px] lg:pt-[92px] bajo:!pt-[76px]"
    >
      <div className="relative isolate mx-auto flex min-h-[calc(100svh-100px-var(--cookie-h,0px))] w-full max-w-[1392px] flex-col items-center overflow-hidden rounded-[24px] bg-cielo p-[12px] text-primary dark:text-foreground transition-[min-height] duration-500 ease-out-expo motion-reduce:transition-none partido:min-h-[max(560px,min(860px,calc(100svh-116px-var(--cookie-h,0px))))] partido:items-start partido:p-[clamp(32px,4.4vw,64px)] bajo:!min-h-[calc(100svh-88px)] bajo:!p-[20px]">
        <div className="absolute inset-0 -z-10 partido:left-[36%]">
          <div
            className={cn(
              "absolute inset-0 transition-transform [transition-duration:1200ms] ease-out motion-reduce:transition-none [&_img]:absolute [&_img]:inset-x-0 [&_img]:-top-[9%] [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-[50%_75%] partido:origin-left partido:[&_img]:top-0 partido:[&_img]:object-[50%_64%]",
              mounted ? "scale-100" : "scale-[1.06]"
            )}
          >
            {media}
          </div>
          {/* Melts the photo into the tint: at the foot in portrait, on its left side in two columns. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[32svh] bg-gradient-to-t from-cielo from-35% to-transparent partido:inset-y-0 partido:-left-[2px] partido:right-auto partido:h-full partido:w-[62%] partido:bg-gradient-to-r partido:from-[1%] partido:via-cielo/85 partido:via-40%"
          />
        </div>
        <div
          className={cn(
            "velo-heroe relative flex w-full flex-col items-center pt-[clamp(6px,calc(4svh_-_12px),20px)] text-center partido:items-start partido:pt-0 partido:text-left",
            enter
          )}
        >
          <h1
            id={titleId}
            className={cn(
              "mb-[clamp(12px,calc(100svh_-_536px),20px)] font-heading font-semibold leading-[1.05] tracking-[-0.025em] text-balance partido:mb-[24px] bajo:!mb-[8px]",
              titleClassName
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-[26em] text-balance text-[length:calc(clamp(14px,4.2vw,20px)_-_1px)] leading-snug partido:max-w-[20em] partido:text-[length:clamp(18px,1.5vw,22px)] bajo:!text-[15px]">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div
            className={cn(
              "relative mt-auto w-full max-w-[440px] pt-[24px] partido:max-w-[420px] bajo:!max-w-[340px] bajo:!pt-[12px]",
              enter
            )}
          >
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}

/** Two of these over the framed hero's button: a figure in a navy disc and two short lines. */
export function HeroBadge({ figure, lines }: { figure: ReactNode; lines: readonly string[] }) {
  return (
    <li className="flex h-[48px] min-w-0 flex-auto items-center gap-[10px] whitespace-nowrap rounded-full bg-background p-[4px] text-left text-foreground shadow-hundida max-[374px]:gap-[7px]">
      <span className="flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full bg-cta px-[4px] font-heading text-[17px] font-semibold leading-none tabular-nums tracking-[-0.02em] text-cta-foreground dark:text-background">
        {figure}
      </span>
      <span className="min-w-0 text-[12.5px] leading-[15px] max-[374px]:text-[11px] max-[374px]:leading-[13px]">
        <span className="block font-semibold">{lines[0]}</span>{" "}
        <span className="block text-muted-foreground">{lines[1]}</span>
      </span>
    </li>
  );
}

export function PageHero(props: PageHeroProps) {
  if (props.variant === "framed") return <FramedView {...props} />;
  return props.variant === "navy" || props.variant === "plain" ? (
    <TextView {...props} />
  ) : (
    <PhotoView {...props} />
  );
}
