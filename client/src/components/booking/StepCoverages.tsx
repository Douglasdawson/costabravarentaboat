import { Check } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import type { Translations } from "@/lib/translations";

/**
 * Step 5 — Coverages. Its own screen since 2026-07-25: while these two options
 * lived at the foot of step 4 (extras) customers scrolled past them.
 *
 * The screen earns its place by showing the CONTRAST first (what happens with
 * and without the guarantee) and only then the two options. Without that
 * comparison the price has nothing to argue against.
 *
 * Legal, non-negotiable: these are commercial guarantees, never insurance —
 * no "seguro" / "insurance" / "Versicherung" wording in any locale — and the
 * options ship UNCHECKED (EU Consumer Rights Directive art. 22: additional
 * payments need express consent, pre-ticked boxes are void).
 */
export interface CoverageOption {
  key: string;
  name: string;
  desc: string;
  price: number;
  on: boolean;
  toggle: () => void;
}

import { cn } from "@/lib/utils";
import { StepHeader, choice } from "@/components/booking/kit";

interface StepCoveragesProps {
  coverages: CoverageOption[];
  /** Weather guarantee price, shown inside the "with guarantee" column. */
  weatherPrice?: number;
  t: Translations;
}

export default function StepCoverages({ coverages, weatherPrice, t }: StepCoveragesProps) {
  const { localizedPath } = useLanguage();
  const c = t.booking.coverages;

  return (
    <div className="space-y-4 sm:space-y-6 [@media(max-height:700px)]:!space-y-3">
      <StepHeader title={c.stepTitle} text={c.stepSubtitle} />

      {/* The contrast. Two columns sharing one frame (not two cards): the point is the comparison. */}
      <div className="grid grid-cols-2 overflow-hidden rounded-[20px]">
        <div className="bg-muted p-4 sm:p-5 [@media(max-height:700px)]:p-3.5">
          <p className="text-sm font-semibold text-muted-foreground">{c.withoutLabel}</p>
          <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground sm:text-[15px]">
            {c.withoutBody}
          </p>
        </div>
        <div className="bg-cielo p-4 sm:p-5 [@media(max-height:700px)]:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">{c.withLabel}</p>
            {weatherPrice != null && (
              <span className="shrink-0 text-sm font-semibold tabular-nums">
                {weatherPrice}&euro;
              </span>
            )}
          </div>
          <p className="mt-1.5 text-[13px] font-medium leading-snug text-foreground sm:text-[15px]">
            {c.withBody}
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {coverages.map(option => (
          <button
            key={option.key}
            type="button"
            onClick={option.toggle}
            aria-pressed={option.on}
            className={cn(
              choice(option.on),
              "flex w-full items-center gap-3.5 p-4 [@media(max-height:700px)]:py-3"
            )}
          >
            <span
              aria-hidden="true"
              className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                option.on
                  ? "border-cta bg-cta text-primary-foreground dark:text-background"
                  : "border-foreground/30 bg-background text-transparent"
              }`}
            >
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold leading-tight text-foreground">
                {option.name}
              </span>
              {/* On short phones the weather row's line repeats the "Con garantía" cell right above it. */}
              <span
                className={`mt-0.5 block text-[13px] leading-snug text-muted-foreground ${
                  option.key === "weather" ? "[@media(max-height:700px)]:hidden" : ""
                }`}
              >
                {option.desc}
              </span>
            </span>
            <span className="shrink-0 font-heading text-xl font-semibold tabular-nums text-foreground">
              {option.price}&euro;
            </span>
          </button>
        ))}
      </div>

      {/* One line, not a table: /garantias develops the full rule. */}
      <p className="text-[13px] leading-snug text-muted-foreground [@media(max-height:700px)]:hidden">
        {c.criteriaShort ?? `${c.triggerAemetMark} · ${c.triggerAemet}`}{" "}
        <a
          href={localizedPath("garantias")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-2"
        >
          {t.booking.coveragesMoreInfo}
        </a>
      </p>
    </div>
  );
}
