import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { H2, Rise, SHEET, TONE_BG, type Tone } from "./primitives";

/** Arrow of a pill: moves on hover of its `group`. */
export const PILL_ARROW =
  "transition-transform duration-300 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-1";

/** Main action of the framed hero and the closing band: full-width navy pill, label left and arrow right. */
export const PILL_CTA =
  "group flex h-[56px] w-full items-center justify-between gap-3 rounded-full bg-cta pl-[24px] pr-[20px] text-left text-[length:clamp(14.5px,4.5vw,17px)] font-medium leading-tight text-balance text-cta-foreground transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta dark:text-background";

/**
 * Closing block of a page: a navy card, title and text on the left and one or two pills on the right (stacked below
 * `lg`). It sits on the plain page, so the band before it closes with next="background".
 */
export function CtaSheet({
  title,
  titleId,
  text,
  actions,
  next = "background",
  testId,
  children,
}: {
  title: ReactNode;
  titleId?: string;
  text?: ReactNode;
  /** <NavyButton> and, if needed, one more with PILL_ON_NAVY. */
  actions: ReactNode;
  next?: Tone;
  testId?: string;
  /** Quiet links under the pills. */
  children?: ReactNode;
}) {
  return (
    <div className={TONE_BG[next]}>
      <section
        // The shadow covers the hairline of the next colour that subpixel rounding leaves above the section.
        className={cn(
          SHEET,
          "bg-background px-4 pb-14 pt-4 shadow-[0_-1px_0_hsl(var(--background))] sm:pb-20"
        )}
        aria-labelledby={titleId}
        data-testid={testId}
      >
        <Rise className="mx-auto flex max-w-6xl flex-col gap-7 rounded-[24px] bg-cta p-6 text-cta-foreground dark:bg-cielo dark:text-foreground sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-12">
          <div className="min-w-0 max-w-2xl">
            <h2 id={titleId} className={H2}>
              {title}
            </h2>
            {text && (
              <p className="mt-3 text-pretty leading-relaxed opacity-90 sm:text-lg">{text}</p>
            )}
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:max-w-[360px]">
            <div className="flex flex-col gap-[10px] [&>*]:w-full">{actions}</div>
            {children}
          </div>
        </Rise>
      </section>
    </div>
  );
}
