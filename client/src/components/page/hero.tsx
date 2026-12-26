import { useEffect, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FRAMED } from "@shared/framedHero";

/**
 * One hero for every page: a tinted card under the navbar.
 * - photo: copy, button and facts on the plain tint, photo in its own half (below in portrait, right in landscape). No
 *   text over the photo, so any photo works and nothing needs a scrim.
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
  return (
    <header className={FRAMED.section}>
      <div
        className={cn(
          "mx-auto flex max-w-[1392px] flex-col overflow-hidden rounded-[24px] bg-cielo text-primary dark:text-foreground partido:grid partido:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]",
          compact
            ? "partido:min-h-[380px] bajo:!min-h-0"
            : "min-h-[calc(100svh-100px-var(--cookie-h,0px))] partido:min-h-[max(520px,min(720px,calc(100svh-116px-var(--cookie-h,0px))))] bajo:!min-h-[calc(100svh-88px)]"
        )}
      >
        <div className="flex flex-col items-center justify-center px-[16px] pb-6 pt-7 text-center sm:px-10 sm:pb-10 sm:pt-12 partido:items-start partido:!p-[clamp(32px,4.4vw,64px)] partido:text-left bajo:!p-[20px]">
          <h1
            id={titleId}
            className={cn(
              HERO_H1,
              "max-w-[16em] partido:!text-[length:clamp(34px,3.7vw,56px)] bajo:!text-[26px]",
              titleClassName
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-[34em] text-pretty text-[16px] leading-snug sm:mt-4 sm:text-lg partido:!text-[length:clamp(17px,1.35vw,20px)] bajo:!mt-2 bajo:!text-[15px]">
              {subtitle}
            </p>
          )}
          {actions && (
            <div className="mt-5 flex w-full flex-col items-center gap-3 partido:items-start sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center partido:!justify-start bajo:!mt-4">
              {actions}
            </div>
          )}
          {facts && <Facts items={facts} className="justify-center partido:justify-start" />}
          {children}
        </div>
        <div
          className={cn(
            "relative min-h-[220px] flex-1 overflow-hidden [&_img]:absolute [&_img]:inset-0 [&_img]:h-full [&_img]:w-full [&_img]:object-cover",
            mediaClassName
          )}
        >
          {media}
        </div>
      </div>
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
  if (props.variant === "photo" && props.media) return <PhotoView {...props} />;
  return <PanelView {...props} />;
}
