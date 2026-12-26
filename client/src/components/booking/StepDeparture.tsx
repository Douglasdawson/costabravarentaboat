import { Loader2 } from "lucide-react";
import { isBestValueSeasonForLongDuration } from "@shared/pricing";
import { translateBoatText } from "@shared/boatTextTranslations";
import { cn } from "@/lib/utils";
import { LABEL, StepHeader, choice, pill } from "@/components/booking/kit";
import { BOOKED_TONE } from "@/components/AvailabilityCalendar";
import { formatBookingDate } from "@/utils/intl-helpers";
import type { BookingWizardProps } from "@/components/BookingWizard";

interface DurationOption {
  value: string;
  label: string;
  price?: number;
  disabled?: boolean;
  disabledReason?: string;
}

type StepDepartureProps = Pick<
  BookingWizardProps,
  | "selectedDate"
  | "selectedDuration"
  | "onDurationSelectFromUser"
  | "preferredTime"
  | "onTimeSelectFromUser"
  | "selectedBoatInfo"
  | "timeSlots"
  | "unavailableTimeSlots"
  | "tooShortTimeSlots"
  | "slotMaxDuration"
  | "selectedTimeMaxDuration"
  | "isAvailabilityLoading"
  | "preSelectedBoatId"
  | "onGoToStep"
  | "language"
  | "showFieldError"
  | "getFieldError"
  | "handleBlur"
  | "t"
> & {
  durationOptions: DurationOption[];
  maxCapacity: number;
};

const ACTION_PILL =
  "inline-flex min-h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:outline-none";
const ACTION_PRIMARY = `${ACTION_PILL} bg-cta text-primary-foreground hover:bg-cta/90 dark:text-background`;
const ACTION_SECONDARY = `${ACTION_PILL} border border-foreground/30 text-foreground hover:bg-foreground/[0.06]`;

/**
 * Step 3, "Salida y duración" (desktop and mobile share it): the start time is a grid of time pills (one tap
 * instead of opening a native select) and each duration is a pill with its price. Durations that do not fit the
 * chosen start time are removed, never shown struck through.
 */
export default function StepDeparture({
  selectedDate,
  selectedDuration,
  onDurationSelectFromUser,
  preferredTime,
  onTimeSelectFromUser,
  selectedBoatInfo,
  durationOptions,
  maxCapacity,
  timeSlots,
  unavailableTimeSlots,
  tooShortTimeSlots,
  slotMaxDuration,
  selectedTimeMaxDuration,
  isAvailabilityLoading,
  preSelectedBoatId,
  onGoToStep,
  language,
  showFieldError,
  getFieldError,
  handleBlur,
  t,
}: StepDepartureProps) {
  const noSlotsAvailable =
    !isAvailabilityLoading &&
    timeSlots.length > 0 &&
    timeSlots.every(time => unavailableTimeSlots.has(time) || tooShortTimeSlots.has(time));

  // "Best value" only in true low season: in peak, shorter slots sell on their own and turnover wins.
  const enabledWithPrice = durationOptions.filter(o => !o.disabled && o.price);
  const allowBestValue = isBestValueSeasonForLongDuration(
    selectedDate ? new Date(`${selectedDate}T12:00:00`) : null
  );
  const bestValueId =
    allowBestValue && enabledWithPrice.length > 1
      ? enabledWithPrice.reduce((best, dur) =>
          dur.price! / parseFloat(dur.value) < best.price! / parseFloat(best.value) ? dur : best
        ).value
      : null;

  const bookable = durationOptions.filter(opt => {
    const hours = parseInt(opt.value.replace("h", ""));
    const exceedsMax = selectedTimeMaxDuration !== null && hours > selectedTimeMaxDuration;
    return !exceedsMax && !opt.disabled;
  });

  const timeSuffix = t.booking.timeSuffix ?? "h";
  const timeError = showFieldError("time");

  return (
    <div className="space-y-4 sm:space-y-6 [@media(max-height:800px)]:!space-y-4">
      <StepHeader
        title={t.bookingWizard?.steps?.departureDuration || "Salida y duración"}
        text={
          selectedBoatInfo
            ? (t.endowment?.yourTripIn || "Tu viaje en {boat}").replace(
                "{boat}",
                translateBoatText(selectedBoatInfo.name, language)
              )
            : t.wizard.howLongHowMany
        }
      />

      {noSlotsAvailable && (
        <div role="alert" className="space-y-4 rounded-[20px] bg-muted p-5">
          <div className="flex items-center gap-4">
            {/* The day itself, crossed out: the state reads before the sentence does. */}
            <div
              aria-hidden="true"
              className={cn(
                "relative flex size-16 shrink-0 flex-col items-center justify-center overflow-hidden rounded-[calc(1.5rem*var(--rs,1)_-_17px)] border",
                BOOKED_TONE
              )}
            >
              <span className="text-xs font-medium leading-none">
                {formatBookingDate(selectedDate, language, { month: "short" }).replace(/\.$/, "")}
              </span>
              <span className="mt-1 font-heading text-2xl font-semibold leading-none tabular-nums">
                {formatBookingDate(selectedDate, language, { day: "numeric" })}
              </span>
              <span className="absolute left-1.5 right-1.5 top-1/2 h-0.5 -rotate-[35deg] rounded-full bg-current opacity-40" />
            </div>
            <p className="min-w-0 text-sm font-medium leading-snug text-foreground text-pretty">
              {(
                t.bookingWizard?.hints?.boatNotAvailableForDate ??
                "Sin disponibilidad para {date}. Mira otro día o cambia de barco."
              ).replace("{date}", formatBookingDate(selectedDate, language))}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onGoToStep(1)} className={ACTION_PRIMARY}>
              {t.bookingWizard?.boatStatus?.changeDate ?? "Cambiar fecha"}
            </button>
            {!preSelectedBoatId && (
              <button type="button" onClick={() => onGoToStep(2)} className={ACTION_SECONDARY}>
                {t.bookingWizard?.boatStatus?.seeOtherBoat ?? "Ver otro barco"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Time first: the chosen start time decides which durations still fit. */}
      {!noSlotsAvailable && (
        <>
          <div id="field-time">
            <p
              id="departure-time-label"
              className="mb-2 flex items-center gap-2 text-sm font-medium"
            >
              <span>{t.wizard.departureTime}</span>
              {isAvailabilityLoading && (
                <span className="inline-flex items-center gap-1 text-xs font-normal">
                  <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                  {t.bookingWizard?.slotConflict?.checking ?? "Comprobando disponibilidad…"}
                </span>
              )}
            </p>
            <div
              role="radiogroup"
              aria-labelledby="departure-time-label"
              aria-required="true"
              aria-busy={isAvailabilityLoading ? "true" : "false"}
              aria-invalid={timeError ? "true" : "false"}
              aria-describedby={timeError ? "error-departure-time" : undefined}
              className={cn(
                // Phones: one swipeable row (a 19-slot grid would push the step past the viewport); desktop: wrapping grid.
                "-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(68px,1fr))] sm:overflow-visible sm:px-0",
                timeError &&
                  "rounded-[20px] ring-2 ring-destructive ring-offset-4 ring-offset-background"
              )}
            >
              {timeSlots.map(time => {
                const isUnavailable = unavailableTimeSlots.has(time);
                const isTooShort = !isUnavailable && tooShortTimeSlots.has(time);
                const maxDur = slotMaxDuration.get(time);
                const selected = preferredTime === time;
                const note = isUnavailable
                  ? (t.booking.timeSlotReservedSuffix ?? " · Reservado")
                  : isTooShort && maxDur != null
                    ? (t.booking.timeSlotMaxDurationSuffix ?? " · solo {n}h").replace(
                        "{n}",
                        String(maxDur)
                      )
                    : "";
                return (
                  <button
                    key={time}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`${time}${timeSuffix}${note}`}
                    title={note ? note.replace(/^\s*·\s*/, "") : undefined}
                    disabled={isUnavailable || isTooShort}
                    onClick={() => onTimeSelectFromUser(time)}
                    onBlur={() => handleBlur("time")}
                    className={cn(
                      pill(selected),
                      "min-w-[72px] shrink-0 snap-start justify-center px-2 tabular-nums sm:min-w-0",
                      (isUnavailable || isTooShort) &&
                        "cursor-not-allowed text-muted-foreground opacity-60 [@media(hover:hover)]:hover:bg-muted",
                      isUnavailable && "line-through"
                    )}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            {timeError && (
              <p id="error-departure-time" className="mt-2 text-xs text-destructive">
                {getFieldError("time")}
              </p>
            )}
          </div>

          <div id="field-duration">
            <p className={cn(LABEL, "mb-2")}>{t.wizard.duration}</p>
            <div role="radiogroup" aria-label={t.wizard.duration} className="grid gap-2.5">
              {bookable.map(opt => {
                const parts = opt.label.split(" - ");
                const last = parts[parts.length - 1];
                const priceText = parts.length > 1 && last.includes("€") ? last : null;
                const labelText = priceText ? parts.slice(0, -1).join(" · ") : opt.label;
                const [durationLabel, ...rest] = labelText.split(" · ");
                const descriptor = rest.length ? rest.join(" · ") : null;
                const selected = selectedDuration === opt.value;
                const badge =
                  opt.value === bestValueId
                    ? { text: t.neuro?.bestValue || "Mejor valor", tone: "text-success" }
                    : opt.value === "4h"
                      ? { text: t.wizard.mostPopular, tone: "text-muted-foreground" }
                      : null;
                const perHour = opt.price ? Math.round(opt.price / parseFloat(opt.value)) : null;
                const perPerson = opt.price
                  ? Math.ceil(opt.price / parseFloat(opt.value) / maxCapacity)
                  : null;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onDurationSelectFromUser(opt.value)}
                    className={cn(
                      choice(selected),
                      "flex min-h-[72px] items-center justify-between gap-3 px-5 py-2.5 [@media(max-height:800px)]:min-h-[60px] [@media(max-height:800px)]:py-1.5"
                    )}
                  >
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-[17px] font-semibold leading-tight text-foreground">
                          {durationLabel}
                        </span>
                        {badge && (
                          <span
                            aria-hidden="true"
                            className={cn("text-[13px] font-medium leading-none", badge.tone)}
                          >
                            {badge.text}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground tabular-nums">
                        {descriptor && (
                          <span className="[@media(max-height:620px)]:hidden">{descriptor} · </span>
                        )}
                        {perHour !== null && perPerson !== null && (
                          <>
                            {perHour}€{t.neuro?.perHour || "/hora"} · {perPerson}€/
                            {t.boats?.perPerson || "pers."}
                          </>
                        )}
                      </span>
                    </span>
                    {priceText && (
                      <span className="shrink-0 font-heading text-2xl font-semibold leading-none tabular-nums text-foreground">
                        {priceText}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {showFieldError("duration") && (
              <p id="error-departure-duration" className="mt-2 text-xs text-destructive">
                {getFieldError("duration")}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
