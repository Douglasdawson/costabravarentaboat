import { type HTMLAttributes, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Single set of primitives for every stacked-sheet page (home language): each <section> is a
 * "sheet" with rounded bottom corners wrapped in a <div> coloured as the NEXT band, so the corner
 * reveals it. Entrances move by translate only, never by opacity: the text is always painted.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Page-section headline: fine weight, tight tracking, balanced lines. */
export const H2 = "font-heading text-h2 font-semibold leading-[1.08] tracking-tight text-balance";
export const H3 = "font-heading text-lg font-semibold leading-snug tracking-tight text-balance";
export const SHEET = "rounded-b-2xl squircle-b";

/** Navy band shared with the home: brand navy, a shade lighter than the page in dark mode. */
export const NAVY =
  "bg-primary text-primary-foreground dark:bg-[hsl(215_45%_16%)] dark:text-foreground";
export const NAVY_BG = "bg-primary dark:bg-[hsl(215_45%_16%)]";
/** Opaque 40% muted: a translucent bg-muted/40 composes badly inside a wrapper of another colour. */
export const MUTED_BG = "bg-[color-mix(in_srgb,hsl(var(--muted))_40%,hsl(var(--background)))]";
/** Light panel that sits on a navy band. */
export const PANEL_ON_NAVY = "rounded-2xl bg-background text-foreground dark:bg-[hsl(215_45%_22%)]";
/** Soft text on a navy band (light and dark mode). */
export const ON_NAVY_SOFT = "text-primary-foreground/85 dark:text-foreground/85";

export type Tone = "background" | "muted" | "navy" | "footer";

/** Colour of the wrapper <div> (the band a sheet's rounded corners reveal). */
export const TONE_BG: Record<Tone, string> = {
  background: "bg-background",
  muted: MUTED_BG,
  navy: NAVY_BG,
  footer: "bg-foreground dark:bg-[hsl(215_45%_16%)]",
};

/**
 * Colour (and text colour) of the <section> itself. `--panel` is the fill of the panels inside (`bg-panel`): they stand
 * out from the band by colour, with no hairline around them.
 */
export const TONE_SECTION: Record<Tone, string> = {
  background: "bg-background",
  muted: cn(MUTED_BG, "[--panel:hsl(var(--background))]"),
  navy: cn(NAVY, "[--panel:hsl(var(--background))]"),
  footer: "bg-foreground text-background dark:bg-[hsl(215_45%_16%)] dark:text-foreground",
};

/** Split a paragraph into sentences (first one = lead, the rest = loose facts). */
export function sentences(text: string | undefined | null): string[] {
  // No lookbehind: Safari < 16.4 rejects it and the whole bundle dies.
  return (text || "")
    .replace(/([.!?])\s+/g, "$1\u0000")
    .split("\u0000")
    .filter(Boolean);
}

/** `[lead, rest]` form of `sentences`. */
export function splitSentences(text: string | undefined | null): [string, string[]] {
  const [lead = "", ...rest] = sentences(text);
  return [lead, rest];
}

/** Entrance by translate only: the text is always painted, the reveal just moves it into place. */
export function Rise({
  children,
  className,
  x = 0,
  y = 24,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  x?: number;
  y?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { x, y }}
      whileInView={{ x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
export const itemVariants = {
  hidden: { y: 18 },
  show: { y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Vertical padding of a sheet: md = py-14 sm:py-20, lg = py-16 sm:py-24, none = the caller sets it. */
export type SheetPad = "none" | "md" | "lg";
export const SHEET_PAD: Record<SheetPad, string> = {
  none: "",
  md: "py-14 sm:py-20",
  lg: "py-16 sm:py-24",
};

export type SheetProps = {
  /** Colour of this sheet. */
  tone?: Tone;
  /** Colour of whatever follows (the wrapper), so the rounded bottom corners reveal it. */
  next?: Tone;
  pad?: SheetPad;
  as?: "section" | "header";
  /** Wrap children in `container mx-auto max-w-6xl px-4`. */
  contained?: boolean;
  containerClassName?: string;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children">;

/** One stacked sheet. */
export function Sheet({
  tone = "background",
  next = "background",
  pad = "lg",
  as: Tag = "section",
  contained = false,
  containerClassName,
  className,
  children,
  ...rest
}: SheetProps) {
  return (
    <div className={TONE_BG[next]}>
      <Tag className={cn(SHEET, TONE_SECTION[tone], SHEET_PAD[pad], className)} {...rest}>
        {contained ? (
          <div className={cn("container mx-auto max-w-6xl px-4", containerClassName)}>
            {children}
          </div>
        ) : (
          children
        )}
      </Tag>
    </div>
  );
}

/** Rounds the bottom of an external section (PopularBoatsSection...) and wraps it in the next colour. */
export function SheetWrap({ next, children }: { next: Tone; children: ReactNode }) {
  return (
    <div className={TONE_BG[next]}>
      <div className={cn("overflow-hidden", SHEET)}>{children}</div>
    </div>
  );
}
