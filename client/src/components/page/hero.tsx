import { useEffect, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBusinessStats } from "@/hooks/useBusinessStats";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { GBP_PROFILE_URL } from "@shared/businessProfile";
import { FRAMED } from "@shared/framedHero";

/**
 * One hero for every page: a tinted card under the navbar.
 * - photo: looks like `framed` with any photo: the photo melts into the tint on its edges and nothing is written over
 *   it. Copy and facts on top, photo, buttons at the foot; in two columns the photo runs down the right side.
 * - panel: the same card without photo, only as tall as its text
 * - framed: the home and the licence page. The photo fills the card and the actions sit at its foot, over the photo.
 */

/** Headline of `photo` and `panel`. `break-words` keeps a long German or Russian word inside the card. */
const HERO_H1 =
  "font-heading text-balance break-words font-semibold tracking-[-0.025em] text-[length:clamp(30px,8.6vw,40px)] sm:text-[48px] leading-[1.05]";

export type PageHeroProps = {
  variant?: "photo" | "panel" | "framed";
  title: ReactNode;
  titleId?: string;
  titleClassName?: string;
  subtitle?: ReactNode;
  /** <img>, <picture> or <HeroImage>. A photo hero without media falls back to `panel`. */
  media?: ReactNode;
  mediaClassName?: string;
  /** framed: extra classes for the veil. */
  scrimClassName?: string;
  /** One button and, at most, a quiet second one. The text colour is the page's: they sit on the tint. */
  actions?: ReactNode;
  /** Short facts under the button, each with a check. */
  facts?: Array<string | undefined>;
  /** photo: only as tall as its copy, for pages whose content must show on the first screen (a boat and its calendar). */
  compact?: boolean;
  /** Rendered last, on the tint. */
  children?: ReactNode;
};

function Facts({ items, className }: { items: Array<string | undefined>; className?: string }) {
  const list = items.filter((i): i is string => Boolean(i));
  if (!list.length) return null;
  return (
    <ul className={cn("mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] leading-snug", className)}>
      {list.map(item => (
        <li key={item} className="flex items-start gap-2 text-left">
          <Check className="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** First sentence, and the rest if there is any. */
function splitLead(text: ReactNode): [ReactNode, string?] {
  const m = typeof text === "string" ? text.match(/^(.{24,}?[.!?])\s+(\S.*)$/s) : null;
  return m ? [m[1], m[2]] : [text];
}

/** The card always fits the screen: on a phone the rest of the subtitle and the facts go right under it. */
const IN_CARD = "max-sm:hidden bajo:!hidden";
const UNDER_CARD = "sm:hidden bajo:!block";

/** The photo itself fades out (a mask, not a veil on top: a veil leaves a hairline along the edge). */
const PHOTO_FADE =
  "[mask-image:linear-gradient(to_bottom,transparent,#000_34%,#000_calc(100%-140px),transparent_calc(100%-24px))] partido:[mask-image:linear-gradient(to_right,transparent_6%,#000_46%)]";

function PhotoView({
  title,
  titleId,
  titleClassName,
  subtitle,
  media,
  mediaClassName,
  actions,
  facts,
  compact = false,
  children,
}: PageHeroProps) {
  const [lead, rest] = splitLead(subtitle);
  const longTitle = typeof title === "string" && title.length > 44;
  return (
    <header data-framed-hero="" className={FRAMED.section}>
      <div
        className={cn(
          "relative isolate mx-auto flex max-w-[1392px] flex-col overflow-hidden rounded-[24px] bg-cielo text-primary dark:text-foreground partido:items-start partido:p-[clamp(32px,4.4vw,64px)] bajo:!p-[clamp(12px,calc(100svh_-_364px),20px)]",
          compact
            ? "partido:min-h-[380px] bajo:!min-h-0"
            : "min-h-[calc(100svh-100px-var(--cookie-h,0px))] partido:min-h-[max(520px,min(720px,calc(100svh-116px-var(--cookie-h,0px))))] bajo:!min-h-[calc(100svh-88px)]"
        )}
      >
        <div className="relative z-10 flex w-full flex-col items-center px-[16px] pt-7 text-center max-sm:[@media(max-height:700px)]:pt-5 sm:px-10 sm:pt-12 partido:w-[46%] partido:items-start partido:!p-0 partido:text-left">
          <h1
            id={titleId}
            className={cn(
              HERO_H1,
              "max-w-[16em]",
              longTitle
                ? "max-sm:text-[26px] partido:!text-[length:clamp(26px,2.7vw,42px)] bajo:!text-[20px]"
                : "partido:!text-[length:clamp(32px,3.5vw,54px)] bajo:!text-[23px]",
              titleClassName
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-[34em] text-pretty text-[16px] leading-snug max-sm:[@media(max-height:700px)]:mt-2 max-sm:[@media(max-height:700px)]:text-[15px] sm:mt-4 sm:text-lg partido:max-w-[26em] partido:!text-[length:clamp(17px,1.35vw,20px)] bajo:!mt-1.5 bajo:!text-[14px] bajo:!leading-[1.35] bajo:max-[740px]:hidden">
              {lead}
              {rest && <span className={IN_CARD}> {rest}</span>}
            </p>
          )}
          {facts && (
            <Facts
              items={facts}
              className={cn("mt-4 justify-center partido:justify-start", IN_CARD)}
            />
          )}
        </div>
        <div
          className={cn(
            "relative -mb-[60px] w-full flex-1 overflow-hidden partido:absolute partido:inset-y-0 partido:left-[42%] partido:right-0 partido:mb-0 partido:w-auto [&_img]:absolute [&_img]:inset-0 [&_img]:h-full [&_img]:w-full [&_img]:object-cover dark:[&_img]:brightness-[0.7]",
            PHOTO_FADE,
            compact
              ? "min-h-[clamp(130px,calc(100svh_-_430px),250px)]"
              : "min-h-[clamp(130px,calc(100svh_-_430px),280px)]",
            mediaClassName
          )}
        >
          {media}
        </div>
        {actions && (
          <div className="relative z-10 mx-auto flex w-full max-w-[464px] flex-wrap items-center justify-center gap-x-5 gap-y-[10px] px-[12px] pb-[12px] sm:pb-6 partido:mx-0 partido:mt-auto partido:max-w-[420px] partido:justify-start partido:!px-0 partido:!pb-0 partido:pt-6 bajo:!max-w-[46%] bajo:!flex-nowrap bajo:!gap-2 bajo:!pt-3 bajo:[&:has(>ul)]:!flex-wrap bajo:[&>div]:!flex-row bajo:[&>div]:!items-center text-center partido:text-left bajo:[&>div>p]:hidden">
            {actions}
          </div>
        )}
        {children}
      </div>
      {(subtitle || facts) && (
        <div className={cn("mx-auto max-w-[1392px] px-[4px] pt-4 empty:hidden", UNDER_CARD)}>
          {/* The smallest phones on their side have no room for the lead either. */}
          <p className="text-pretty text-[16px] leading-snug">
            <span className="hidden bajo:max-[740px]:inline">{lead} </span>
            {rest}
          </p>
          {facts && <Facts items={facts} className={rest ? "mt-3" : "mt-0"} />}
        </div>
      )}
    </header>
  );
}

function PanelView({
  title,
  titleId,
  titleClassName,
  subtitle,
  actions,
  facts,
  children,
}: PageHeroProps) {
  return (
    <header className={FRAMED.section}>
      <div className="mx-auto max-w-[1392px] rounded-[24px] bg-cielo px-[16px] py-9 text-center text-primary dark:text-foreground sm:px-8 sm:py-14 lg:py-16 bajo:!py-6">
        <h1
          id={titleId}
          className={cn(
            HERO_H1,
            "mx-auto max-w-[18em] lg:text-[56px] bajo:!text-[30px]",
            titleClassName
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-[42em] text-pretty leading-snug sm:mt-4 sm:text-lg">
            {subtitle}
          </p>
        )}
        {actions && (
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            {actions}
          </div>
        )}
        {facts && <Facts items={facts} className="justify-center" />}
        {children}
      </div>
    </header>
  );
}

function FramedView({
  title,
  titleId,
  titleClassName,
  subtitle,
  media,
  mediaClassName,
  scrimClassName,
  actions,
}: PageHeroProps) {
  // Already painted by the server (#hero-shell): do not replay the entrance over the same photo and headline.
  const [mounted, setMounted] = useState(() => document.documentElement.dataset.heroShell === "1");
  useEffect(() => setMounted(true), []);
  const enter = cn(
    "transition-transform duration-700 ease-out-expo motion-reduce:transition-none",
    mounted ? "translate-y-0" : "translate-y-6"
  );
  return (
    <section data-framed-hero="" className={FRAMED.section}>
      <div className={FRAMED.card}>
        <div className={cn(FRAMED.media, mediaClassName)}>
          <div className={cn(FRAMED.zoom, mounted ? "scale-100" : "scale-[1.06]")}>{media}</div>
          {/* Melts the photo into the tint: at the foot in portrait, on its left side in two columns. */}
          <div aria-hidden="true" className={cn(FRAMED.scrim, scrimClassName)} />
        </div>
        <div className={cn(FRAMED.copy, enter)}>
          <h1 id={titleId} className={cn(FRAMED.h1, titleClassName)}>
            {title}
          </h1>
          {subtitle && <p className={FRAMED.subtitle}>{subtitle}</p>}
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

/** A second, quieter action in the same row as the badges: label left, icon in the navy disc. */
export const HERO_PILL =
  "group flex h-[48px] w-full items-center justify-between gap-[6px] rounded-full bg-background p-[4px] pl-[16px] text-left text-[12.5px] font-semibold leading-[15px] text-foreground shadow-hundida max-[374px]:pl-[12px] max-[374px]:text-[11px] bajo:pl-[12px] max-[374px]:leading-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta";
export const HERO_PILL_DISC =
  "flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-cta text-cta-foreground dark:text-background max-[359px]:hidden";

/** Two of these over the framed hero's button: a figure in a navy disc and two short lines. */
export function HeroBadge({
  figure,
  lines,
  href,
}: {
  figure: ReactNode;
  lines: readonly string[];
  /** Makes the whole badge a link to another site (the Google reviews). */
  href?: string;
}) {
  return (
    <li className="relative flex h-[48px] min-w-0 flex-auto items-center gap-[10px] whitespace-nowrap rounded-full bg-background p-[4px] text-left text-foreground shadow-hundida max-[374px]:gap-[7px]">
      <span className="flex h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full bg-cta px-[4px] font-heading text-[17px] font-semibold leading-none tabular-nums tracking-[-0.02em] text-cta-foreground dark:text-background">
        {figure}
      </span>
      <span className="min-w-0 text-[12.5px] leading-[15px] max-[374px]:text-[11px] max-[374px]:leading-[13px]">
        <span className="block font-semibold">{lines[0]}</span>{" "}
        <span className="block text-muted-foreground">{lines[1]}</span>
      </span>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lines.join(" · ")}
          className="absolute inset-0 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
        />
      )}
    </li>
  );
}

/** The live Google rating as a badge (nothing until it loads or if it fails). */
export function GoogleBadge() {
  const { language } = useLanguage();
  const h = useTranslations().hero;
  const { data: google } = useBusinessStats();
  if (!google) return null;
  return (
    <HeroBadge
      href={GBP_PROFILE_URL}
      figure={google.rating.toLocaleString(language, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}
      /* "4.8/5 en Google" minus the typed figure: the number is the live one. */
      lines={[
        (h.googleRating ?? "Google").replace(/^[\d.,/]+\s*/, ""),
        `${google.userRatingCount.toLocaleString(language)} ${h.reviewsLabel}`,
      ]}
    />
  );
}

/** Row of badges over the main button: the first keeps its size, a HERO_PILL takes the rest. */
export const HERO_BADGES =
  "flex w-full list-none gap-[8px] [&>li:first-child]:flex-none [&>li:first-child]:pr-[14px] max-[359px]:[&>li:first-child]:pr-[10px]";

export function PageHero(props: PageHeroProps) {
  if (props.variant === "framed") return <FramedView {...props} />;
  if (props.variant === "photo" && props.media) return <PhotoView {...props} />;
  return <PanelView {...props} />;
}
