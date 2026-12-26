import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { H2, ON_NAVY_SOFT, Rise, Sheet, type SheetPad, type Tone } from "./primitives";

/** Arrow of a pill: moves on hover of its `group`. */
export const PILL_ARROW =
  "transition-transform duration-300 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-1";

/** Main action of the framed hero and the closing band: full-width navy pill, label left and arrow right. */
export const PILL_CTA =
  "group flex h-[56px] w-full items-center justify-between gap-3 rounded-full bg-cta pl-[24px] pr-[20px] text-left text-[length:clamp(14.5px,4.5vw,17px)] font-medium leading-tight text-balance text-cta-foreground transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta dark:text-background";

/** Centred closing band on navy: title, text and one or two actions. */
export function CtaSheet({
  title,
  text,
  actions,
  next = "background",
  pad = "lg",
}: {
  title: ReactNode;
  text?: ReactNode;
  actions: ReactNode;
  next?: Tone;
  pad?: SheetPad;
}) {
  return (
    <Sheet tone="navy" next={next} pad={pad} contained>
      <Rise className="mx-auto max-w-3xl text-center">
        <h2 className={H2}>{title}</h2>
        {text && (
          <p
            className={cn(
              "mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg",
              ON_NAVY_SOFT
            )}
          >
            {text}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {actions}
        </div>
      </Rise>
    </Sheet>
  );
}
