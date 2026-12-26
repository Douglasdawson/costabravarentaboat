import { type ReactNode } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/utils";
import {
  H2,
  H3,
  ON_NAVY_SOFT,
  Rise,
  SHEET,
  Sheet,
  TONE_BG,
  itemVariants,
  listVariants,
  sentences,
  splitSentences,
  type Tone,
} from "./primitives";

/** Content blocks shared by every stacked-sheet page. */

/* ------------------------------------------------------------------ pills / buttons */

/** Internal link as a small pill (children are <a> / <Link>). */
export const PILL_LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-panel px-5 text-sm font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none [@media(hover:hover)]:hover:bg-cielo";
/** Second action next to a navy PillButton, on the page or on the tinted hero. */
export const PILL_SECONDARY =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-foreground/30 px-6 text-center text-base font-medium leading-tight transition-colors max-sm:max-w-[440px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none sm:w-auto [@media(hover:hover)]:hover:bg-foreground/[0.06]";
/** Second action inside the navy closing card. */
export const PILL_ON_NAVY =
  "inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-center text-base font-medium leading-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none [@media(hover:hover)]:hover:bg-white/10";

/** White pill on navy (button or link). */
export function NavyButton(props: React.ComponentProps<typeof PillButton>) {
  return <PillButton tone="light" {...props} />;
}

/* ------------------------------------------------------------------ panels */

/**
 * Ruled panel of rows (one per item) with a small success check (a bare icon, no disc). `align` is the cross-axis of
 * each row: "start" (multi-line rows, check pinned to the first line) or "center".
 */
export function CheckPanel({
  items,
  className,
  testId,
  align = "start",
}: {
  items: ReactNode[];
  className?: string;
  testId?: string;
  align?: "start" | "center";
}) {
  const start = align === "start";
  return (
    <ul data-testid={testId} className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className={cn(
            "flex gap-3 border-b border-border px-5 py-3.5 last:border-b-0 sm:px-6",
            start ? "items-start" : "items-center"
          )}
        >
          <Check
            className={cn("h-4 w-4 shrink-0 text-success", start && "mt-[3px]")}
            aria-hidden="true"
          />
          <span
            className={cn(
              "text-base leading-snug text-foreground text-pretty",
              start && "min-w-0 flex-1"
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Ruled panel of plain rows (no check). */
export function RuledPanel({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className="border-b border-border px-5 py-3.5 text-base leading-snug text-muted-foreground last:border-b-0 sm:px-6"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Title / description rows in one ruled panel (replaces grids of identical cards). */
export function DefList({
  items,
  className,
}: {
  items: Array<{ title: string; desc: ReactNode }>;
  className?: string;
}) {
  return (
    <dl className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:px-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
        >
          <dt className="font-heading text-base font-semibold leading-snug text-foreground text-balance">
            {item.title}
          </dt>
          <dd className="text-base leading-relaxed text-muted-foreground text-pretty">
            {item.desc}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered rows with rules: a real sequence, no decorative numbered circles. */
export function StepList({
  steps,
  className,
}: {
  steps: Array<{ title?: string; text?: string }>;
  className?: string;
}) {
  return (
    <ol className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {steps.map((step, i) => (
        <li
          key={i}
          className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:px-6"
        >
          <span className="pt-0.5 font-heading text-sm font-semibold tabular-nums text-muted-foreground">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            {step.title && (
              <h3 className="font-heading text-base font-semibold leading-snug text-foreground text-balance">
                {step.title}
              </h3>
            )}
            {step.text && (
              <p
                className={cn(
                  "text-base leading-relaxed text-muted-foreground text-pretty",
                  step.title && "mt-1"
                )}
              >
                {step.text}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Callout panel (replaces amber/green boxes): neutral tint that works in dark mode. */
export function Callout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "rounded-[20px] bg-cielo p-5 text-base font-medium leading-relaxed text-foreground text-pretty",
        className
      )}
    >
      {children}
    </p>
  );
}

/**
 * Section headline in the home v2 pattern: one h2 and, optionally, one line under it. Centred by
 * default; `onNavy` for text on a navy band.
 */
export function SectionHead({
  id,
  title,
  subtitle,
  align = "center",
  onNavy = false,
  className,
}: {
  id?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  onNavy?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <h2 id={id} className={cn(H2, !onNavy && "text-foreground")}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-base text-pretty sm:text-lg",
            onNavy ? ON_NAVY_SOFT : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ lead text / facts */

/** First sentence as a highlighted lead, the rest as loose facts with rules (less wall of text). */
export function LeadFacts({
  text,
  className,
  onNavy = false,
}: {
  text: string | undefined;
  className?: string;
  onNavy?: boolean;
}) {
  const [lead, facts] = splitSentences(text);
  if (!lead) return null;
  return (
    <div className={className}>
      <p
        className={cn(
          "max-w-2xl text-lg font-medium leading-snug text-pretty sm:text-xl",
          onNavy ? "text-primary-foreground dark:text-foreground" : "text-foreground"
        )}
      >
        {lead}
      </p>
      {facts.length > 0 && (
        <ul
          className={cn(
            "mt-5 max-w-2xl border-t",
            onNavy ? "border-primary-foreground/25 dark:border-foreground/20" : "border-border"
          )}
        >
          {facts.map(fact => (
            <li
              key={fact}
              className={cn(
                "border-b py-3.5 text-base leading-relaxed text-pretty",
                onNavy
                  ? "border-primary-foreground/25 text-primary-foreground/85 dark:border-foreground/20 dark:text-foreground/85"
                  : "border-border text-muted-foreground"
              )}
            >
              {fact}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** A paragraph whose first sentence is the point and the rest is the detail. */
export function LeadText({
  text,
  className,
  onNavy = false,
}: {
  text: string | undefined;
  className?: string;
  onNavy?: boolean;
}) {
  const [lead, ...rest] = sentences(text);
  if (!lead) return null;
  return (
    <p className={cn("text-base leading-relaxed text-pretty", className)}>
      <span className={cn("font-medium", !onNavy && "text-foreground")}>{lead}</span>
      {rest.length > 0 && (
        <span className={onNavy ? ON_NAVY_SOFT : "text-muted-foreground"}> {rest.join(" ")}</span>
      )}
    </p>
  );
}

/** Title + text block with a rule above it. Use inside a grid. */
export function Feature({
  title,
  text,
  meta,
  children,
}: {
  title?: string;
  text?: string;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-t border-border pt-5">
      <h3 className={H3}>{title}</h3>
      {meta && (
        <div className="mt-1.5 text-sm font-medium text-primary dark:text-chart-1">{meta}</div>
      )}
      {text && <LeadText text={text} className="mt-2.5" />}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ fact panel / links */

export interface FactItem {
  title?: string;
  desc?: string;
  icon?: LucideIcon;
  href?: string;
  /** Extra line shown under the title (a time, a price). */
  meta?: ReactNode;
  /** Same as `meta` but trusted HTML coming from i18n (a bold duration). */
  metaHtml?: string;
  /** Pre-split lines (first one highlighted) instead of splitting `desc` by sentence. */
  lines?: Array<string | undefined>;
  /** Short items rendered as a list with their own small icons. */
  list?: Array<{ text?: string; icon?: LucideIcon }>;
  /** Right-aligned detail (price, license). */
  aside?: string;
  testId?: string;
}

function FactRow({ item }: { item: FactItem }) {
  const Icon = item.icon;
  const [sLead, sRestList] = splitSentences(item.desc);
  const sRest = sRestList.join(" ");
  const given = (item.lines ?? []).filter((l): l is string => Boolean(l));
  const lead = item.lines ? (given[0] ?? "") : sLead;
  const rest = item.lines ? given.slice(1) : sRest ? [sRest] : [];
  const body = (
    <>
      <div className="flex items-start gap-3">
        {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-foreground/70" aria-hidden="true" />}
        <div className="min-w-0">
          <h3 className="hyphens-auto break-words font-heading text-base font-semibold leading-snug tracking-tight text-foreground">
            {item.title}
          </h3>
          {item.meta && <p className="mt-0.5 text-sm text-muted-foreground">{item.meta}</p>}
          {item.metaHtml && (
            <p
              className="mt-0.5 text-sm text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: item.metaHtml }}
            />
          )}
        </div>
      </div>
      {item.list && (
        <ul className="space-y-2.5">
          {item.list.map(entry => (
            <li
              key={entry.text}
              className="flex items-start gap-2.5 text-base leading-snug text-foreground text-pretty"
            >
              {entry.icon && (
                <entry.icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              {entry.text}
            </li>
          ))}
        </ul>
      )}
      {(lead || item.aside || item.href) && (
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {lead && <p className="text-base leading-snug text-foreground text-pretty">{lead}</p>}
            {rest.map(line => (
              <p
                key={line}
                className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty"
              >
                {line}
              </p>
            ))}
          </div>
          {item.aside && (
            <span className="shrink-0 text-sm font-semibold text-foreground">{item.aside}</span>
          )}
          {item.href && (
            <ArrowRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover/row:translate-x-0.5 [@media(hover:hover)]:group-hover/row:text-foreground"
              aria-hidden="true"
            />
          )}
        </div>
      )}
    </>
  );
  return item.href ? (
    <Link
      href={item.href}
      data-testid={item.testId}
      className="group/row grid min-h-11 gap-1.5 px-5 py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cta motion-reduce:transition-none sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-8 sm:px-6 [@media(hover:hover)]:hover:bg-foreground/[0.04]"
    >
      {body}
    </Link>
  ) : (
    <div className="grid gap-1.5 px-5 py-5 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-8 sm:px-6">
      {body}
    </div>
  );
}

/** Data as a ruled panel: title column + one highlighted sentence, the rest muted. */
export function FactPanel({ items, className }: { items: FactItem[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      variants={listVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className={cn("overflow-hidden rounded-[20px] bg-panel", className)}
    >
      {items.map((item, i) => (
        <motion.li
          key={`${item.title}-${i}`}
          variants={itemVariants}
          className="border-b border-border last:border-b-0"
        >
          <FactRow item={item} />
        </motion.li>
      ))}
    </motion.ul>
  );
}

const RELATED_P =
  "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4";

/** Related links: an internal-linking paragraph (trusted HTML from i18n) + the links as rows. */
export function RelatedLinks({
  id,
  title,
  html,
  children,
  listTitle,
  links,
}: {
  id: string;
  title?: string;
  html?: string;
  /** Paragraph as JSX (when it carries router links) instead of `html`. */
  children?: ReactNode;
  listTitle?: string;
  links: Array<{ label?: string; href: string }>;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Rise>
        <h2 id={id} className={H2}>
          {title}
        </h2>
        {html && <p className={RELATED_P} dangerouslySetInnerHTML={{ __html: html }} />}
        {children && <p className={RELATED_P}>{children}</p>}
      </Rise>
      <Rise delay={0.1}>
        {listTitle && (
          <h3 className="mb-3 font-heading text-base font-semibold tracking-tight text-foreground">
            {listTitle}
          </h3>
        )}
        <FactPanel items={links.map(l => ({ title: l.label, href: l.href }))} />
      </Rise>
    </div>
  );
}

/** Ruled list of internal links, in columns on desktop. */
export function LinkList({
  title,
  links,
}: {
  title?: ReactNode;
  links: Array<{ href: string; label: ReactNode }>;
}) {
  return (
    <div>
      {title && (
        <h3 className="font-heading text-xl font-semibold tracking-tight text-balance">{title}</h3>
      )}
      <ul
        className={cn(
          "grid gap-px overflow-hidden rounded-[20px] bg-border sm:grid-cols-2 lg:grid-cols-3",
          title && "mt-5"
        )}
      >
        {links.map((l, i) => (
          <li key={i} className="bg-panel">
            <a
              href={l.href}
              className="group flex min-h-12 items-center justify-between gap-3 px-5 py-3.5 text-base text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cta motion-reduce:transition-none [@media(hover:hover)]:hover:bg-muted"
            >
              <span className="text-pretty">{l.label}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ photos */

/** Full-bleed photo as its own sheet (edge to edge, no container). */
export function PhotoSheet({
  src,
  alt,
  next = "background",
  width = 1920,
  height = 600,
}: {
  src: string;
  alt: string;
  next?: Tone;
  width?: number;
  height?: number;
}) {
  return (
    <div className={TONE_BG[next]}>
      <div className={cn(SHEET, "overflow-hidden")}>
        <img
          src={src}
          alt={alt}
          className="h-[32vh] max-h-[380px] min-h-[220px] w-full object-cover"
          loading="lazy"
          width={width}
          height={height}
        />
      </div>
    </div>
  );
}

/** Full-width photo as its own sheet, rounded and inside the container. */
export function PhotoBand({
  src,
  webp,
  alt,
  tone = "background",
  next,
}: {
  src: string;
  webp?: string;
  alt: string;
  tone?: Tone;
  next: Tone;
}) {
  return (
    <Sheet tone={tone} next={next} pad="lg" contained className="py-0 pb-16 sm:pb-24">
      <Rise>
        <picture>
          {webp && <source type="image/webp" srcSet={webp} />}
          <img
            src={src}
            alt={alt}
            className="h-[32vh] min-h-[220px] max-h-[380px] w-full rounded-[20px] object-cover"
            loading="lazy"
            decoding="async"
            width={1920}
            height={600}
          />
        </picture>
      </Rise>
    </Sheet>
  );
}

/** Section intro: one highlighted sentence, the rest smaller and muted. */
export function Lead({ text, className }: { text?: string; className?: string }) {
  if (!text) return null;
  const [lead, restList] = splitSentences(text);
  const rest = restList.join(" ");
  return (
    <div className={cn("max-w-xl", className)}>
      <p className="text-lg font-medium leading-snug text-foreground text-pretty sm:text-xl">
        {lead}
      </p>
      {rest && (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">{rest}</p>
      )}
    </div>
  );
}

/** Photo with a gentle hover zoom, rounded like the cards (4:3, 4:5 on desktop). */
export function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("group/photo overflow-hidden rounded-[20px]", className)}>
      <img
        src={src}
        alt={alt}
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover/photo:scale-[1.03] lg:aspect-[4/5]"
      />
    </div>
  );
}
