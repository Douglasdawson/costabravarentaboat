import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Loader2, X } from "lucide-react";
import { floodWhatsApp } from "@/lib/clickEffects";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { SendContent, type SendState } from "@/components/ui/click-effects";
import { PillButton } from "@/components/ui/pill-button";
import BookingProgressBar from "@/components/BookingProgressBar";
import { FOCUS } from "@/components/booking/kit";

interface BookingFrameProps {
  currentStep: number;
  /** One per step: the last one sends. */
  stepLabels: string[];
  /** Step that was skipped: it cannot be gone back to from here. */
  lockedStep?: number;
  onGoToStep: (step: number) => void;
  onNext: () => void;
  onBack: () => void;
  onClose?: () => void;
  nextLabel: string;
  onSend: () => void;
  busy: boolean;
  /** Forms that are not sent by WhatsApp: their own last button, and the line next to it. */
  send?: { label: string; sending: string; state: SendState; note?: string };
  /** What the form is, for a screen reader. */
  label?: string;
  /** Inside a page instead of the window: it grows with the step and the page scrolls. */
  inPage?: boolean;
  /** Notices between the progress and the step. */
  banner?: ReactNode;
  /** Running total over the buttons, below `lg`. */
  summary?: ReactNode;
  /** Side summary from `lg`; the last step has its own. */
  aside?: ReactNode;
  children: ReactNode;
  t: Translations;
}

/** Inside of the request window, one layout for every screen: progress, the step, and the buttons. */
export default function BookingFrame({
  t,
  currentStep,
  stepLabels,
  lockedStep,
  onGoToStep,
  onNext,
  onBack,
  onClose,
  nextLabel,
  onSend,
  busy,
  send,
  label = t.a11y.bookingForm,
  inPage,
  banner,
  summary,
  aside,
  children,
}: BookingFrameProps) {
  const totalSteps = stepLabels.length;
  const isLastStep = currentStep === totalSteps;
  const scrollRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // A new step starts at its top, with the focus on its title so a screen reader announces it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    scrollRef.current?.querySelector("h2")?.focus({ preventScroll: true });
    if (frameRef.current?.dataset.inPage) frameRef.current.scrollIntoView({ behavior: "instant" });
  }, [currentStep]);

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
    <div
      ref={frameRef}
      data-in-page={inPage || undefined}
      className={cn("flex", inPage ? "scroll-mt-24" : "h-full min-h-0")}
      role="form"
      aria-label={label}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-start gap-3 px-5 pb-1 pt-4 sm:px-8 sm:pt-6 bajo:!pt-2">
          <div className="min-w-0 flex-1 pt-1">
            <BookingProgressBar
              currentStep={currentStep}
              stepLabels={stepLabels}
              of={t.a11y.stepOf}
              onGoToStep={onGoToStep}
              lockedStep={lockedStep}
            />
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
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

        {banner}

        <div
          ref={scrollRef}
          className={cn(
            "min-h-0 flex-1 max-lg:flex max-lg:flex-col",
            !inPage && "overflow-y-auto overflow-x-hidden overscroll-contain",
            "px-5 pb-5 pt-3 sm:px-8 sm:pt-5 [@media(max-height:700px)]:pb-3 [@media(max-height:700px)]:pt-1 bajo:!pt-1"
          )}
        >
          {/* A short step sits in the middle; my-auto (not justify-center) keeps a long one scrollable. */}
          <div
            key={currentStep}
            className={cn("booking-step max-lg:my-auto", backwards && "is-back")}
          >
            {children}
          </div>
        </div>

        <div className="shrink-0 border-t border-border px-5 pb-4 pt-2 sm:px-8 sm:pb-6 sm:pt-4 bajo:flex bajo:items-center bajo:justify-end bajo:gap-5 bajo:!py-2">
          {summary && (
            <div className={cn("bajo:min-w-0 bajo:flex-1", isLastStep ? "md:hidden" : "lg:hidden")}>
              {summary}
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
            ) : send ? (
              <>
                {send.note && (
                  <p className="hidden min-w-0 flex-1 text-[13px] leading-snug text-muted-foreground sm:block">
                    {send.note}
                  </p>
                )}
                <PillButton
                  onClick={onSend}
                  disabled={busy}
                  className="min-w-0 flex-1 max-sm:max-w-none sm:ml-auto sm:min-w-[240px] sm:flex-none"
                  content={
                    <SendContent state={send.state} label={send.label} sending={send.sending} />
                  }
                >
                  {send.label}
                </PillButton>
              </>
            ) : (
              <>
                <p className="hidden min-w-0 flex-1 text-[13px] leading-snug text-muted-foreground sm:block">
                  {t.bookingWizard?.hints?.submitReassurance ||
                    "Te respondemos en menos de 2 horas. Sin pago online, sin compromiso."}
                </p>
                <button
                  ref={sendRef}
                  type="button"
                  onClick={onSend}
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
      {!isLastStep && aside}
    </div>
  );
}
