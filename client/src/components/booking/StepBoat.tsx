import { Check, Users } from "lucide-react";
import type { Boat } from "@shared/schema";
import { getBoatCatalogMinPrice } from "@shared/pricing";
import { isCaptainedBoat } from "@shared/boatData";
import { isLicenseFreeEraActive } from "@shared/constants";
import { translateBoatText } from "@shared/boatTextTranslations";
import { getLocaleForLanguage } from "@/utils/intl-helpers";
import { cn } from "@/lib/utils";
import { StepHeader, boatPhoto, choice } from "@/components/booking/kit";
import { useFleetAvailabilityForDate, type DayStatus } from "@/hooks/useFleetAvailabilityForDate";
import { PARTIAL_TONE, BOOKED_TONE } from "@/components/AvailabilityCalendar";
import { MultiBoatCombinations } from "@/components/booking-form/MultiBoatCombinations";
import LicenseVerifierDisclosure from "@/components/booking/LicenseVerifierDisclosure";
import type { Translations } from "@/lib/translations";
import type { BookingWizardProps } from "@/components/BookingWizard";

type StepBoatProps = Pick<
  BookingWizardProps,
  | "licenseFilter"
  | "setLicenseFilter"
  | "licenseVerifier"
  | "selectedBoat"
  | "setSelectedBoat"
  | "selectedSecondaryBoat"
  | "setSelectedSecondaryBoat"
  | "filteredBoats"
  | "isBoatsLoading"
  | "preSelectedBoatId"
  | "selectedDate"
  | "numberOfPeople"
  | "showFieldError"
  | "getFieldError"
  | "t"
  | "language"
>;

function LicenseSwitch({
  value,
  onChange,
  t,
}: {
  value: "with" | "without";
  onChange: (v: "with" | "without") => void;
  t: Translations;
}) {
  const options: Array<["without" | "with", string]> = [
    ["without", t.wizard.withoutLicense],
    ["with", t.wizard.withLicense],
  ];
  return (
    <div
      role="radiogroup"
      aria-label={t.a11y.filterByLicense}
      className="flex w-full max-w-sm rounded-full bg-muted p-1"
    >
      {options.map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          onClick={() => onChange(key)}
          className={cn(
            "min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-cta focus-visible:outline-none",
            value === key
              ? "bg-background text-foreground shadow-hundida"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function BoatOption({
  boat,
  selected,
  fitsCapacity,
  dayStatus,
  onSelect,
  t,
  language,
}: {
  boat: Boat;
  selected: boolean;
  fitsCapacity: boolean;
  dayStatus?: DayStatus;
  onSelect: () => void;
  t: Translations;
  language: string;
}) {
  // "desde X€" is the catalog floor (cheapest active price of any season/duration), not tied to the chosen date.
  const price = getBoatCatalogMinPrice(boat.pricing);
  const engine = boat.specifications?.engine;
  const busy = dayStatus && dayStatus !== "available";
  // Who drives it is the question the customer is really answering at this step.
  const pilot = isCaptainedBoat(boat.id)
    ? t.bookingWizard?.boatReq?.captained
    : boat.requiresLicense
      ? t.bookingWizard?.boatReq?.licensed
      : undefined;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={fitsCapacity ? onSelect : undefined}
      disabled={!fitsCapacity}
      className={cn(
        choice(selected, !fitsCapacity),
        "flex w-full min-w-0 items-center gap-3 p-2 pr-3 sm:pr-4"
      )}
    >
      <span className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[14px] bg-muted sm:h-[96px] sm:w-[128px] [@media(max-height:700px)]:h-[68px] [@media(max-height:700px)]:w-[76px]">
        <img
          src={boatPhoto(boat)}
          alt=""
          loading="lazy"
          decoding="async"
          width={256}
          height={192}
          className="h-full w-full object-cover"
        />
        {selected && (
          <span
            aria-hidden="true"
            className="absolute left-1 top-1 flex size-6 items-center justify-center rounded-full bg-cta text-primary-foreground dark:text-background"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
        )}
      </span>

      {/* Name first, then who can drive it (the question this step answers), then the facts as one quiet line.
          On a phone the price goes below: beside them, neither line fits. */}
      <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
        <span className="block min-w-0 sm:flex-1">
          <span className="line-clamp-2 block font-heading text-[17px] font-semibold leading-tight text-foreground">
            {translateBoatText(boat.name, language)}
          </span>
          {pilot && (
            <span className="mt-1 block text-[13px] leading-snug text-foreground">{pilot}</span>
          )}
          <span className="mt-0.5 flex items-start gap-1.5 text-[13px] leading-snug text-muted-foreground">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {boat.capacity} {t.boats.people}
              {engine ? ` · ${engine}` : ""}
            </span>
          </span>
          {busy && (
            <span
              className={cn(
                "mt-1.5 inline-block rounded-full border px-2 py-0.5 text-xs font-medium",
                dayStatus === "partial" ? PARTIAL_TONE : BOOKED_TONE
              )}
            >
              {dayStatus === "partial"
                ? (t.bookingWizard?.boatStatus?.partial ?? "Pocas horas libres")
                : (t.bookingWizard?.boatStatus?.booked ?? "Completo ese día")}
            </span>
          )}
        </span>

        {price !== null && (
          <span className="mt-1.5 flex items-baseline gap-1.5 leading-none sm:mt-0 sm:block sm:shrink-0 sm:text-right">
            <span className="text-xs text-muted-foreground sm:block">{t.boats.from}</span>
            <span className="font-heading text-xl font-semibold leading-none tabular-nums text-foreground sm:mt-1 sm:block">
              {price}&euro;
            </span>
          </span>
        )}
      </span>
    </button>
  );
}

/**
 * Step 2, "Barco" (desktop and mobile share it): photo rows instead of a bare radio list, a pill switch for
 * the licence filter, and a sub-line that restates the date and group the boats were filtered for.
 */
export default function StepBoat({
  licenseFilter,
  setLicenseFilter,
  licenseVerifier,
  selectedBoat,
  setSelectedBoat,
  selectedSecondaryBoat,
  setSelectedSecondaryBoat,
  filteredBoats,
  isBoatsLoading,
  preSelectedBoatId,
  selectedDate,
  numberOfPeople,
  showFieldError,
  getFieldError,
  t,
  language,
}: StepBoatProps) {
  const people = parseInt(numberOfPeople || "1");
  const maxSingleCapacity = filteredBoats.reduce((max, b) => Math.max(max, b.capacity), 0);
  const needsMultiBoat = people > maxSingleCapacity && filteredBoats.length >= 2;
  // One request for the whole list so busy boats show up BEFORE the pick, not two steps later.
  const { boats: fleetAvailability } = useFleetAvailabilityForDate(selectedDate || undefined);

  const dateText = selectedDate
    ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString(getLocaleForLanguage(language), {
        day: "numeric",
        month: "long",
      })
    : "";
  const subtitle = needsMultiBoat
    ? (t.bookingWizard?.multiBoat?.subtitle || "Para {n} personas necesitamos 2 barcos").replace(
        "{n}",
        String(people)
      )
    : [dateText, `${people} ${t.boats.people}`].filter(Boolean).join(" · ");
  const showLicenseFilter = !preSelectedBoatId && isLicenseFreeEraActive();

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader
        title={
          needsMultiBoat
            ? t.bookingWizard?.multiBoat?.title || "Vuestros barcos"
            : t.wizard.chooseYourBoat
        }
        text={subtitle}
      />

      {showLicenseFilter && (
        <div>
          <p className="mb-2 text-sm font-medium">{t.wizard.haveNauticalLicense}</p>
          <LicenseSwitch value={licenseFilter} onChange={setLicenseFilter} t={t} />
        </div>
      )}

      {needsMultiBoat ? (
        <MultiBoatCombinations
          filteredBoats={filteredBoats}
          peopleNum={people}
          selectedDate={selectedDate}
          selectedBoat={selectedBoat}
          selectedSecondaryBoat={selectedSecondaryBoat}
          onSelect={(primary, secondary) => {
            setSelectedBoat(primary);
            setSelectedSecondaryBoat(secondary);
          }}
          t={t}
        />
      ) : (
        <div>
          {isBoatsLoading ? (
            <div className="grid gap-2.5" aria-hidden="true">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="h-[100px] animate-pulse rounded-[20px] bg-muted motion-reduce:animate-none"
                />
              ))}
            </div>
          ) : (
            <div role="radiogroup" aria-label={t.wizard.selectABoat} className="grid gap-2.5">
              {filteredBoats.map(boat => (
                <BoatOption
                  key={boat.id}
                  boat={boat}
                  selected={selectedBoat === boat.id}
                  fitsCapacity={boat.capacity >= people}
                  dayStatus={fleetAvailability?.[boat.id]?.status}
                  onSelect={() => setSelectedBoat(boat.id)}
                  t={t}
                  language={language}
                />
              ))}
            </div>
          )}
          {showFieldError("boat") && (
            <p className="mt-2 text-sm text-destructive">{getFieldError("boat")}</p>
          )}
        </div>
      )}

      {/* Optional help, after the choice that is the task of this step. A skippered boat
          needs no title, so the check is pointless once one is picked. */}
      {!preSelectedBoatId &&
        licenseFilter === "with" &&
        !(selectedBoat && isCaptainedBoat(selectedBoat)) && (
          <LicenseVerifierDisclosure
            verifier={licenseVerifier}
            onSwitchToUnlicensed={
              isLicenseFreeEraActive()
                ? () => {
                    setLicenseFilter("without");
                    setSelectedBoat("");
                    licenseVerifier.dismiss();
                  }
                : undefined
            }
          />
        )}
    </div>
  );
}
