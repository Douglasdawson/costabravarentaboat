import { Roll } from "@/components/ui/click-effects";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

interface PriceSummaryBarProps {
  boatName: string;
  duration: string;
  basePrice: number;
  extrasPrice: number;
  /** Coverages, already included in extrasPrice; listed apart so the customer
      can see WHY the total moved when ticking them on step 5. */
  coveragesPrice?: number;
  coveragesLabel?: string;
  discount: number;
  discountLabel?: string;
  t: Translations;
}

/** Running total over the buttons on phones and tablets (from `lg` the side summary shows it). Tap for the breakdown. */
export default function PriceSummaryBar({
  boatName,
  duration,
  basePrice,
  extrasPrice,
  coveragesPrice = 0,
  coveragesLabel,
  discount,
  discountLabel,
  t,
}: PriceSummaryBarProps) {
  const [expanded, setExpanded] = useState(false);
  const ps = t.priceSummary;
  const catalogExtras = Math.max(0, extrasPrice - coveragesPrice);
  const hasBreakdown = extrasPrice > 0 || discount > 0;
  const rows: Array<[string, string]> = [
    [ps?.base || "Base", `${basePrice}€`],
    ...(catalogExtras > 0
      ? [[ps?.extras || "Extras", `+${catalogExtras}€`] as [string, string]]
      : []),
    ...(coveragesPrice > 0
      ? [[coveragesLabel || "Extras", `+${coveragesPrice}€`] as [string, string]]
      : []),
    ...(discount > 0
      ? [[discountLabel || ps?.discount || "Discount", `-${discount}€`] as [string, string]]
      : []),
  ];

  return (
    <div className="mb-1.5 bajo:mb-0">
      {expanded && hasBreakdown && (
        <dl className="mb-1 space-y-1 rounded-[14px] bg-muted px-4 py-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        disabled={!hasBreakdown}
        aria-expanded={hasBreakdown ? expanded : undefined}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-full px-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta"
      >
        <span className="min-w-0 truncate text-sm text-muted-foreground">
          {boatName} · {duration}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-heading text-xl font-semibold tabular-nums">
          <span className="sr-only">{ps?.total || "Total"}: </span>
          <Roll value={`${basePrice + extrasPrice - discount}€`} />
          {hasBreakdown && (
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform motion-reduce:transition-none",
                !expanded && "rotate-180"
              )}
              aria-hidden="true"
            />
          )}
        </span>
      </button>
    </div>
  );
}
