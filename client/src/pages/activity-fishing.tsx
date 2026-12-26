import { Anchor } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import RelatedContent from "@/components/RelatedContent";
import { SEO } from "@/components/SEO";
import { useLanguage } from "@/hooks/use-language";
import {
  getSEOConfig,
  generateHreflangLinks,
  generateCanonicalUrl,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import { openWhatsApp, createBookingMessage } from "@/utils/whatsapp";
import { useTranslations } from "@/lib/translations";
import {
  CheckPanel,
  CtaSheet,
  FaqSheet,
  Feature,
  H2,
  H3,
  LinkList,
  NavyButton,
  PageHero,
  PageShell,
  PILL_ON_NAVY,
  PILL_SECONDARY,
  Rise,
  Sheet,
} from "@/components/page";
import { FoldGroup } from "@/components/FoldGroup";

const faqsFallback: Array<{ question: string; answer: string }> = [];

export default function ActivityFishingPage() {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const fi = t.activityFishing;
  const fishSpecies = fi?.fishSpecies ?? [];
  const recommendedBoats = fi?.recommendedBoats ?? [];
  const fishingSpots = fi?.fishingSpots ?? [];
  const faqs = fi?.faqItems ?? faqsFallback;
  const seoConfig = getSEOConfig("activityFishing", language);
  const hreflangLinks = generateHreflangLinks("activityFishing");
  const canonical = generateCanonicalUrl("activityFishing", language);

  const handleBookingWhatsApp = () => {
    const message = createBookingMessage(undefined, undefined, t.whatsappMessages);
    openWhatsApp(message);
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Inicio", url: "/" },
    { name: "Pesca desde Barco", url: "/pesca-barco-blanes" },
  ]);

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const touristTripSchema = {
    "@type": "TouristTrip",
    "@id": `${canonical}#tour`,
    name: "Alquiler de Barco para Pesca Recreativa desde Blanes",
    description:
      "Alquiler de barco con licencia (basta la Licencia de Navegacion) desde el Puerto de Blanes para pesca recreativa en calas rocosas o aguas abiertas de la Costa Brava. Equipo de pesca NO incluido (trae el tuyo). Requiere licencia de pesca recreativa de la Generalitat.",
    touristType: ["Adventure", "Sports", "Fishing"],
    inLanguage: ["es-ES", "en-GB", "ca-ES", "fr-FR", "de-DE", "nl-NL", "it-IT", "ru-RU"],
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://www.costabravarentaboat.com/#organization",
      name: "Costa Brava Rent a Boat",
    },
    maximumAttendeeCapacity: 7,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [breadcrumbSchema, touristTripSchema, faqSchema],
  };

  return (
    <PageShell
      seo={
        <SEO
          title={seoConfig.title}
          description={seoConfig.description}
          ogTitle={seoConfig.ogTitle}
          ogDescription={seoConfig.ogDescription}
          keywords={seoConfig.keywords}
          canonical={canonical}
          hreflang={hreflangLinks}
          jsonLd={jsonLd}
        />
      }
      sticky="booking"
    >
      <PageHero
        variant="photo"
        media={
          <picture>
            <source type="image/webp" srcSet="/images/blog/puerto-barcos.webp" />
            <img
              src="/images/blog/puerto-barcos.jpg"
              alt="Boats in the port of Blanes, Costa Brava"
              width={1920}
              height={600}
              decoding="async"
              draggable={false}
            />
          </picture>
        }
        title={fi?.heroTitle ?? "Pesca desde Barco en Blanes - Costa Brava"}
        subtitle={fi?.heroDescription}
        actions={
          <>
            <PillButton tone="dark" onClick={handleBookingWhatsApp}>
              {fi?.ctaWhatsApp ?? "Reservar por WhatsApp"}
            </PillButton>
            <a href={localizedPath("categoryLicensed")} className={PILL_SECONDARY}>
              {fi?.ctaViewBoats ?? "Ver barcos con licencia"}
            </a>
          </>
        }
        facts={[fi?.badgeSpecies, fi?.badgeLicense, fi?.badgeDuration]}
      />

      {/* Why fish from Blanes */}
      <Sheet contained next="muted">
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
          <Rise>
            <h2 className={H2}>{fi?.whyTitle}</h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <Feature title={fi?.whyLocationTitle ?? ""} text={fi?.whyLocationDesc} />
              <Feature title={fi?.whyPortTitle ?? ""} text={fi?.whyPortDesc} />
              <Feature title={fi?.whyVarietyTitle ?? ""} text={fi?.whyVarietyDesc} />
              <Feature title={fi?.whySeasonTitle ?? ""} text={fi?.whySeasonDesc} />
            </div>
          </Rise>
          <Rise delay={0.1} className="hidden lg:block">
            <img
              src="/images/boats/pacific-craft/alquiler-barco-pacific-craft-625-rent-a-boat-costa-brava-blanes-fondeado-bahia.webp"
              alt="Boat anchored in a bay ready for fishing on the Costa Brava"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
              loading="lazy"
              width={640}
              height={800}
            />
          </Rise>
        </div>
      </Sheet>

      {/* Species */}
      <Sheet contained tone="muted" next="background">
        <Rise>
          <h2 className={H2}>{fi?.speciesTitle}</h2>
          <FoldGroup
            idPrefix="fishing-species"
            headingLevel={3}
            className="mt-10"
            items={fishSpecies.map(species => ({
              title: species.name,
              content: (
                <dl className="grid gap-x-6 gap-y-3 text-base sm:grid-cols-3">
                  <div>
                    <dt className="text-sm font-medium text-foreground">
                      {fi?.seasonLabel ?? "Temporada:"}
                    </dt>
                    <dd>{species.season}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-foreground">
                      {fi?.whereLabel ?? "Dónde:"}
                    </dt>
                    <dd>{species.where}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-foreground">
                      {fi?.techniqueLabel ?? "Técnica:"}
                    </dt>
                    <dd>{species.technique}</dd>
                  </div>
                </dl>
              ),
            }))}
          />
        </Rise>
      </Sheet>

      {/* Recommended boats */}
      <Sheet contained next="muted">
        <Rise>
          <h2 className={H2}>{fi?.boatsTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {recommendedBoats.map(boat => (
              <article
                key={boat.type}
                className="flex flex-col overflow-hidden rounded-[20px] bg-panel"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                  <h3 className={H3}>{boat.type}</h3>
                  <span className="shrink-0 font-heading text-base font-semibold tabular-nums text-foreground">
                    {boat.price}
                  </span>
                </div>
                <div className="flex-1 space-y-3 px-5 py-4 sm:px-6">
                  <p className="text-sm font-medium text-primary dark:text-chart-1">
                    {boat.capacity}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{boat.autonomy}</p>
                  <ul className="border-t border-border">
                    {boat.advantages.map(adv => (
                      <li
                        key={adv}
                        className="border-b border-border py-2.5 text-sm leading-snug text-muted-foreground last:border-b-0"
                      >
                        {adv}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="border-t border-border bg-muted/50 px-5 py-3.5 text-sm font-medium text-foreground sm:px-6">
                  {boat.recommendation}
                </p>
              </article>
            ))}
          </div>
        </Rise>
      </Sheet>

      {/* Detail, folded: spots, regulations, equipment, links */}
      <Sheet contained tone="muted" next="background" containerClassName="max-w-4xl">
        <FoldGroup
          idPrefix="fishing-detail"
          items={[
            {
              title: fi?.spotsTitle,
              content: (
                <div className="grid gap-x-10 gap-y-6 md:grid-cols-3">
                  {fishingSpots.map(spot => (
                    <Feature
                      key={spot.name}
                      title={spot.name}
                      meta={`${spot.distance} · ${fi?.targetLabel ?? "Objetivo:"} ${spot.target}`}
                      text={spot.description}
                    />
                  ))}
                </div>
              ),
            },
            {
              title: fi?.regulationsTitle,
              content: (
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-6">
                    <Feature title={fi?.licenseTitle ?? ""} text={fi?.licenseDesc} />
                    <div>
                      <h3 className={`${H3} mb-3 text-foreground`}>{fi?.catchLimitsTitle}</h3>
                      <CheckPanel align="center" items={fi?.catchLimitsItems ?? []} />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className={`${H3} mb-3 text-foreground`}>{fi?.minSizesTitle}</h3>
                      <CheckPanel align="center" items={fi?.minSizesItems ?? []} />
                    </div>
                    <Feature title={fi?.prohibitedTitle ?? ""} text={fi?.prohibitedDesc} />
                  </div>
                </div>
              ),
            },
            {
              title: fi?.equipmentTitle,
              content: (
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className={`${H3} mb-3 text-foreground`}>{fi?.whatToBringTitle}</h3>
                    <CheckPanel align="center" items={fi?.whatToBringItems ?? []} />
                  </div>
                  <div className="space-y-6">
                    <Feature title={fi?.whereBaitTitle ?? ""} text={fi?.whereBaitDesc} />
                    <Feature
                      title={fi?.recommendationsTitle ?? ""}
                      text={fi?.recommendationsDesc}
                    />
                  </div>
                </div>
              ),
            },
            {
              title: fi?.exploreTitle,
              content: (
                <LinkList
                  links={[
                    { href: localizedPath("categoryLicensed"), label: fi?.linkLicensed },
                    { href: localizedPath("navigationLicense"), label: fi?.linkNoLicense },
                    { href: localizedPath("activitySnorkel"), label: fi?.linkSnorkel },
                    { href: localizedPath("pricing"), label: fi?.linkPrices },
                    { href: localizedPath("locationBlanes"), label: fi?.linkBlanes },
                  ]}
                />
              ),
            },
          ]}
        />
      </Sheet>

      <CtaSheet
        next="background"
        title={fi?.ctaTitle}
        text={fi?.ctaDescription}
        actions={
          <>
            <NavyButton onClick={handleBookingWhatsApp}>
              <SiWhatsapp className="mr-2 h-5 w-5" aria-hidden="true" />
              {fi?.ctaWhatsApp}
            </NavyButton>
            <a href={localizedPath("categoryLicensed")} className={PILL_ON_NAVY}>
              <Anchor className="h-4 w-4" aria-hidden="true" />
              {fi?.ctaViewBoats}
            </a>
          </>
        }
      />

      <FaqSheet idPrefix="fishing-faq" title={fi?.faqTitle} items={faqs} next="muted" />

      <RelatedContent currentPage="activityFishing" />
    </PageShell>
  );
}
