import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { trackFaqExpanded } from "@/utils/analytics";
import { PILL_ARROW, PILL_CTA } from "./cta";
import { H2, Sheet, itemVariants, listVariants, type SheetPad, type Tone } from "./primitives";

/**
 * Folded disclosure. Born closed; the answer stays in the DOM (hidden from view and AT) for SEO.
 * `flat` = a row inside a ruled panel, otherwise a card of its own.
 */
export function Fold({
  id,
  title,
  open,
  onToggle,
  flat = false,
  headingLevel = 3,
  testId,
  titleClassName,
  children,
}: {
  id: string;
  title: ReactNode;
  open: boolean;
  onToggle: () => void;
  flat?: boolean;
  headingLevel?: 2 | 3;
  testId?: string;
  /** Extra classes for the question text (e.g. a page can turn off balanced wrapping on phones). */
  titleClassName?: string;
  children: ReactNode;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div
      data-testid={testId}
      className={cn(
        "transition-colors duration-200 motion-reduce:transition-none",
        flat
          ? "border-b border-border last:border-b-0"
          : cn(
              // FaqSheet sets both variables so its cards stand out from the sheet by colour, with no hairline.
              "rounded-[20px] border border-[color:var(--fold-line,hsl(var(--border)))] bg-[var(--fold,hsl(var(--card)))]"
            )
      )}
    >
      <Heading>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className={cn(
            "group flex w-full cursor-pointer items-center justify-between gap-4 py-[14px] pl-5 pr-[14px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta",
            "min-h-[64px] rounded-[20px]",
            flat && "sm:pl-6"
          )}
        >
          <span
            className={cn(
              "flex-1 text-pretty text-base font-semibold leading-snug text-foreground sm:text-[17px]",
              titleClassName
            )}
          >
            {title}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "grid h-[36px] w-[36px] shrink-0 place-items-center rounded-full transition-colors duration-300 motion-reduce:transition-none",
              open
                ? "bg-cta text-cta-foreground dark:text-background"
                : "bg-foreground/[0.07] text-foreground [@media(hover:hover)]:group-hover:bg-foreground/[0.13]"
            )}
          >
            <Plus
              className={cn(
                "h-[18px] w-[18px] transition-transform duration-300 ease-out-quint motion-reduce:transition-none",
                open && "rotate-[135deg]"
              )}
            />
          </span>
        </button>
      </Heading>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "max-w-[70ch] px-5 pb-6 pt-1 text-base leading-relaxed text-muted-foreground text-pretty",
              flat && "sm:px-6",
              !open && "invisible"
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** One FAQ card: a `Fold` whose answer is a plain string (line breaks kept). */
export function FaqItem({
  id,
  question,
  answer,
  open,
  onToggle,
  titleClassName,
}: {
  id: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  titleClassName?: string;
}) {
  return (
    <Fold id={id} title={question} open={open} onToggle={onToggle} titleClassName={titleClassName}>
      <p className="whitespace-pre-line">{answer}</p>
    </Fold>
  );
}

/**
 * Folded FAQ cards (nothing open by default, one open at a time).
 * `stagger` = entrance by translate; `track` = send `trackFaqExpanded` when a card opens.
 */
export function FaqList({
  idPrefix,
  items,
  className,
  stagger = true,
  track = true,
  titleClassName,
}: {
  idPrefix: string;
  items: Array<{ question: string; answer: string }>;
  className?: string;
  stagger?: boolean;
  track?: boolean;
  titleClassName?: string;
}) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const cards = items.map((f, i) => {
    const card = (
      <FaqItem
        key={stagger ? undefined : f.question}
        id={`${idPrefix}-${i}`}
        question={f.question}
        answer={f.answer}
        titleClassName={titleClassName}
        open={open === i}
        onToggle={() => {
          const next = open === i ? null : i;
          setOpen(next);
          if (track && next !== null) trackFaqExpanded(`${idPrefix}-${i}`);
        }}
      />
    );
    return stagger ? (
      <motion.div key={f.question} variants={itemVariants}>
        {card}
      </motion.div>
    ) : (
      card
    );
  });
  const cls = cn("flex flex-col gap-[8px] sm:gap-[10px]", className);
  return stagger ? (
    <motion.div
      variants={listVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className={cls}
    >
      {cards}
    </motion.div>
  ) : (
    <div className={cls}>{cards}</div>
  );
}

/**
 * FAQ sheet, folded cards. From `lg`, a navy panel with the title and the link to the full FAQ. Below that the title is
 * plain text and the link goes after the last question, so the first questions are on the first screen.
 */
export function FaqSheet({
  items,
  idPrefix,
  title,
  tone = "background",
  next = "background",
  pad = "lg",
  stagger = true,
  track = true,
  subtitleClassName,
  questionClassName,
  sheetClassName,
}: {
  items: Array<{ question: string; answer: string }>;
  idPrefix: string;
  /** Falls back to the shared "Preguntas frecuentes" string. */
  title?: ReactNode;
  tone?: Tone;
  next?: Tone;
  pad?: SheetPad;
  stagger?: boolean;
  track?: boolean;
  /** Extra classes for the line under the title and for each question. */
  subtitleClassName?: string;
  questionClassName?: string;
  /** Extra classes for the section itself (a page can round its bottom corners more on phones). */
  sheetClassName?: string;
}) {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  if (!items.length) return null;
  const allQuestions = (className: string) => (
    <a href={localizedPath("faq")} className={cn(PILL_CTA, className)}>
      {t.faqPreview?.viewAll}
      <ArrowRight className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)} aria-hidden="true" />
    </a>
  );
  return (
    <Sheet
      tone={tone}
      next={next}
      pad={pad}
      contained
      className={sheetClassName}
      aria-labelledby={`${idPrefix}-title`}
    >
      <div
        className={cn(
          "grid grid-cols-1 gap-7 [--fold-line:transparent] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-4",
          tone === "muted" ? "[--fold:hsl(var(--background))]" : "[--fold:hsl(var(--muted))]"
        )}
      >
        <div className="flex flex-col justify-between gap-10 lg:sticky lg:top-[calc(var(--nav-height,5rem)+1rem)] lg:min-h-[min(27rem,calc(100svh-7rem))] lg:self-start lg:rounded-[24px] lg:bg-cta lg:p-8 lg:text-primary-foreground lg:dark:text-background">
          <div>
            <h2 id={`${idPrefix}-title`} className={H2}>
              {title ?? t.faqPreview?.title}
            </h2>
            {t.faqPreview?.subtitle && (
              <p
                className={cn(
                  "mt-3 max-w-md text-base leading-relaxed text-pretty text-muted-foreground lg:mt-4 lg:text-lg lg:leading-snug lg:text-primary-foreground/85 lg:dark:text-background",
                  subtitleClassName
                )}
              >
                {t.faqPreview.subtitle}
              </p>
            )}
          </div>
          {allQuestions(
            "bg-white text-[hsl(215_45%_20%)] shadow-hundida focus-visible:outline-white dark:text-[hsl(215_45%_20%)] max-lg:hidden"
          )}
        </div>
        <FaqList
          idPrefix={idPrefix}
          items={items}
          stagger={stagger}
          track={track}
          titleClassName={questionClassName}
        />
        {allQuestions("sm:max-w-[420px] lg:hidden")}
      </div>
    </Sheet>
  );
}
