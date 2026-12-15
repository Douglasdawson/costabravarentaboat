import { ChevronRight } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import RelatedContent from "@/components/RelatedContent";
import {
  Callout,
  CheckPanel,
  DefList,
  FaqSheet,
  H2,
  LeadFacts,
  PILL_LINK,
  Rise,
  RuledPanel,
  Sheet,
  StepList,
  PageShell,
} from "@/components/page";
import { SEO } from "@/components/SEO";
import { useLanguage } from "@/hooks/use-language";
import { generateHreflangLinks, generateCanonicalUrl } from "@/utils/seo-config";
import { openWhatsApp, createBookingMessage } from "@/utils/whatsapp";
import { useTranslations } from "@/lib/translations";
import { BOAT_DATA } from "@shared/boatData";
import { BUSINESS_RATING_STR } from "@shared/businessProfile";
import { translateBoatText } from "@shared/boatTextTranslations";
import CategoryHero from "@/components/CategoryHero";
import { FoldSheet } from "@/components/FoldStack";

// The server injects the canonical JSON-LD graph for this route (Service +
// FAQPage + HowTo + Breadcrumb, built from the same i18n keys the page
// renders). SEO.tsx skips client-side JSON-LD when a server block exists, so
// this component intentionally ships none: one schema source, zero drift.
export default function CategoryCaptainedPage() {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const cp = t.captainedPage!;
  const hreflangLinks = generateHreflangLinks("categoryCaptained");
  const canonical = generateCanonicalUrl("categoryCaptained", language);

  const excursion = BOAT_DATA["excursion-privada"];
  const boatName = translateBoatText(excursion.name, language);

  const handleBookingWhatsApp = () => {
    const message = createBookingMessage(boatName, undefined, t.whatsappMessages);
    openWhatsApp(message);
  };

  const whatIsCards = [
    { title: cp.cardSkipperTitle, desc: cp.cardSkipperDesc },
    { title: cp.cardCovesTitle, desc: cp.cardCovesDesc },
    { title: cp.cardSwimTitle, desc: cp.cardSwimDesc },
    { title: cp.cardComfortTitle, desc: cp.cardComfortDesc },
  ];

  const faqItems = cp.faq.map(f => ({ question: f.q, answer: f.a }));

  // Prices straight from the static catalog: boatData.ts is the single source
  // of truth, copy never hardcodes figures.
  const seasons = [
    { label: cp.seasonLow, prices: excursion.pricing.BAJA.prices },
    { label: cp.seasonMid, prices: excursion.pricing.MEDIA.prices },
    { label: cp.seasonHigh, prices: excursion.pricing.ALTA.prices },
  ];
  const durations: Array<"2h" | "3h" | "4h"> = ["2h", "3h", "4h"];
  const heroPrice = excursion.pricing.BAJA.prices["2h"];

  const specs = [
    { label: cp.specCapacityLabel, value: excursion.specifications.capacity },
    { label: cp.specEngineLabel, value: excursion.specifications.engine },
    { label: cp.specLengthLabel, value: excursion.specifications.length },
    { label: cp.specDepositLabel, value: excursion.specifications.deposit },
  ];

  return (
    <PageShell
      seo={
        <SEO
          title={cp.seoTitle}
          description={cp.seoDescription.replace("{rating}", BUSINESS_RATING_STR)}
          canonical={canonical}
          hreflang={hreflangLinks}
        />
      }
      sticky="booking"
    >
      {/* HERO */}
      <CategoryHero
        imageBasePath="/images/locations/hero-blanes"
        imageAlt={cp.heroImageAlt}
        title={cp.heroTitle}
        subtitleTemplate={cp.heroSubtitle}
        price={heroPrice}
        secondaryCta={{ href: localizedPath("categoryLicensed"), label: cp.heroSecondaryCta }}
        testId="captained"
        next="background"
      />

      {/* PRICING BY SEASON: straight from boatData */}
      <Sheet tone="background" next="muted" aria-labelledby="captained-pricing-title">
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise className="min-w-0">
            <h2 id="captained-pricing-title" className={H2}>
              {cp.pricingTitle}
            </h2>
            <LeadFacts text={cp.pricingIntro} className="mt-5" />
          </Rise>
          <Rise delay={0.1} className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="p-4 text-left font-medium text-muted-foreground">
                        {cp.pricingColDuration}
                      </th>
                      {seasons.map((season, idx) => (
                        <th key={idx} className="p-4 text-right font-medium text-muted-foreground">
                          {season.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {durations.map((duration, dIdx) => (
                      <tr key={duration} className="border-b border-border last:border-b-0">
                        <td className="p-4 font-medium text-foreground">
                          {cp.pricingDurations[dIdx]}
                        </td>
                        {seasons.map((season, sIdx) => (
                          <td
                            key={sIdx}
                            className="p-4 text-right font-heading font-semibold tabular-nums text-foreground"
                          >
                            {season.prices[duration]}
                            {"€"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
              {cp.pricingNote}
            </p>
          </Rise>
        </div>
      </Sheet>

      {/* INCLUDED / NOT INCLUDED */}
      <Sheet tone="muted" next="background" aria-label={cp.includedTitle}>
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 lg:gap-16">
          <Rise>
            <h2 className={H2}>{cp.includedTitle}</h2>
            <CheckPanel className="mt-6" items={cp.includedItems} />
          </Rise>
          <Rise delay={0.1}>
            <h2 className={H2}>{cp.notIncludedTitle}</h2>
            <RuledPanel className="mt-6" items={cp.notIncludedItems} />
            <Callout className="mt-4">{cp.fuelNote}</Callout>
          </Rise>
        </div>
      </Sheet>

      {/* FOLDED BODY: what it is, route, the boat, for whom, captained vs self-drive and links; born folded, text stays in the DOM */}
      <FoldSheet
        idPrefix="captained-fold"
        label={cp.whatIsTitle}
        tone="background"
        next="muted"
        items={[
          {
            id: "what",
            title: cp.whatIsTitle,
            content: (
              <>
                <LeadFacts text={cp.whatIsIntro} />
                <DefList
                  className="mt-6"
                  items={whatIsCards.map(card => ({ title: card.title, desc: card.desc }))}
                />
                <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {cp.synonymsTitle}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground text-pretty">
                    {cp.synonymsBody}
                  </p>
                </div>
              </>
            ),
          },
          {
            id: "route",
            title: cp.routeTitle,
            content: (
              <>
                <LeadFacts text={cp.routeIntro} />
                <StepList className="mt-6" steps={cp.routeStops.map(stop => ({ text: stop }))} />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {cp.routeNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={localizedPath("locationTossa")} className={PILL_LINK}>
                    {cp.linksTossa}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={localizedPath("blogDetail", "alquiler-barco-tossa-de-mar-desde-blanes")}
                    className={PILL_LINK}
                  >
                    {cp.linksBlogTossa}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </>
            ),
          },
          {
            id: "boat",
            title: cp.boatTitle,
            content: (
              <>
                <LeadFacts text={cp.boatIntro} />
                <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-4">
                  {specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="border-border px-5 py-5 [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t md:[&:nth-child(n+2)]:border-l md:[&:nth-child(n+3)]:border-t-0"
                    >
                      <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                      <dd className="mt-1 font-heading text-lg font-semibold leading-snug text-foreground">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <a href={localizedPath("boatDetail", excursion.id)} className={`${PILL_LINK} mt-6`}>
                  {cp.boatCta}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </>
            ),
          },
          {
            id: "whom",
            title: cp.forWhomTitle,
            content: (
              <DefList
                items={cp.forWhomItems.map(item => ({ title: item.title, desc: item.text }))}
              />
            ),
          },
          {
            id: "vs",
            title: cp.vsTitle,
            content: (
              <>
                <LeadFacts text={cp.vsIntro} />
                <div className="mt-6 grid gap-4">
                  <div className="rounded-2xl border-2 border-primary bg-background p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                      {cp.vsCaptainedTitle}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground text-pretty">
                      {cp.vsCaptainedText}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                      {cp.vsSelfDriveTitle}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground text-pretty">
                      {cp.vsSelfDriveText}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a href={localizedPath("categoryLicensed")} className={PILL_LINK}>
                        {cp.vsLinkLicensed}
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a href={localizedPath("navigationLicense")} className={PILL_LINK}>
                        {cp.vsLinkFree}
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </>
            ),
          },
          {
            id: "links",
            title: cp.linksTitle,
            content: (
              <div className="flex flex-wrap gap-3">
                <a href={localizedPath("locationBlanes")} className={PILL_LINK}>
                  {cp.linksBlanes}
                </a>
                <a href={localizedPath("locationTossa")} className={PILL_LINK}>
                  {cp.linksTossa}
                </a>
                <a href={localizedPath("pricing")} className={PILL_LINK}>
                  {cp.linksPricing}
                </a>
                <a href={localizedPath("garantias")} className={PILL_LINK}>
                  {cp.linksGarantias}
                </a>
              </div>
            ),
          },
        ]}
      />

      {/* HOW TO: steps */}
      <Sheet tone="muted" next="background" aria-labelledby="captained-howto-title">
        <div className="container mx-auto grid max-w-6xl items-start gap-10 px-4 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="captained-howto-title" className={H2}>
              {cp.howToTitle}
            </h2>
            <LeadFacts text={cp.howToIntro} className="mt-5" />
          </Rise>
          <Rise delay={0.1}>
            <StepList steps={cp.howToSteps} />
          </Rise>
        </div>
      </Sheet>

      {/* PARTIES: birthdays, hen/stag dos; same facts as the rest of the page (6 pax, per-boat price). Anchor target of the Costa Brava landing. */}
      <Sheet tone="background" next="muted" aria-labelledby="fiestas">
        <Rise className="container mx-auto max-w-3xl px-4">
          <h2 id="fiestas" className={`${H2} scroll-mt-24`}>
            {cp.partyTitle}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {cp.partyIntro.replace("{price}", String(heroPrice))}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {cp.partyGroups}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={localizedPath("sharedSailing")} className={PILL_LINK}>
              {cp.partyLinkShared}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={handleBookingWhatsApp} className={PILL_LINK}>
              {cp.partyLinkWhatsApp}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Rise>
      </Sheet>

      {/* FAQ: mirrored 1:1 by the server-side FAQPage schema; cards born folded, answers stay in the DOM */}
      <FaqSheet items={faqItems} idPrefix="captained-faq" tone="muted" next="navy" />

      {/* CTA: navy band, closes over the related-content band */}
      <Sheet tone="navy" next="muted" aria-labelledby="captained-cta-title">
        <Rise className="container mx-auto max-w-3xl px-4 text-center">
          <h2 id="captained-cta-title" className={H2}>
            {cp.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85 text-pretty sm:text-lg dark:text-foreground/85">
            {cp.ctaDescription}
          </p>
          <InteractiveHoverButton
            tone="light"
            onClick={handleBookingWhatsApp}
            className="mt-8 min-h-12 px-8 text-base"
            data-testid="button-whatsapp-captained"
          >
            {cp.ctaButton}
          </InteractiveHoverButton>
        </Rise>
      </Sheet>

      <RelatedContent currentPage="categoryCaptained" />
    </PageShell>
  );
}
