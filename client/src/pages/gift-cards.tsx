import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Boat } from "@shared/schema";
import { isJetSkiProduct } from "@shared/jetskiProducts";
import { isPubliclyListed } from "@shared/boatData";
import { PillButton } from "@/components/ui/pill-button";
import {
  CtaSheet,
  Fold,
  H2,
  PageHero,
  PageShell,
  Rise,
  Sheet,
  splitSentences,
} from "@/components/page";
import BookingFrame from "@/components/booking/BookingFrame";
import { SentPanel } from "@/components/booking/BookingWindow";
import { TextField } from "@/components/booking/ContactFields";
import SummaryCard from "@/components/booking/SummaryCard";
import { Choices, StepHeader } from "@/components/booking/kit";
import { isValidEmail } from "@/utils/booking-validation";
import { SEO } from "@/components/SEO";
import { useToast } from "@/hooks/use-toast";
import { trackGiftCardPurchase } from "@/utils/analytics";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import {
  getSEOConfig,
  generateCanonicalUrl,
  generateHreflangLinks,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import { generateFAQSchema } from "@/utils/seo-schemas";

const AMOUNTS = [50, 100, 150, 200, 300];

export default function GiftCardsPage() {
  const [step, setStep] = useState(1);
  /** Steps left with something missing: from then on their errors show. */
  const [checked, setChecked] = useState(0);
  const [failed, setFailed] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [purchaserName, setPurchaserName] = useState("");
  const [purchaserEmail, setPurchaserEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);
  const [giftCardCode, setGiftCardCode] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { data: boats } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });
  const fleetCount =
    (boats || []).filter(b => isPubliclyListed(b) && !isJetSkiProduct(b.id)).length || 8;
  const { toast } = useToast();
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();

  const seoConfig = getSEOConfig("giftCards", language) || {
    title: "Tarjetas Regalo | Costa Brava Rent a Boat",
    description:
      "Regala una experiencia en barco por la Costa Brava. Tarjetas regalo desde 50 EUR.",
  };
  const canonical = generateCanonicalUrl("giftCards", language);
  const hreflangLinks = generateHreflangLinks("giftCards");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.breadcrumbs.home, url: "/" },
    { name: t.breadcrumbs.giftCards, url: "/tarjetas-regalo" },
  ]);

  // Single source for the visible FAQ + the FAQPage JSON-LD (no drift).
  const giftCardFaqs = t.giftCards?.faqItems ?? [];

  // Product + AggregateOffer so the gift card is eligible for product/offer
  // rich results and is machine-readable by AI answer engines.
  const giftCardProductSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t.giftCards?.title || "Tarjeta Regalo — Costa Brava Rent a Boat",
    description:
      t.giftCards?.subtitle ||
      "Regala una experiencia en barco por la Costa Brava. Válida para toda la flota durante la temporada (abril–octubre).",
    brand: { "@type": "Brand", name: "Costa Brava Rent a Boat - Blanes" },
    category: "Gift Card",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: String(Math.min(...AMOUNTS)),
      highPrice: String(Math.max(...AMOUNTS)),
      offerCount: AMOUNTS.length,
      availability: "https://schema.org/InStock",
      url: canonical,
    },
  };

  const jsonLd = [breadcrumbSchema, giftCardProductSchema, generateFAQSchema(giftCardFaqs)];

  const effectiveAmount = selectedAmount === -1 ? Number(customAmount) : selectedAmount;

  // Same limits as the server (server/routes/giftcards.ts).
  const amountOk = !!effectiveAmount && effectiveAmount >= 10 && effectiveAmount <= 1000;
  const need = (value: string, missing: string) => (value.trim() ? "" : missing);
  const needEmail = (value: string, missing: string) =>
    need(value, missing) || (isValidEmail(value) ? "" : t.validation.invalidEmail);
  const g = t.giftCards;
  const errors: Array<Record<string, string>> = [
    { amount: amountOk ? "" : (g?.selectAmount ?? "") },
    {
      "gc-to-name": need(recipientName, g?.recipientNameRequired ?? ""),
      "gc-to-email": needEmail(recipientEmail, g?.recipientEmailRequired ?? ""),
    },
    {
      "gc-name": need(purchaserName, g?.yourNameRequired ?? ""),
      "gc-email": needEmail(purchaserEmail, g?.yourEmailRequired ?? ""),
    },
  ];
  const errorOf = (id: string) => (checked >= step ? errors[step - 1][id] : "");
  const stepOk = () => {
    const wrong = Object.keys(errors[step - 1]).find(id => errors[step - 1][id]);
    if (!wrong) return true;
    setChecked(step);
    document.getElementById(wrong === "amount" ? "gc-custom" : wrong)?.focus();
    return false;
  };

  const handlePurchase = async () => {
    if (isSubmitting || !effectiveAmount || !stepOk()) return;
    setFailed(false);
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/gift-cards/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          purchaserName: purchaserName.trim(),
          purchaserEmail: purchaserEmail.trim(),
          recipientName: recipientName.trim(),
          recipientEmail: recipientEmail.trim(),
          personalMessage: personalMessage.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Error al comprar");
      }

      const data = await res.json();
      setGiftCardCode(data.code);
      setPurchaseComplete(true);
      trackGiftCardPurchase(effectiveAmount, true);
    } catch (error: unknown) {
      setFailed(true);
      trackGiftCardPurchase(effectiveAmount, false);
      const message = error instanceof Error ? error.message : "Error desconocido";
      toast({ variant: "destructive", title: "Error", description: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (purchaseComplete) {
    return (
      <PageShell
        seo={
          <SEO
            title={seoConfig.title}
            description={seoConfig.description}
            keywords={seoConfig.keywords}
            ogImage={seoConfig.image}
            canonical={canonical}
            hreflang={hreflangLinks}
            jsonLd={jsonLd}
          />
        }
      >
        <>
          <div className="py-16 sm:py-20 bg-background">
            <div className="mx-auto max-w-2xl px-4">
              <SentPanel
                title={g?.purchaseSuccess}
                text={g?.purchaseSuccessDesc}
                className="rounded-[20px] py-14"
              >
                <p className="mt-6 text-sm">{g?.code}</p>
                <p className="mt-1 font-mono text-2xl font-semibold tracking-wider">
                  {giftCardCode}
                </p>
                <p className="mt-2 text-sm">
                  {g?.forRecipient}: {recipientName}
                </p>
                <PillButton href={localizedPath("home")} className="mt-7">
                  {g?.backHome}
                </PillButton>
                <button
                  type="button"
                  className="mt-3 min-h-11 text-sm font-medium underline underline-offset-4"
                  onClick={() => {
                    setPurchaseComplete(false);
                    setStep(1);
                    setChecked(0);
                    setSelectedAmount(null);
                    setCustomAmount("");
                    setPurchaserName("");
                    setPurchaserEmail("");
                    setRecipientName("");
                    setRecipientEmail("");
                    setPersonalMessage("");
                    setGiftCardCode("");
                  }}
                >
                  {g?.buyAnother}
                </button>
              </SentPanel>
            </div>
          </div>
        </>
      </PageShell>
    );
  }

  const [whyLead, whyRest] = splitSentences(t.giftCards?.whyP1);

  return (
    <PageShell
      seo={
        <SEO
          title={seoConfig.title}
          description={seoConfig.description}
          keywords={seoConfig.keywords}
          ogImage={seoConfig.image}
          canonical={canonical}
          hreflang={hreflangLinks}
          jsonLd={jsonLd}
        />
      }
    >
      <>
        <PageHero
          variant="panel"
          actions={
            <PillButton href="#importe">
              {t.giftCards?.buy || "Solicitar tarjeta regalo"}
            </PillButton>
          }
          title={t.giftCards?.title || "Tarjetas Regalo"}
          subtitle={
            t.giftCards?.subtitle ||
            "Regala una experiencia inolvidable en barco por la Costa Brava"
          }
        />

        {/* INTRO: first sentence is the lead, the rest are loose facts with rules */}
        <Sheet tone="background" next="muted">
          <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-5 lg:gap-16">
            <Rise className="lg:col-span-3">
              <h2 className={H2}>
                {t.giftCards?.whyTitle || "¿Por qué regalar una experiencia en barco?"}
              </h2>
              <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-foreground text-pretty sm:text-xl">
                {whyLead}
              </p>
              <ul className="mt-6 max-w-xl border-t border-border">
                {whyRest.length > 0 && (
                  <li className="border-b border-border py-4 text-base leading-relaxed text-muted-foreground text-pretty">
                    {whyRest.join(" ")}
                  </li>
                )}
                <li className="border-b border-border py-4 text-base leading-relaxed text-muted-foreground text-pretty">
                  {(t.giftCards?.whyP2 || "Válidas para nuestros {count} barcos.").replace(
                    "{count}",
                    String(fleetCount)
                  )}{" "}
                  <a
                    href={localizedPath("home") + "#fleet"}
                    className="text-primary dark:text-chart-1 underline underline-offset-2"
                  >
                    {t.giftCards?.viewFleet || "Ver la flota"}
                  </a>
                </li>
                {t.giftCards?.whyP3 && (
                  <li className="border-b border-border py-4 text-base leading-relaxed text-muted-foreground text-pretty">
                    {t.giftCards.whyP3}
                  </li>
                )}
              </ul>
            </Rise>
            <Rise className="hidden lg:col-span-2 lg:block" delay={0.1}>
              <img
                src="/images/boats/trimarchi/alquiler-barco-trimarchi-57s-rent-a-boat-costa-brava-blanes-proa-aperitivo.webp"
                alt="Aperitivo en la proa del Trimarchi 57S en la Costa Brava"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
                loading="lazy"
                width={640}
                height={800}
              />
            </Rise>
          </div>
        </Sheet>

        {/* FORM */}
        <Sheet id="importe" tone="muted" next="background" className="!scroll-mt-16">
          <div className="container mx-auto max-w-3xl px-4">
            <div className="rounded-[20px] bg-panel">
              <BookingFrame
                inPage
                label={g?.title}
                currentStep={step}
                stepLabels={[g?.selectAmount ?? "", g?.recipientInfo ?? "", g?.details ?? ""]}
                onGoToStep={setStep}
                onNext={() => stepOk() && setStep(step + 1)}
                onBack={() => setStep(step - 1)}
                nextLabel={t.booking.next}
                onSend={() => void handlePurchase()}
                busy={isSubmitting}
                send={{
                  label: g?.buy ?? "",
                  sending: g?.processing ?? "",
                  state: isSubmitting ? "sending" : failed ? "error" : "idle",
                  note: g?.validOneYear,
                }}
                t={t}
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <StepHeader
                      title={g?.selectAmount}
                      text={`${g?.validOneYear}. ${g?.allBoats}.`}
                    />
                    <Choices
                      legend={g?.selectAmount ?? ""}
                      hideLegend
                      name="gc-amount"
                      options={[
                        ...AMOUNTS.map(a => ({ value: a, label: `${a}€` })),
                        { value: -1, label: g?.customAmount ?? "" },
                      ]}
                      value={selectedAmount}
                      onChange={setSelectedAmount}
                      className="grid-cols-2 sm:grid-cols-3"
                    />
                    {selectedAmount === -1 ? (
                      <TextField
                        id="gc-custom"
                        label={`${g?.customAmount} (10-1000 €)`}
                        error={errorOf("amount")}
                        type="number"
                        inputMode="numeric"
                        min={10}
                        max={1000}
                        value={customAmount}
                        onChange={e => setCustomAmount(e.target.value)}
                        className="max-w-[220px]"
                      />
                    ) : (
                      errorOf("amount") && (
                        <p role="alert" className="text-sm text-destructive">
                          {errorOf("amount")}
                        </p>
                      )
                    )}
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-5">
                    <StepHeader title={g?.recipientInfo} />
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <TextField
                        id="gc-to-name"
                        label={g?.recipientName}
                        error={errorOf("gc-to-name")}
                        maxLength={100}
                        autoComplete="off"
                        value={recipientName}
                        onChange={e => setRecipientName(e.target.value)}
                      />
                      <TextField
                        id="gc-to-email"
                        label={g?.recipientEmail}
                        error={errorOf("gc-to-email")}
                        type="email"
                        autoComplete="off"
                        value={recipientEmail}
                        onChange={e => setRecipientEmail(e.target.value)}
                      />
                    </div>
                    <TextField
                      multiline
                      id="gc-message"
                      label={g?.message}
                      maxLength={500}
                      value={personalMessage}
                      onChange={e => setPersonalMessage(e.target.value)}
                      placeholder={g?.messagePlaceholder}
                    />
                  </div>
                )}
                {step === 3 && (
                  <div className="space-y-5 md:space-y-6">
                    <StepHeader title={g?.details} />
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start md:gap-8">
                      <div className="space-y-3.5">
                        <TextField
                          id="gc-name"
                          label={g?.yourName}
                          error={errorOf("gc-name")}
                          maxLength={100}
                          autoComplete="name"
                          value={purchaserName}
                          onChange={e => setPurchaserName(e.target.value)}
                        />
                        <TextField
                          id="gc-email"
                          label={g?.yourEmail}
                          error={errorOf("gc-email")}
                          type="email"
                          autoComplete="email"
                          value={purchaserEmail}
                          onChange={e => setPurchaserEmail(e.target.value)}
                        />
                      </div>
                      <SummaryCard
                        title={g?.title}
                        rows={[
                          { label: g?.forRecipient ?? "", value: recipientName },
                          { label: g?.recipientEmail ?? "", value: recipientEmail },
                          { label: g?.total ?? "", value: `${effectiveAmount}€` },
                        ]}
                        onEdit={() => setStep(1)}
                        t={t}
                      />
                    </div>
                  </div>
                )}
              </BookingFrame>
            </div>
          </div>
        </Sheet>

        {/* FAQ: folded, answers stay in the DOM */}
        <Sheet tone="background" next="background">
          <div className="container mx-auto max-w-2xl px-4">
            <Rise>
              <h2 className={H2}>
                {t.giftCards?.faqTitle || "Preguntas frecuentes sobre tarjetas regalo"}
              </h2>
              <div className="mt-8 flex flex-col gap-3">
                {giftCardFaqs.map((faq, i) => (
                  <Fold
                    key={faq.question}
                    id={`giftcard-faq-${i}`}
                    title={faq.question}
                    open={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.answer}
                  </Fold>
                ))}
              </div>
            </Rise>
          </div>
        </Sheet>

        {/* CTA: closes over the footer colour */}
        <CtaSheet
          next="footer"
          title={t.giftCards?.ctaTitle || "El mar siempre es el mejor regalo"}
          text={
            t.giftCards?.ctaSubtitle ||
            "Sorprende a alguien especial con una experiencia inolvidable navegando por las calas de la Costa Brava."
          }
          actions={
            <>
              <PillButton
                tone="light"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                {t.giftCards?.buy || "Solicitar tarjeta regalo"}
              </PillButton>
            </>
          }
        />
      </>
    </PageShell>
  );
}
