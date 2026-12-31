import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { PillButton } from "@/components/ui/pill-button";
import { Roll } from "@/components/ui/click-effects";
import PriceSummaryBar from "@/components/PriceSummaryBar";
import BookingFrame from "@/components/booking/BookingFrame";
import { BookingWindow, SentPanel } from "@/components/booking/BookingWindow";
import { SummaryAside } from "@/components/booking/BookingAside";
import SummaryCard from "@/components/booking/SummaryCard";
import ContactFields from "@/components/booking/ContactFields";
import StepWhenWho from "@/components/booking/StepWhenWho";
import { FOCUS, Honeypot, StepHeader, choice } from "@/components/booking/kit";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { joinFullName } from "@/lib/fullName";
import { useContactFields } from "@/hooks/useContactFields";
import { getAttribution } from "@/utils/attribution";
import { getLocalISODate } from "@/utils/booking-validation";
import { formatBookingDate } from "@/utils/intl-helpers";
import { openWhatsApp } from "@/utils/whatsapp";
import { trackWhatsAppClick } from "@/utils/analytics";
import { translateBoatText } from "@shared/boatTextTranslations";
import { nextSeasonSaturdayISO } from "@shared/pricing";
import type { JetSkiProduct } from "@shared/jetskiProducts";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface JetSkiRequestModalProps {
  /** When set, the modal is open for this product. */
  product: JetSkiProduct | null;
  onClose: () => void;
}

// The WhatsApp message goes to the owner: Spanish when the visitor browses in
// Spanish, English for every other locale (the owner reads both, not the rest).
const WA_COPY = {
  es: {
    intro: "¡Hola! Me gustaría solicitar información para esta actividad:",
    introDirect: "¡Hola! Me gustaría información para esta actividad:",
    product: "Producto",
    date: "Fecha",
    duration: "Duración",
    people: "Persona/s",
    total: "Total",
    myDetails: "Mis datos",
    phone: "Tel",
    noEmail: "(no indicado)",
    thanks: "¡Gracias!",
    locale: "es-ES",
  },
  en: {
    intro: "Hi! I'd like to request information about this activity:",
    introDirect: "Hi! I'd like some information about this activity:",
    product: "Activity",
    date: "Date",
    duration: "Duration",
    people: "People",
    total: "Total",
    myDetails: "My details",
    phone: "Phone",
    noEmail: "(not provided)",
    thanks: "Thank you!",
    locale: "en-GB",
  },
} as const;

// Catalogue names are Spanish-only (shared/jetskiProducts.ts).
const PRODUCT_NAME_EN: Record<string, string> = {
  "jetski-circuito": "Jet Ski Circuit",
  "jetski-excursion-monitor": "Guided Jet Ski Tour",
  "efoil-blanes": "eFoil in Blanes",
};

const STEPS = 3;

/** Jet ski and eFoil request: the same window and steps as the boats, with closed slots instead of boat and hours. */
export default function JetSkiRequestModal({ product: asked, onClose }: JetSkiRequestModalProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const m = t.jetski?.modal;

  const [step, setStep] = useState(1);
  const [slotId, setSlotId] = useState<string>("");
  const contact = useContactFields();
  const { showFieldError, getFieldError, handleBlur } = contact;
  const [people, setPeople] = useState(1);
  const [when, setWhen] = useState(nextSeasonSaturdayISO);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<SubmitStatus>("idle");

  // The product stays on screen while the window folds away.
  const last = useRef(asked);
  if (asked) last.current = asked;
  const product = asked ?? last.current;

  // Each product opens at the start; what was typed about the person stays.
  const askedId = asked?.id;
  const capacity = asked?.capacity ?? 1;
  useEffect(() => {
    if (!askedId) return;
    setStep(1);
    setStatus("idle");
    setPeople(n => Math.min(n, capacity));
  }, [askedId, capacity]);

  if (!product) return null;

  const productName = translateBoatText(product.name, language);
  const selectedSlot = product.slots.find(s => s.id === slotId) ?? product.slots[0];
  const wa = language === "es" ? WA_COPY.es : WA_COPY.en;
  const waProductName =
    language === "es" ? product.name : (PRODUCT_NAME_EN[product.id] ?? product.name);

  // Effective price for the chosen party size: some slots (the 15-min circuit)
  // are priced per person (65€ for 1, 80€ for 2). Per-craft slots ignore this.
  const effectivePrice =
    people >= 2 && selectedSlot.price2 ? selectedSlot.price2 : selectedSlot.price;

  const handleSubmit = async () => {
    if (status === "submitting") return;

    if (!contact.check()) return;
    const { person } = contact;

    // Build a rich WhatsApp message — same structure as the boat booking flow
    // (see useBookingFlowActions.ts). The customer sends it to the company line;
    // the request is also persisted as an inquiry below so it shows in the CRM
    // even if they don't hit "Send".
    const dateStr = when.trim()
      ? (() => {
          try {
            return new Date(`${when}T00:00:00`).toLocaleDateString(wa.locale, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            });
          } catch {
            return when;
          }
        })()
      : "Flexible";

    const whatsappMessage = [
      wa.intro,
      ``,
      `🚀 *${wa.product}:* ${waProductName}`,
      `📅 *${wa.date}:* ${dateStr}`,
      `⏱️ *${wa.duration}:* ${selectedSlot.label}`,
      `👥 *${wa.people}:* ${people}`,
      `💶 *${wa.total}:* ${effectivePrice}€`,
      ``,
      `*${wa.myDetails}:*`,
      joinFullName(contact.fields.firstName, contact.fields.lastName).trim(),
      `${wa.phone}: ${person.phonePrefix}${person.phoneNumber}`,
      `Email: ${person.email || wa.noEmail}`,
      ``,
      wa.thanks,
    ]
      .filter(line => line !== null)
      .join("\n");

    // Fire WhatsApp open SYNCHRONOUSLY before any async work — required for
    // popup-blocker-free behavior (must stay inside the click handler stack).
    trackWhatsAppClick("jetski_request_submit");
    openWhatsApp(whatsappMessage);

    setStatus("submitting");
    try {
      // Persist to BOTH places, like the boat booking flow:
      //  • /api/booking-inquiries → CRM "Inquiries" (lead) + GA4 generate_lead
      //  • /api/jetski-booking    → CRM "Bookings" as a "requested" lead
      // The inquiry is the primary record; the booking mirror is best-effort.
      const [res] = await Promise.all([
        fetch("/api/booking-inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            boatId: product.id,
            boatName: product.name,
            bookingDate: when.trim() || "Flexible",
            duration: selectedSlot.label,
            numberOfPeople: people,
            ...person,
            estimatedTotal: String(effectivePrice),
            source: "jetski",
            language,
            ...getAttribution(),
            website, // honeypot — empty for real users
            notes: `[JET SKI – ${product.name}] Franja: ${selectedSlot.label} · ${people} pers. (${effectivePrice}€). Reventa partner Jet Ski Blanes.`,
          }),
        }),
        fetch("/api/jetski-booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            boatId: product.id,
            slotId: selectedSlot.id,
            bookingDate: when.trim() || null,
            numberOfPeople: people,
            ...person,
            email: person.email ?? null,
            language,
            website,
          }),
        }).catch(() => {
          /* best-effort: the inquiry above is the source of truth */
        }),
      ]);
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  // Low-friction escape hatch: write on WhatsApp without filling the form. The
  // form remains the primary path (it persists to the CRM); this is for users
  // who prefer to just chat. Prefills product + slot + party size.
  const handleWhatsAppDirect = () => {
    const lines = [
      wa.introDirect,
      ``,
      `🚀 *${wa.product}:* ${waProductName}`,
      `⏱️ *${wa.duration}:* ${selectedSlot.label}`,
      `👥 *${wa.people}:* ${people}`,
      when.trim() ? `📅 *${wa.date}:* ${when.trim()}` : "",
      ``,
      wa.thanks,
    ].filter(Boolean);
    trackWhatsAppClick("jetski_whatsapp_direct");
    openWhatsApp(lines.join("\n"));
  };

  const rows = [
    { step: 1, label: t.booking.date, value: when ? formatBookingDate(when, language) : "" },
    { step: 1, label: t.booking.people, value: String(people) },
    { step: 2, label: t.wizard.duration, value: step >= 2 ? selectedSlot.label : "" },
  ];
  const price2Note = (price: number) =>
    t.jetskiLanding?.pricePerTwo?.replace("{price}", String(price));

  return (
    <Dialog open={!!asked} onOpenChange={open => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay />
        <BookingWindow>
          <DialogTitle className="sr-only">{productName}</DialogTitle>
          <DialogDescription className="sr-only">{m?.subtitle}</DialogDescription>
          {status === "success" ? (
            <SentPanel title={m?.successTitle} text={m?.successText}>
              <PillButton onClick={onClose} className="mt-7">
                {t.booking.close}
              </PillButton>
            </SentPanel>
          ) : (
            <BookingFrame
              currentStep={step}
              stepLabels={[
                t.bookingWizard?.steps?.whenWhoShort ?? t.booking.date,
                t.wizard.duration,
                t.wizard.stepConfirm,
              ]}
              onGoToStep={setStep}
              onNext={() => setStep(s => Math.min(STEPS, s + 1))}
              onBack={() => setStep(s => Math.max(1, s - 1))}
              onClose={onClose}
              nextLabel={t.booking.next}
              onSend={() => void handleSubmit()}
              busy={status === "submitting"}
              t={t}
              summary={
                step > 1 && (
                  <PriceSummaryBar
                    boatName={productName}
                    duration={selectedSlot.label}
                    basePrice={effectivePrice}
                    extrasPrice={0}
                    discount={0}
                    t={t}
                  />
                )
              }
              aside={
                <SummaryAside
                  image={product.image}
                  rows={rows}
                  total={effectivePrice}
                  currentStep={step}
                  onGoToStep={setStep}
                  t={t}
                />
              }
            >
              {step === 1 && (
                <StepWhenWho
                  selectedDate={when}
                  onDateSelectFromUser={setWhen}
                  getLocalISODate={getLocalISODate}
                  nextSaturdayISO={when}
                  numberOfPeople={String(people)}
                  setNumberOfPeople={n => setPeople(Number(n))}
                  maxPeople={product.capacity}
                  showFieldError={showFieldError}
                  getFieldError={getFieldError}
                  handleBlur={handleBlur}
                  language={language}
                  t={t}
                />
              )}
              {step === 2 && (
                <div className="space-y-4 sm:space-y-6">
                  <StepHeader title={t.wizard.duration} text={t.wizard.howLongHowMany} />
                  <div role="radiogroup" aria-label={t.wizard.duration} className="grid gap-2.5">
                    {product.slots.map(slot => (
                      <button
                        key={slot.id}
                        type="button"
                        role="radio"
                        aria-checked={slot.id === selectedSlot.id}
                        onClick={() => setSlotId(slot.id)}
                        className={cn(
                          choice(slot.id === selectedSlot.id),
                          "flex min-h-[72px] items-center justify-between gap-3 px-5 py-2.5"
                        )}
                      >
                        <span className="min-w-0">
                          <span className="block text-[17px] font-semibold leading-tight text-foreground">
                            {slot.label}
                          </span>
                          {slot.price2 && people < 2 && (
                            <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground tabular-nums">
                              {price2Note(slot.price2)}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-heading text-2xl font-semibold leading-none tabular-nums text-foreground">
                          <Roll
                            value={`${people >= 2 && slot.price2 ? slot.price2 : slot.price}€`}
                          />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-5 md:space-y-6">
                  <StepHeader
                    title={t.endowment?.confirmYourBooking || t.wizard.yourData}
                    text={productName}
                  />
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start md:gap-8">
                    <div>
                      <Honeypot id="js-website" value={website} onChange={setWebsite} />
                      <ContactFields {...contact.fields} />
                      {status === "error" && (
                        <p role="alert" className="mt-4 text-sm text-destructive">
                          {m?.errorText}
                        </p>
                      )}
                    </div>
                    <div className="space-y-5">
                      <SummaryCard rows={rows} onEdit={() => setStep(1)} t={t} />
                      <section
                        aria-label={t.endowment?.yourPrice || t.booking.estimatedTotal}
                        className="rounded-[20px] bg-cta p-5 text-cta-foreground dark:text-background"
                      >
                        <p className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-medium">
                            {t.endowment?.yourPrice || "Total"}
                          </span>
                          <span className="font-heading text-3xl font-semibold leading-none tabular-nums">
                            {effectivePrice}&euro;
                          </span>
                        </p>
                        <p className="mt-3 text-xs leading-snug opacity-80 dark:opacity-100">
                          {t.booking.priceConfirmedWhatsApp}
                        </p>
                      </section>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className={cn(
                      "min-h-11 w-full rounded-full text-center text-sm font-medium text-foreground underline underline-offset-4",
                      FOCUS
                    )}
                  >
                    {m?.whatsappDirect}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    <a
                      href={localizedPath("privacyPolicy")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-foreground"
                    >
                      {t.booking.gdprPrivacyLink}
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
