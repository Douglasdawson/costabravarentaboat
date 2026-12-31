import { useRef, useState } from "react";
import { Roll } from "@/components/ui/click-effects";
import { shake } from "@/lib/clickEffects";
import { useMonthSlide } from "@/hooks/useMonthSlide";
import { Minus, Plus } from "lucide-react";
import type { Locale } from "date-fns";
import { ca } from "date-fns/locale/ca";
import { de } from "date-fns/locale/de";
import { enGB } from "date-fns/locale/en-GB";
import { es } from "date-fns/locale/es";
import { fr } from "date-fns/locale/fr";
import { it } from "date-fns/locale/it";
import { nl } from "date-fns/locale/nl";
import { ru } from "date-fns/locale/ru";
import { isOperationalSeason } from "@shared/pricing";
import { cn } from "@/lib/utils";
import { FOCUS, LABEL, StepHeader } from "@/components/booking/kit";
import { Calendar } from "@/components/ui/calendar";
import { getLocaleForLanguage } from "@/utils/intl-helpers";
import type { Translations } from "@/lib/translations";

interface StepWhenWhoProps {
  selectedDate: string;
  onDateSelectFromUser: (date: string) => void;
  getLocalISODate: () => string;
  nextSaturdayISO?: string | null;
  numberOfPeople: string;
  /** Most people that can be asked for. */
  maxPeople?: number;
  setNumberOfPeople: (value: string) => void;
  showFieldError: (field: string) => boolean;
  getFieldError: (field: string) => string | undefined;
  handleBlur: (field: string) => void;
  language: string;
  t: Translations;
}

// DayPicker would otherwise render month and weekday names in English.
const DAY_PICKER_LOCALES: Record<string, Locale> = { es, en: enGB, ca, fr, de, nl, it, ru };

const PEOPLE_CAP = 12; // fleet maximum; narrowed to the boat's capacity in the next step

const toISO = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const STEP_BUTTON = cn(
  "flex size-[48px] items-center justify-center rounded-full bg-background text-foreground shadow-hundida transition-colors aria-disabled:opacity-40",
  FOCUS
);

/** Step 1: the month always in sight and the size of the group under it. Days out of season cannot be picked. */
export default function StepWhenWho({
  selectedDate,
  onDateSelectFromUser,
  getLocalISODate,
  nextSaturdayISO,
  numberOfPeople,
  maxPeople = PEOPLE_CAP,
  setNumberOfPeople,
  showFieldError,
  getFieldError,
  handleBlur,
  language,
  t,
}: StepWhenWhoProps) {
  const locale = getLocaleForLanguage(language);
  const people = parseInt(numberOfPeople || "1");

  // "sábado, 28 de noviembre": only the first letter is capitalised (CSS `capitalize` would turn "de" into "De").
  const longDate = (iso: string) => {
    const text = new Date(`${iso}T12:00:00`).toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
  };

  const [month, setMonth] = useState(() => {
    const d = new Date(`${selectedDate || nextSaturdayISO || getLocalISODate()}T00:00:00`);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const { box, leave } = useMonthSlide(
    month,
    () => true,
    dir => setMonth(m => new Date(m.getFullYear(), m.getMonth() + dir, 1))
  );

  const countRef = useRef<HTMLSpanElement>(null);
  const [limit, setLimit] = useState<"min" | "max" | null>(null);
  /** The buttons stay alive at the limits: the number says no and a line says why. */
  const refuse = (which: "min" | "max") => {
    shake(countRef.current);
    setLimit(which);
  };
  const setPeople = (next: number) => {
    setLimit(null);
    setNumberOfPeople(String(next));
    handleBlur("people");
  };

  return (
    <div className="space-y-4 sm:space-y-6 [@media(max-height:600px)]:space-y-2">
      <StepHeader
        title={t.bookingWizard?.steps?.whenWho || "Cuándo y cuántos sois"}
        text={t.bookingWizard?.hints?.pricesNextStep}
      />
      <div className="grid gap-4 [@media(max-height:600px)]:gap-2 sm:gap-6 bajo:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div id="field-date">
          <p className={cn(LABEL, "[@media(max-height:600px)]:sr-only")} aria-live="polite">
            {selectedDate ? longDate(selectedDate) : t.wizard.selectDate}
          </p>
          <div ref={box} className="relative touch-pan-y">
            <Calendar
              mode="single"
              locale={DAY_PICKER_LOCALES[language] ?? es}
              weekStartsOn={1}
              selected={selectedDate ? new Date(`${selectedDate}T00:00:00`) : undefined}
              month={month}
              onMonthChange={next => {
                leave();
                setMonth(next);
              }}
              onSelect={date => {
                if (date) onDateSelectFromUser(toISO(date));
                handleBlur("date");
              }}
              disabled={date =>
                date < new Date(`${getLocalISODate()}T00:00:00`) || !isOperationalSeason(date)
              }
              className="p-0 pt-1"
              classNames={{
                months: "w-full",
                month: "w-full space-y-1",
                caption: "relative flex h-11 items-center justify-center",
                caption_label: "font-heading text-base font-semibold first-letter:uppercase",
                nav_button: cn(
                  "flex size-11 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-cielo disabled:opacity-30",
                  FOCUS
                ),
                nav_button_previous: "absolute left-0",
                nav_button_next: "absolute right-0",
                head_row: "flex w-full",
                head_cell: "flex-1 text-[13px] font-normal text-muted-foreground",
                row: "mt-0.5 flex w-full",
                cell: "flex h-10 flex-1 [@media(max-height:600px)]:h-9 [@media(min-height:740px)]:h-11 items-center justify-center p-0 text-center sm:h-11 [@media(min-width:640px)_and_(min-height:840px)]:h-[54px]",
                day: cn(
                  "h-full w-full max-w-[72px] rounded-xl p-0 text-[15px] font-medium tabular-nums transition-colors hover:bg-cielo",
                  FOCUS
                ),
                day_selected: "!bg-cta !text-cta-foreground dark:!text-background [&]:opacity-100",
                day_today: "font-bold underline underline-offset-4",
                day_outside: "invisible",
                day_disabled: "font-normal text-muted-foreground opacity-50 hover:!bg-transparent",
              }}
            />
          </div>
          {showFieldError("date") && (
            <p id="error-date" className="mt-1.5 text-sm text-destructive">
              {getFieldError("date")}
            </p>
          )}
        </div>

        <div id="field-people" className="self-start">
          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-[20px] bg-muted py-2 pl-5 pr-2 bajo:flex-col bajo:items-stretch bajo:p-4",
              showFieldError("people") && "ring-2 ring-destructive"
            )}
          >
            <p className={LABEL}>{t.wizard.numberOfPeople}</p>
            <div className="flex shrink-0 items-center justify-between gap-1">
              <button
                type="button"
                onClick={() => (people > 1 ? setPeople(people - 1) : refuse("min"))}
                aria-disabled={people <= 1}
                aria-label={t.a11y.decreasePeople}
                className={STEP_BUTTON}
              >
                <Minus className="h-5 w-5" aria-hidden="true" />
              </button>
              <p
                className="w-12 text-center font-heading text-[26px] font-semibold leading-none tabular-nums"
                aria-live="polite"
              >
                <span ref={countRef} className="inline-block">
                  <Roll value={people} />
                </span>
              </p>
              <button
                type="button"
                onClick={() => (people < maxPeople ? setPeople(people + 1) : refuse("max"))}
                aria-disabled={people >= maxPeople}
                aria-label={t.a11y.increasePeople}
                className={STEP_BUTTON}
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p role="status" className={cn("text-sm text-muted-foreground", limit && "mt-1.5")}>
            {limit === "max" && t.a11y.maxPeople?.replace("{max}", String(maxPeople))}
            {limit === "min" && t.a11y.minPeople}
          </p>
          {showFieldError("people") && (
            <p id="error-people" className="mt-1.5 text-sm text-destructive">
              {getFieldError("people")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
