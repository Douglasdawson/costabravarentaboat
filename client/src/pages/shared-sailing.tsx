import { useState } from "react";
import { PillButton } from "@/components/ui/pill-button";
import BookingFrame from "@/components/booking/BookingFrame";
import { SentPanel } from "@/components/booking/BookingWindow";
import ContactFields, { TextField } from "@/components/booking/ContactFields";
import SummaryCard from "@/components/booking/SummaryCard";
import { Choices, Honeypot, StepHeader } from "@/components/booking/kit";
import { useContactFields } from "@/hooks/useContactFields";
import { FaqSheet, PageHero, PageShell, Rise, Sheet } from "@/components/page";
import { SEO } from "@/components/SEO";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { getAttribution } from "@/utils/attribution";
import {
  getSEOConfig,
  generateHreflangLinks,
  generateCanonicalUrl,
  BASE_DOMAIN,
} from "@/utils/seo-config";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/utils/seo-schemas";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const HERO_IMAGE = "/images/sesion/atardecer-barco-castillo-blanes.webp";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

// Canonical primary CTA treatment (mirrors Hero.tsx): deep-navy pill, elevated.
const CTA_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-full bg-cta text-cta-foreground hover:bg-cta/90 font-semibold btn-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none";

export default function SharedSailingPage() {
  const { language } = useLanguage();
  const t = useTranslations();
  const s = t.sharedSailing;

  const seoConfig = getSEOConfig("sharedSailing", language);
  const hreflangLinks = generateHreflangLinks("sharedSailing");
  const canonical = generateCanonicalUrl("sharedSailing", language);

  // GEO / AI-search structured data: breadcrumb + service + FAQ (one array node).
  const faqItems = s.faq.map(f => ({ question: f.q, answer: f.a }));
  const jsonLd = [
    generateBreadcrumbSchema([
      { name: t.nav.home, url: generateCanonicalUrl("home", language) },
      { name: s.navLabel, url: canonical },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Social Boat",
      serviceType: s.navLabel,
      description: s.hero.subtitle,
      url: canonical,
      provider: {
        "@type": "LocalBusiness",
        name: "Costa Brava Rent a Boat - Blanes",
        "@id": `${BASE_DOMAIN}/#business`,
      },
      areaServed: { "@type": "Place", name: "Blanes, Costa Brava" },
      offers: {
        "@type": "Offer",
        price: "40",
        priceCurrency: "EUR",
        description: `${s.hero.priceHook} · ${s.hero.priceNote}`,
      },
    },
    generateFAQSchema(faqItems),
  ];

  const [step, setStep] = useState(1);
  const contact = useContactFields("shared");
  const [people, setPeople] = useState(1);
  const [when, setWhen] = useState(s.form.whenFlexible);
  const [pilot, setPilot] = useState<"yes" | "maybe" | "no">("maybe");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const pilotLabel: Record<typeof pilot, string> = {
    yes: s.form.pilotYes,
    maybe: s.form.pilotMaybe,
    no: s.form.pilotNo,
  };

  const handleSubmit = async () => {
    if (status === "submitting" || !contact.check()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/booking-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boatId: "salida-compartida",
          boatName: "Salida compartida (lista de interés)",
          bookingDate: when || "Flexible",
          duration: "flexible",
          numberOfPeople: people,
          ...contact.person,
          source: "salida-compartida",
          language,
          ...getAttribution(),
          website, // honeypot — empty for real users
          notes: `[SALIDA COMPARTIDA – lista de interés] Pilota: ${pilotLabel[pilot]}.${
            message.trim() ? ` Nota: ${message.trim()}` : ""
          }`,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <PageShell
      seo={
        <SEO
          title={seoConfig.title}
          description={seoConfig.description}
          keywords={seoConfig.keywords}
          canonical={canonical}
          hreflang={hreflangLinks}
          jsonLd={jsonLd}
        />
      }
      progress={false}
      sticky={
        status !== "success" && (
          <MobileStickyBar>
            <div className="flex items-center justify-between gap-3">
              <div className="leading-tight">
                <p className="text-sm font-bold text-foreground">{s.hero.priceHook}</p>
                <p className="text-xs text-muted-foreground">{s.hero.priceNote}</p>
              </div>
              <a href="#interes" className={`${CTA_CLASS} min-h-11 flex-shrink-0 px-6 text-sm`}>
                {s.hero.cta}
              </a>
            </div>
          </MobileStickyBar>
        )
      }
    >
      <PageHero
        variant="photo"
        media={
          <img src={HERO_IMAGE} alt="" aria-hidden="true" decoding="async" draggable={false} />
        }
        title={s.hero.title}
        subtitle={s.hero.subtitle}
        actions={
          <div className="flex w-full flex-col items-center gap-4 partido:items-start">
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 partido:justify-start">
              <span className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                {s.hero.priceHook}
              </span>
              <span className="text-sm">{s.hero.priceNote}</span>
            </div>
            <PillButton tone="dark" href="#interes">
              {s.hero.cta}
            </PillButton>
          </div>
        }
        facts={[s.hero.badge, s.hero.scarcity, ...s.chips]}
      />

      {/* ═══ Sección formulario (lista de interés) ═══ */}
      <Sheet
        contained
        id="interes"
        tone="muted"
        next="background"
        className="scroll-mt-20"
        containerClassName="max-w-3xl"
      >
        <Rise>
          {status === "success" ? (
            <SentPanel
              title={s.form.successTitle}
              text={s.form.successText}
              className="rounded-[20px] py-14"
            />
          ) : (
            <div className="rounded-[20px] bg-panel">
              <BookingFrame
                inPage
                label={s.form.title}
                currentStep={step}
                stepLabels={[
                  t.bookingWizard?.steps?.whenWhoShort ?? t.booking.date,
                  t.wizard.yourData,
                ]}
                onGoToStep={setStep}
                onNext={() => setStep(2)}
                onBack={() => setStep(1)}
                nextLabel={t.booking.next}
                onSend={() => void handleSubmit()}
                busy={status === "submitting"}
                send={{
                  label: s.form.submit,
                  sending: s.form.submitting,
                  state:
                    status === "submitting" ? "sending" : status === "error" ? "error" : "idle",
                  note: s.form.reassurance,
                }}
                t={t}
              >
                {step === 1 ? (
                  <div className="space-y-6">
                    <StepHeader title={s.form.title} text={s.form.subtitle} />
                    <Choices
                      pills
                      legend={s.form.people}
                      name="ss-people"
                      options={[1, 2, 3, 4, 5].map(n => ({ value: n, label: String(n) }))}
                      value={people}
                      onChange={setPeople}
                    />
                    <Choices
                      pills
                      legend={s.form.when}
                      name="ss-when"
                      options={s.form.whenOptions.map(o => ({ value: o, label: o }))}
                      value={when}
                      onChange={setWhen}
                    />
                    <Choices
                      legend={s.form.pilot}
                      hint={s.form.pilotHint}
                      name="ss-pilot"
                      options={(["yes", "maybe", "no"] as const).map(v => ({
                        value: v,
                        label: pilotLabel[v],
                      }))}
                      value={pilot}
                      onChange={setPilot}
                    />
                  </div>
                ) : (
                  <div className="space-y-5 md:space-y-6">
                    <StepHeader title={t.wizard.yourData} text={s.form.title} />
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start md:gap-8">
                      <div>
                        <Honeypot id="ss-website" value={website} onChange={setWebsite} />
                        <ContactFields {...contact.fields} emailHint={null} />
                      </div>
                      <div className="space-y-5">
                        <SummaryCard
                          title={s.navLabel}
                          rows={[
                            { label: s.form.people, value: String(people) },
                            { label: s.form.when, value: when },
                            { label: s.form.pilot, value: pilotLabel[pilot] },
                          ]}
                          onEdit={() => setStep(1)}
                          t={t}
                        />
                        <TextField
                          multiline
                          id="ss-message"
                          label={s.form.message}
                          value={message}
                          onChange={e => setMessage(e.target.value)}
                          placeholder={s.form.messagePlaceholder}
                        />
                      </div>
                    </div>
                    {status === "error" && (
                      <p role="alert" className="text-sm text-destructive">
                        {s.form.errorText}
                      </p>
                    )}
                  </div>
                )}
              </BookingFrame>
            </div>
          )}
        </Rise>
      </Sheet>

      {/* ═══ FAQ (contenido citable para buscadores de IA) ═══ */}
      <FaqSheet idPrefix="shared-faq" title={s.faqTitle} items={faqItems} next="footer" />
    </PageShell>
  );
}
