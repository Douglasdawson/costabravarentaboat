import { Check, Package } from "lucide-react";
import { EXTRA_PACKS } from "@shared/boatData";
import { cn } from "@/lib/utils";
import { LABEL, StepHeader, choice, pill } from "@/components/booking/kit";
import { translateExtraName } from "@/utils/extraNameTranslations";
import type { BookingWizardProps } from "@/components/BookingWizard";

type StepExtrasProps = Pick<
  BookingWizardProps,
  | "boatExtras"
  | "selectedExtras"
  | "selectedPack"
  | "extrasInPack"
  | "totalExtrasPrice"
  | "handlePackSelect"
  | "handleExtraToggle"
  | "calculatePackSavings"
  | "iconMap"
  | "isSpanishLang"
  | "language"
  | "t"
>;

// Whole euros as-is, fractions with one comma decimal ("2,5"): toFixed(0) rounded 2.5 up to 3 and overstated the saving.
const formatSavings = (amount: number): string =>
  Number.isInteger(amount) ? String(amount) : amount.toFixed(1).replace(".", ",");

/**
 * Step 4, "Mejora tu día" (desktop and mobile share it): packs as full-width selectable rows, single extras as
 * toggle pills that wrap, so a boat with six extras still fits a phone screen. "Sin pack" is a pill next to the
 * Packs label instead of a card of its own.
 */
export default function StepExtras({
  boatExtras,
  selectedExtras,
  selectedPack,
  extrasInPack,
  totalExtrasPrice,
  handlePackSelect,
  handleExtraToggle,
  calculatePackSavings,
  iconMap,
  isSpanishLang,
  language,
  t,
}: StepExtrasProps) {
  const copy = t.booking.extrasSection;
  const boatExtraNames = new Set(boatExtras.map(e => e.name));
  const availablePacks = EXTRA_PACKS.filter(pack =>
    pack.extras.every(name => boatExtraNames.has(name))
  );

  return (
    <div className="space-y-4 sm:space-y-6 [@media(max-height:700px)]:!space-y-2.5">
      <StepHeader
        title={t.bookingWizard?.steps?.upgradeYourDay || "Mejora tu día"}
        text={copy.title}
      />

      {availablePacks.length > 0 && (
        <section aria-label={copy.packs}>
          <div className="mb-2 flex items-center justify-between gap-3 [@media(max-height:700px)]:mb-1">
            <p className={LABEL}>{copy.packs}</p>
            <button
              type="button"
              aria-pressed={!selectedPack}
              onClick={() => handlePackSelect("")}
              className={cn(pill(!selectedPack), "px-4")}
            >
              {copy.noPack}
            </button>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2">
            {availablePacks.map(pack => {
              const selected = selectedPack === pack.id;
              const savings = calculatePackSavings(pack.id);
              const PackIcon = iconMap[pack.icon] || Package;
              return (
                <button
                  key={pack.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handlePackSelect(pack.id)}
                  className={cn(
                    choice(selected),
                    "flex items-center gap-3 p-4 [@media(max-height:700px)]:py-2"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-full [@media(max-height:700px)]:hidden",
                      selected
                        ? "bg-cta text-primary-foreground dark:text-background"
                        : "bg-background text-foreground"
                    )}
                  >
                    <PackIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold leading-tight text-foreground">
                      {isSpanishLang ? pack.name : pack.nameEN}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">
                      {pack.extras.map(e => translateExtraName(e, language)).join(", ")}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="flex items-baseline justify-end gap-1.5">
                      {savings > 0 && (
                        <s className="text-xs font-normal tabular-nums text-muted-foreground">
                          {formatSavings(pack.price + savings)}&euro;
                        </s>
                      )}
                      <span className="font-heading text-lg font-semibold leading-none tabular-nums text-foreground">
                        {pack.price}&euro;
                      </span>
                    </span>
                    {savings > 0 && (
                      <span className="mt-1 block text-xs font-medium leading-none tabular-nums text-success">
                        {copy.savings} {formatSavings(savings)}&euro;
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {boatExtras.length > 0 && (
        <section aria-label={copy.individual}>
          <div className="mb-2 flex items-center justify-between gap-3 [@media(max-height:700px)]:mb-1">
            <p className={LABEL}>{copy.individual}</p>
            {totalExtrasPrice > 0 && (
              <span className="text-sm font-semibold tabular-nums text-foreground">
                +{totalExtrasPrice}&euro;
              </span>
            )}
          </div>
          <div className="grid gap-2 [@media(max-height:700px)]:gap-1.5 sm:grid-cols-2">
            {boatExtras.map(extra => {
              const included = extrasInPack.has(extra.name);
              const checked = selectedExtras.includes(extra.name);
              const on = checked || included;
              const ExtraIcon = iconMap[extra.icon] || Package;
              return (
                <button
                  key={extra.name}
                  type="button"
                  aria-pressed={on}
                  disabled={included}
                  onClick={() => handleExtraToggle(extra.name)}
                  className={cn(
                    pill(checked && !included),
                    "min-h-12 [@media(max-height:700px)]:min-h-11 w-full gap-2.5 px-4 text-left",
                    included && "cursor-default bg-cielo"
                  )}
                >
                  {on ? (
                    <Check
                      className="draw-check h-4 w-4 shrink-0"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  ) : (
                    <ExtraIcon className="h-4 w-4 shrink-0" />
                  )}
                  <span>{translateExtraName(extra.name, language)}</span>
                  <span
                    className={cn("ml-auto shrink-0 tabular-nums", !on && "text-muted-foreground")}
                  >
                    {included ? copy.included.toLowerCase() : extra.price}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
