import { floodWhatsApp } from "@/lib/clickEffects";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, X } from "lucide-react";
import type { Boat } from "@shared/schema";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { PillButton } from "@/components/ui/pill-button";
import BookingProgressBar from "@/components/BookingProgressBar";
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

/**
 * The booking window, one layout for every screen: progress, the step, and the buttons. From `lg` a side summary with
 * the running total stands next to the first five steps; below that the total sits over the buttons.
 */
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // A new step starts at its top, with the focus on its title so a screen reader announces it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    scrollRef.current?.querySelector("h2")?.focus({ preventScroll: true });
  }, [currentStep]);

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

  // Steps come in from the side they are on: next from the right, back from the left.
  const trail = useRef({ now: currentStep, backwards: false });
  if (trail.current.now !== currentStep) {
    trail.current = { now: currentStep, backwards: currentStep < trail.current.now };
  }
  const { backwards } = trail.current;

  const sendRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (busy && sendRef.current) floodWhatsApp(sendRef.current);
  }, [busy]);

  return (
    <div className="flex h-full min-h-0" role="form" aria-label={t.a11y.bookingForm}>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-start gap-3 px-5 pb-1 pt-4 sm:px-8 sm:pt-6 bajo:!pt-2">
          <div className="min-w-0 flex-1 pt-1">
            <BookingProgressBar
              currentStep={currentStep}
              stepLabels={stepLabels}
              of={t.a11y.stepOf}
              onGoToStep={props.onGoToStep}
              lockedStep={props.preSelectedBoatId ? 2 : undefined}
            />
          </div>
          {props.onClose && (
            <button
              type="button"
              onClick={props.onClose}
              aria-label={t.booking.close ?? "Cerrar"}
              className={cn(
                "-mr-1.5 flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-cielo sm:-mr-2",
                FOCUS
              )}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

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

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-5 pb-5 pt-3 sm:px-8 sm:pt-5 [@media(max-height:700px)]:pb-3 [@media(max-height:700px)]:pt-1 bajo:!pt-1"
        >
          <div key={currentStep} className={cn("booking-step", backwards && "is-back")}>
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
          </div>
        </div>

        <div className="shrink-0 border-t border-border px-5 pb-4 pt-2 sm:px-8 sm:pb-6 sm:pt-4 bajo:flex bajo:items-center bajo:justify-end bajo:gap-5 bajo:!py-2">
          {currentStep >= 2 &&
            price !== null &&
            props.selectedBoatInfo &&
            props.selectedDuration && (
              <div
                className={cn("bajo:min-w-0 bajo:flex-1", isLastStep ? "md:hidden" : "lg:hidden")}
              >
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
              </div>
            )}
          <div className="flex items-center gap-2.5 pt-1 sm:justify-between">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={onBack}
                aria-label={`${t.booking.back}: ${t.a11y.goBackToStep} (${currentStep - 1} ${t.a11y.stepOf} ${totalSteps})`}
                className={cn(
                  "flex size-[52px] shrink-0 items-center justify-center rounded-full border border-foreground/30 text-foreground transition-colors hover:bg-foreground/[0.06]",
                  FOCUS
                )}
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            {!isLastStep ? (
              <PillButton
                onClick={onNext}
                aria-label={`${nextLabel}: ${t.a11y.continueToStep} (${currentStep + 1} ${t.a11y.stepOf} ${totalSteps})`}
                className="min-w-0 flex-1 max-sm:max-w-none sm:ml-auto sm:min-w-[240px] sm:flex-none"
              >
                {nextLabel}
              </PillButton>
            ) : (
              <>
                <p className="hidden min-w-0 flex-1 text-[13px] leading-snug text-muted-foreground sm:block">
                  {t.bookingWizard?.hints?.submitReassurance ||
                    "Te respondemos en menos de 2 horas. Sin pago online, sin compromiso."}
                </p>
                <button
                  ref={sendRef}
                  type="button"
                  onClick={async () => {
                    setIsSubmitting(true);
                    await handleBookingSearch();
                    setIsSubmitting(false);
                  }}
                  disabled={busy}
                  className={cn(
                    "flex min-h-[52px] min-w-0 flex-1 items-center gap-3 rounded-full bg-whatsapp py-2 pl-5 pr-5 text-left text-base font-semibold leading-tight text-[hsl(240_53%_11%)] max-[359px]:pl-4 max-[359px]:text-[15px] transition-transform disabled:cursor-default motion-reduce:transition-none sm:flex-none",
                    FOCUS
                  )}
                >
                  <SiWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1">{t.booking.sendBookingRequest}</span>
                  {busy ? (
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowRight
                      className="h-5 w-5 shrink-0 max-[359px]:hidden"
                      aria-hidden="true"
                    />
                  )}
                </button>
                <span role="status" aria-live="polite" className="sr-only">
                  {busy ? (t.a11y.sendingBooking ?? "") : ""}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      {!isLastStep && <BookingAside {...props} />}
    </div>
  );
}
