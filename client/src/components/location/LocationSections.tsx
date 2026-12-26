import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, Star, type LucideIcon } from "lucide-react";
import { HeroImage } from "@/components/HeroImage";
import { PillButton } from "@/components/ui/pill-button";
import { CtaSheet, Fold, NavyButton, PageHero, type Tone } from "@/components/page";
import { cn } from "@/lib/utils";
import {
  BUSINESS_RATING_STR,
  BUSINESS_REVIEW_COUNT_STR,
  GBP_PROFILE_URL,
} from "@shared/businessProfile";

/** Photo-led hero of a town landing (navy when there is no photo): title, one line, one Book button, the Google rating as a quiet link, a strip of facts. */
export function LocationHero({
  basePath,
  imageAlt,
  title,
  subtitle,
  facts,
  bookLabel,
  onBook,
}: {
  basePath?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  facts: Array<string | undefined>;
  bookLabel: string;
  onBook: () => void;
}) {
  return (
    <PageHero
      variant="photo"
      media={basePath ? <HeroImage basePath={basePath} alt={imageAlt ?? title ?? ""} /> : undefined}
      title={title}
      subtitle={subtitle}
      facts={facts}
      actions={
        <>
          <PillButton tone="dark" onClick={onBook} data-testid="button-location-hero-book">
            {bookLabel}
          </PillButton>
          <a
            href={GBP_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-base font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
            data-testid="link-location-hero-rating"
          >
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            {BUSINESS_RATING_STR}/5 · {BUSINESS_REVIEW_COUNT_STR}+ · Google
          </a>
        </>
      }
    />
  );
}

/** Closing navy band of a town landing: title, one line, one button and an optional quiet text link. */
export function LocationCta({
  title,
  desc,
  buttonLabel,
  onClick,
  testId,
  secondary,
  next,
}: {
  title?: string;
  desc?: string;
  buttonLabel?: string;
  onClick: () => void;
  testId?: string;
  secondary?: { label?: string; href: string };
  next: Tone;
}) {
  return (
    <CtaSheet
      title={title}
      text={desc}
      next={next}
      actions={
        <>
          <NavyButton onClick={onClick} data-testid={testId}>
            {buttonLabel}
          </NavyButton>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
            >
              {secondary.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </>
      }
    />
  );
}

export interface FoldRow {
  title?: string;
  /** Plain text of the row. */
  desc?: string;
  /** Trusted HTML coming from i18n (inline links). */
  html?: string;
  /** A few extra links under the text. */
  links?: Array<{ label?: string; href: string }>;
  /** Anything else (inline links built in JSX). */
  content?: ReactNode;
  /** Short items, each with its own small icon. */
  list?: Array<{ text?: string; icon?: LucideIcon }>;
  /** Right-aligned detail next to the title (a time, a place). */
  meta?: string;
  /** Same as `meta` but trusted HTML from i18n (a bold duration). */
  metaHtml?: string;
  icon?: LucideIcon;
}

/**
 * Ruled panel of folded rows: the title is always visible, the text opens on demand (nothing open
 * by default, the text stays in the DOM for SEO). Replaces the always-open fact panels that made
 * the town landings six screens long.
 */
export function FoldPanel({
  idPrefix,
  items,
  className,
}: {
  idPrefix: string;
  items: FoldRow[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const rows = items.filter(i => i.title);
  return (
    <div className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {rows.map((item, i) => {
        const Icon = item.icon;
        return (
          <Fold
            key={`${item.title}-${i}`}
            id={`${idPrefix}-${i}`}
            flat
            open={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
            title={
              <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="flex items-center gap-3">
                  {Icon && (
                    <Icon
                      className="h-4 w-4 shrink-0 self-center text-foreground/70"
                      aria-hidden="true"
                    />
                  )}
                  {item.title}
                </span>
                {item.meta && (
                  <span className="shrink-0 text-sm font-normal text-muted-foreground">
                    {item.meta}
                  </span>
                )}
                {item.metaHtml && (
                  <span
                    className="text-sm font-normal text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: item.metaHtml }}
                  />
                )}
              </span>
            }
          >
            <div className="space-y-3">
              {item.desc && <p>{item.desc}</p>}
              {item.html && (
                <p
                  className="[&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4"
                  dangerouslySetInnerHTML={{ __html: item.html }}
                />
              )}
              {item.content && <p>{item.content}</p>}
              {item.links && (
                <ul className="space-y-1">
                  {item.links
                    .filter(l => l.label)
                    .map(l => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-foreground underline underline-offset-4"
                        >
                          {l.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
              {item.list && (
                <ul className="space-y-2.5">
                  {item.list.map(entry => (
                    <li
                      key={entry.text}
                      className="flex items-start gap-2.5 leading-snug text-pretty"
                    >
                      {entry.icon && (
                        <entry.icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {entry.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Fold>
        );
      })}
    </div>
  );
}

/** Ruled panel of plain link rows (title + arrow on one line). */
export function LinkRows({
  items,
  className,
}: {
  items: Array<{ title?: string; href: string }>;
  className?: string;
}) {
  return (
    <ul className={cn("overflow-hidden rounded-[20px] bg-panel", className)}>
      {items
        .filter(i => i.title)
        .map(item => (
          <li key={item.href} className="border-b border-border last:border-b-0">
            <Link
              href={item.href}
              className="group/row flex min-h-14 items-center justify-between gap-4 px-5 py-3.5 text-base font-semibold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cta motion-reduce:transition-none sm:px-6 [@media(hover:hover)]:hover:bg-muted/50"
            >
              {item.title}
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
    </ul>
  );
}
