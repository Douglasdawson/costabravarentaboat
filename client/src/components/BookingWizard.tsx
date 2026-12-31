import { useState } from "react";
import { X } from "lucide-react";
import type { Boat } from "@shared/schema";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import BookingFrame from "@/components/booking/BookingFrame";
import HoldCountdown from "@/components/HoldCountdown";
import PriceSummaryBar from "@/components/PriceSummaryBar";
import BookingAside from "@/components/booking/BookingAside";
import StepWhenWho from "@/components/booking/StepWhenWho";
import StepBoat from "@/components/booking/StepBoat";
import StepDeparture from "@/components/booking/StepDeparture";
import StepExtras from "@/components/booking/StepExtras";
import StepCoverages from "@/components/booking/StepCoverages";
import StepConfirm from "@/components/booking/StepConfirm";
import { FOCUS, boatsLabel } from "@/components/booking/kit";

interface PhonePrefix {
  code: string;
  flag: string;
  country: string;
}

interface ValidatedCode {
  // "referral" = código de amigo del CRM: no descuenta, regala el Pack Premium.
  type: "gift_card" | "discount" | "referral";
  code: string;
  value?: number;
  percentage?: number;
}

interface ExtraItem {
  name: string;
  price: string;
  icon: string;
}

export interface BookingWizardProps {
  // Navigation
  currentStep: number;
  totalSteps?: number;
  skipBoatStep?: boolean;
  onNext: () => void;
  onBack: () => void;
  onGoToStep: (step: number) => void;
  // Hold countdown
  holdExpiresAt: string | null;
  holdExpired: boolean;
  onHoldExpired: () => void;
  onHoldVerify: () => void;
  // Personal data (step 3)
  firstName: string;
  setFirstName: (v: string) => void;
  lastName: string;
  setLastName: (v: string) => void;
  // P0.6: single full-name input — splits on first whitespace into first/last name.
  onFullNameChange: (v: string) => void;
  phonePrefix: string;
  setPhonePrefix: (v: string) => void;
  phoneNumber: string;
  setPhoneNumber: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  showPrefixDropdown: boolean;
  setShowPrefixDropdown: (v: boolean) => void;
  prefixSearch: string;
  setPrefixSearch: (v: string) => void;
  prefixDropdownRef: React.RefObject<HTMLDivElement>;
  filteredPrefixes: PhonePrefix[];
  selectedPrefixInfo: PhonePrefix | undefined;
  // Boat & schedule (steps 1+2)
  licenseFilter: "with" | "without";
  setLicenseFilter: (v: "with" | "without") => void;
  // Nautical license verifier (modal triggered when selecting "with licence")
  licenseVerifier: import("@/hooks/useLicenseVerifier").UseLicenseVerifierResult;
  selectedBoat: string;
  setSelectedBoat: (v: string) => void;
  selectedSecondaryBoat: string;
  setSelectedSecondaryBoat: (v: string) => void;
  selectedBoatIds: string[];
  isMultiBoat: boolean;
  selectedSecondaryBoatInfo: Boat | undefined;
  selectedDate: string;
  setSelectedDate: (v: string) => void;
  selectedDuration: string;
  setSelectedDuration: (v: string) => void;
  preferredTime: string;
  setPreferredTime: (v: string) => void;
  // Tracked setters — user-initiated changes only (auto-resets keep the plain setters).
  onDateSelectFromUser: (v: string) => void;
  onTimeSelectFromUser: (v: string) => void;
  onDurationSelectFromUser: (v: string) => void;
  numberOfPeople: string;
  setNumberOfPeople: (v: string) => void;
  filteredBoats: Boat[];
  isBoatsLoading: boolean;
  selectedBoatInfo: Boat | undefined;
  getDurationOptions: () => {
    value: string;
    label: string;
    price?: number;
    disabled?: boolean;
    disabledReason?: string;
  }[];
  getMaxCapacity: () => number;
  getLocalISODate: () => string;
  preSelectedBoatId?: string;
  timeSlots: string[];
  // Availability (real-time slot data)
  unavailableTimeSlots: Set<string>;
  tooShortTimeSlots: Set<string>;
  slotMaxDuration: Map<string, number>;
  selectedTimeMaxDuration: number | null;
  isAvailabilityLoading: boolean;
  // Extras (step 4)
  boatExtras: ExtraItem[];
  selectedExtras: string[];
  selectedPack: string | null;
  showExtras: boolean;
  setShowExtras: (v: boolean) => void;
  extrasInPack: Set<string>;
  totalExtrasPrice: number;
  /** Part of totalExtrasPrice that comes from the step 5 coverages. */
  coveragesPrice?: number;
  handlePackSelect: (packId: string) => void;
  handleExtraToggle: (extraName: string) => void;
  // Optional coverages (step 4), already resolved to the selected boat's tier
  // and translated, so mobile and desktop render identical copy and prices.
  coverages: Array<{
    key: string;
    name: string;
    desc: string;
    price: number;
    on: boolean;
    toggle: () => void;
  }>;
  weatherGuarantee: boolean;
  reducedDeposit: boolean;
  /** Deposit left once the reduced-deposit cover is contracted. */
  reducedDepositAmount: number;
  // Discount code (step 4)
  showCodeSection: boolean;
  setShowCodeSection: (v: boolean) => void;
  codeInput: string;
  setCodeInput: (v: string) => void;
  isValidatingCode: boolean;
  validatedCode: ValidatedCode | null;
  codeError: string;
  handleValidateCode: () => void;
  handleRemoveCode: () => void;
  getCodeDiscount: () => number;
  // Price & submit
  getBookingPrice: () => number | null;
  handleBookingSearch: () => Promise<void>;
  // Close the modal from inside the wizard (header X button).
  onClose?: () => void;
  // P1.10: sessionStorage restoration banner
  restoredFromStorage: boolean;
  onDismissRestoreBanner: (startOver: boolean) => void;
  // P1.9: slot conflict on step 4 (preferred time taken between selection
  // and submit). Banner offers nearby alternatives.
  slotConflict: {
    alternatives: { time: string; maxDuration: number }[];
    checkedAt: number;
  } | null;
  onPickAlternativeSlot: (time: string) => void;
  onChangeDateFromConflict: () => void;
  // RGPD consent
  privacyConsent: boolean;
  setPrivacyConsent: (v: boolean) => void;
  // Validation
  showFieldError: (field: string) => boolean;
  getFieldError: (field: string) => string;
  handleBlur: (field: string) => void;
  // i18n
  t: Translations;
  isSpanishLang: boolean;
  language: string;
  // Icon map
  iconMap: Record<string, React.ComponentType<{ className?: string }>>;
  calculatePackSavings: (packId: string) => number;
  // Smart defaults
  nextSaturdayISO: string;
}

/** The boat request: six steps inside the shared frame. */
export default function BookingWizard(props: BookingWizardProps) {
  const { currentStep, onNext, onBack, handleBookingSearch, t } = props;
  // Number of steps comes from the widget (single source of truth).
  const totalSteps = props.totalSteps ?? 6;
  const isLastStep = currentStep === totalSteps;
  // Coverages step with nothing ticked: say out loud that skipping is fine.
  const skipsCoverages = currentStep === totalSteps - 1 && !props.coverages?.some(c => c.on);
  const nextLabel = (skipsCoverages && t.booking.coverages.noneCta) || t.booking.next;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const busy = isSubmitting || props.isValidatingCode;
  const steps = t.bookingWizard?.steps;
  const stepLabels = [
    steps?.whenWhoShort || steps?.whenWho || "Cuándo",
    steps?.yourBoat || t.wizard.stepBoat,
    steps?.departureDuration || t.wizard.stepTrip,
    steps?.upgradeYourDay || "Mejora tu día",
    steps?.coverages || "Garantías",
    steps?.yourDetails || t.wizard.stepConfirm,
  ];
  const price = props.getBookingPrice();

  return (
    <BookingFrame
      currentStep={currentStep}
      stepLabels={stepLabels}
      lockedStep={props.preSelectedBoatId ? 2 : undefined}
      onGoToStep={props.onGoToStep}
      onNext={onNext}
      onBack={onBack}
      onClose={props.onClose}
      nextLabel={nextLabel}
      onSend={async () => {
        setIsSubmitting(true);
        await handleBookingSearch();
        setIsSubmitting(false);
      }}
      busy={busy}
      t={t}
      banner={
        <>
          {/* P1.10: sessionStorage restore banner */}
          {props.restoredFromStorage && (
            <div className="mx-5 mb-2 mt-2 flex shrink-0 items-center gap-2 rounded-[20px] bg-cielo pl-4 text-sm leading-tight sm:mx-8">
              <span className="min-w-0 flex-1 py-2">
                {t.bookingWizard?.restoreBanner?.message ?? "Continuamos donde lo dejaste"}
              </span>
              <button
                type="button"
                onClick={() => props.onDismissRestoreBanner(true)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full font-semibold underline underline-offset-4",
                  FOCUS
                )}
              >
                {t.bookingWizard?.restoreBanner?.startOver ?? "Empezar nuevo"}
              </button>
              <button
                type="button"
                onClick={() => props.onDismissRestoreBanner(false)}
                aria-label={t.booking.close ?? "Cerrar"}
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full",
                  FOCUS
                )}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
          {props.holdExpiresAt && isLastStep && (
            <div className="shrink-0 px-5 pt-2 sm:px-8">
              <HoldCountdown
                expiresAt={props.holdExpiresAt}
                onExpired={props.onHoldExpired}
                softExpiry
                onVerify={props.onHoldVerify}
              />
            </div>
          )}
        </>
      }
      summary={
        currentStep >= 2 &&
        price !== null &&
        props.selectedBoatInfo &&
        props.selectedDuration && (
          <PriceSummaryBar
            boatName={boatsLabel(
              props.selectedBoatInfo,
              props.selectedSecondaryBoat,
              props.filteredBoats,
              props.language
            )}
            duration={props.selectedDuration}
            basePrice={price}
            extrasPrice={props.totalExtrasPrice}
            coveragesPrice={props.coveragesPrice}
            coveragesLabel={t.booking.coverages.title}
            discount={props.getCodeDiscount()}
            discountLabel={
              props.validatedCode?.percentage
                ? `${props.validatedCode.code} (${props.validatedCode.percentage}%)`
                : undefined
            }
            t={t}
          />
        )
      }
      aside={<BookingAside {...props} />}
    >
      {currentStep === 1 && <StepWhenWho {...props} />}
      {currentStep === 2 && <StepBoat {...props} />}
      {currentStep === 3 && (
        <StepDeparture
          {...props}
          durationOptions={props.getDurationOptions()}
          maxCapacity={props.getMaxCapacity()}
        />
      )}
      {currentStep === 4 && <StepExtras {...props} />}
      {currentStep === 5 && (
        <StepCoverages
          coverages={props.coverages}
          weatherPrice={props.coverages.find(c => c.key === "weather")?.price}
          t={t}
        />
      )}
      {currentStep === 6 && <StepConfirm {...props} />}
    </BookingFrame>
  );
}
