import { Roll } from "@/components/ui/click-effects";
import { CheckCircle } from "lucide-react";
import type { Translations } from "@/lib/translations";
import type { BookingWizardProps } from "@/components/BookingWizard";
import { formatBookingDate } from "@/utils/intl-helpers";
import { FOCUS, boatsLabel, boatPhoto, scheduleLabel } from "@/components/booking/kit";
import { cn } from "@/lib/utils";

interface SummaryAsideProps {
  /** Default: the summary of a booking, with what every booking includes. */
  title?: string;
  lines?: string[];
  note?: string;
  image: string;
  rows: Array<{ step: number; label: string; value: string }>;
  total: number | null;
  currentStep: number;
  lockedStep?: number;
  onGoToStep: (step: number) => void;
  t: Translations;
}

/** From `lg`: what has been chosen so far and the running total, next to every step but the last (which has its own). */
export function SummaryAside({
  t,
  title = t.reviewSummary?.title || "Resumen de tu reserva",
  lines = [t.bookingTrust?.insuranceIncluded, t.bookingTrust?.replyTime].filter(
    (line): line is string => !!line
  ),
  note = t.bookingWizard?.hints?.noOnlinePayment,
  image,
  rows,
  total,
  currentStep,
  lockedStep,
  onGoToStep,
}: SummaryAsideProps) {
  return (
    <section aria-label={title} className="hidden w-[320px] shrink-0 flex-col bg-cielo p-3 lg:flex">
      <img
        key={image}
        src={image}
        alt=""
        width={600}
        height={400}
        className="booking-step h-[190px] w-full rounded-[14px] object-cover [@media(max-height:760px)]:h-[130px]"
      />
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="font-heading text-lg font-semibold tracking-[-0.01em]">{title}</h3>
        <dl className="mt-3">
          {rows
            .filter(r => r.value)
            .map(r => (
              <div
                key={r.label}
                className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-2.5 text-sm"
              >
                <dt className="shrink-0 first-letter:uppercase">{r.label}</dt>
                <dd className="min-w-0 text-right font-semibold">
                  {r.step < currentStep && r.step !== lockedStep ? (
                    <button
                      type="button"
                      onClick={() => onGoToStep(r.step)}
                      title={t.reviewSummary?.modifyShort}
                      className={cn(
                        "rounded-sm text-right font-semibold underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground",
                        FOCUS
                      )}
                    >
                      {r.value}
                    </button>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
        </dl>
        <div className="mt-auto pt-5">
          {total !== null ? (
            <p className="flex items-baseline justify-between gap-3" aria-live="polite">
              <span className="text-sm">{t.priceSummary?.total || "Total"}</span>
              <span className="font-heading text-[34px] font-semibold leading-none tabular-nums">
                <Roll value={`${total}€`} />
              </span>
            </p>
          ) : (
            <ul className="space-y-2 text-sm">
              {lines.map(line => (
                <li key={line} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          )}
          {note && <p className="mt-3 text-[13px] leading-snug">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/** The side summary of a boat request. */
export default function BookingAside(props: BookingWizardProps) {
  const { t, language, currentStep, selectedBoatInfo: boat } = props;
  const price = props.getBookingPrice();
  const total = price === null ? null : price + props.totalExtrasPrice - props.getCodeDiscount();
  const rows: Array<{ step: number; label: string; value: string }> = [
    {
      step: 1,
      label: t.booking.date,
      value: props.selectedDate ? formatBookingDate(props.selectedDate, language) : "",
    },
    { step: 1, label: t.booking.people, value: props.numberOfPeople },
    {
      step: 2,
      label: t.booking.boat,
      value: boat
        ? boatsLabel(boat, props.selectedSecondaryBoat, props.filteredBoats, language)
        : "",
    },
    {
      step: 3,
      label: t.reviewSummary?.schedule || "Horario",
      value:
        currentStep >= 3 && props.selectedDuration
          ? scheduleLabel(props.preferredTime, props.selectedDuration)
          : "",
    },
  ];

  return (
    <SummaryAside
      image={boat ? boatPhoto(boat) : "/images/alquiler-barco-brava-familia-cala-costa-brava.webp"}
      rows={rows}
      total={boat && props.selectedDuration ? total : null}
      currentStep={currentStep}
      lockedStep={props.preSelectedBoatId ? 2 : undefined}
      onGoToStep={props.onGoToStep}
      t={t}
    />
  );
}
