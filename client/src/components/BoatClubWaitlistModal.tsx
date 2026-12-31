import { useEffect, useState } from "react";
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { PillButton } from "@/components/ui/pill-button";
import { SummaryAside } from "@/components/booking/BookingAside";
import BookingFrame from "@/components/booking/BookingFrame";
import { BookingWindow, SentPanel } from "@/components/booking/BookingWindow";
import ContactFields from "@/components/booking/ContactFields";
import SummaryCard from "@/components/booking/SummaryCard";
import { Choices, Honeypot, StepHeader } from "@/components/booking/kit";
import { useContactFields } from "@/hooks/useContactFields";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { getAttribution } from "@/utils/attribution";
import { trackEvent } from "@/utils/analytics";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface BoatClubWaitlistModalProps {
  open: boolean;
  /** Plan to preselect (index in [...plans, offSeason]); -1 leaves the choice as it was. */
  plan?: number;
  onClose: () => void;
}

/**
 * Pre-launch waitlist for the Boat Club. It reuses /api/booking-inquiries (same CRM list and
 * owner notification as the jet ski requests): the boat id is a free string, so the capacity
 * guard lets it through. The licence answer and chosen plan travel in `notes`, in Spanish,
 * because the owner reads the CRM, not the visitor's language. Same window and steps as a boat request.
 */
export default function BoatClubWaitlistModal({
  open,
  plan = -1,
  onClose,
}: BoatClubWaitlistModalProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const w = t.boatClubPage.waitlist;
  const plans = [...t.boatClubPage.plans, t.boatClubPage.offSeason];

  const [step, setStep] = useState(1);
  const contact = useContactFields("club");
  const [hasLicense, setHasLicense] = useState<"yes" | "no" | null>(null);
  const [planIndex, setPlanIndex] = useState(-1);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<SubmitStatus>("idle");

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setStatus("idle");
    if (plan >= 0) setPlanIndex(plan);
  }, [open, plan]);

  const handleSubmit = async () => {
    if (status === "submitting" || !contact.check()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/booking-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boatId: "boat-club",
          boatName: "Costa Brava Boat Club",
          bookingDate: "Lista de espera",
          duration: planIndex >= 0 ? (plans[planIndex]?.name ?? "") : "Plan sin decidir",
          numberOfPeople: 1,
          ...contact.person,
          source: "boat_club_waitlist",
          language,
          ...getAttribution(),
          website, // honeypot, empty for real users
          notes: `[BOAT CLUB, lista de espera] Plan: ${planIndex >= 0 ? plans[planIndex]?.name : "sin decidir"} · Licencia de Navegación Básica: ${hasLicense === null ? "sin contestar" : hasLicense === "yes" ? "sí" : "todavía no"} · Idioma: ${language}`,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      trackEvent("boat_club_waitlist_submit", {
        plan: planIndex >= 0 ? (plans[planIndex]?.name ?? "") : "none",
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const rows = [
    {
      step: 1,
      label: w.planLabel,
      value: planIndex >= 0 ? (plans[planIndex]?.name ?? "") : w.planAny,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={o => !o && onClose()}>
      <DialogPortal>
        <DialogOverlay />
        <BookingWindow>
          <DialogTitle className="sr-only">{w.title}</DialogTitle>
          <DialogDescription className="sr-only">{w.intro}</DialogDescription>
          {status === "success" ? (
            <SentPanel title={w.successTitle} text={w.successText}>
              <PillButton onClick={onClose} className="mt-7">
                {w.close}
              </PillButton>
            </SentPanel>
          ) : (
            <BookingFrame
              label={w.title}
              currentStep={step}
              stepLabels={[w.planLabel, t.wizard.yourData]}
              onGoToStep={setStep}
              onNext={() => setStep(2)}
              onBack={() => setStep(1)}
              onClose={onClose}
              nextLabel={t.booking.next}
              onSend={() => void handleSubmit()}
              busy={status === "submitting"}
              send={{
                label: w.submit,
                sending: w.submitting,
                state: status === "submitting" ? "sending" : status === "error" ? "error" : "idle",
              }}
              t={t}
              aside={
                <SummaryAside
                  title="Boat Club"
                  lines={[]}
                  note={w.intro}
                  image="/images/boat-club/boat-club-blanes-socios.webp"
                  rows={rows}
                  total={null}
                  currentStep={step}
                  onGoToStep={setStep}
                  t={t}
                />
              }
            >
              {step === 1 ? (
                <div className="space-y-6">
                  <StepHeader title={w.title} text={w.intro} />
                  <Choices
                    legend={w.planLabel}
                    name="bc-plan"
                    options={[
                      ...plans.map((p, i) => ({
                        value: i,
                        label: p.name,
                        note: p.summary,
                        price: p.price,
                      })),
                      { value: -1, label: w.planAny },
                    ]}
                    value={planIndex}
                    onChange={setPlanIndex}
                  />
                  <Choices
                    legend={w.license}
                    name="bc-license"
                    options={[
                      { value: "yes", label: w.licenseYes },
                      { value: "no", label: w.licenseNo },
                    ]}
                    value={hasLicense}
                    onChange={setHasLicense}
                    className="grid-cols-2"
                  />
                </div>
              ) : (
                <div className="space-y-5 md:space-y-6">
                  <StepHeader title={t.wizard.yourData} text={w.title} />
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start md:gap-8">
                    <div>
                      <Honeypot id="bc-website" value={website} onChange={setWebsite} />
                      <ContactFields {...contact.fields} emailHint={null} />
                      {status === "error" && (
                        <p role="alert" className="mt-4 text-sm text-destructive">
                          {w.error}
                        </p>
                      )}
                    </div>
                    <SummaryCard title="Boat Club" rows={rows} onEdit={() => setStep(1)} t={t} />
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    {w.privacy}{" "}
                    <a
                      href={localizedPath("privacyPolicy")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-foreground"
                    >
                      {w.privacyLink}
                    </a>
                  </p>
                </div>
              )}
            </BookingFrame>
          )}
        </BookingWindow>
      </DialogPortal>
    </Dialog>
  );
}
