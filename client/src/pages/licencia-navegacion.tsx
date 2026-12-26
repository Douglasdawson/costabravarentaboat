import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { ArrowRight } from "lucide-react";
import TitulinFacts, { type FactCard } from "@/components/TitulinFacts";
import TitulinBoats from "@/components/TitulinBoats";
import { PlansTiers } from "@/components/titulin/PlansTiers";
import {
  FaqSheet,
  H2,
  HeroBadge,
  Lead,
  ON_NAVY_SOFT,
  PANEL_ON_NAVY,
  PageHero,
  PageShell,
  PILL_ARROW,
  PILL_CTA,
  Rise,
  Sheet,
  splitSentences,
} from "@/components/page";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { generateHreflangLinks, generateCanonicalUrl, BASE_DOMAIN } from "@/utils/seo-config";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/utils/seo-schemas";
import { getLocalizedPath, isSchoolHubLang } from "@shared/i18n-routes";
import { SCHOOL_WAITLIST_DISCOUNT, schoolPlansCopy } from "@shared/escolaNauticaPlans";
import { escolaNauticaHandoff, escolaNauticaHubLinks } from "@shared/escolaNauticaLinks";

const WHATSAPP_NUMBER = "34611500372";

// The licence name must never split across lines (hero h1); es/en/fr/de/nl/it/ru share it, ca spells it differently.
// The article goes with it, or "The" / "Die" / "La" is left alone on a line.
const LICENCE_NAME = /((?:\p{L}+ )?(?:Licencia de Navegación|Llicència de Navegació))/u;

function HeroTitle({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {text.split(LICENCE_NAME).map((part, i) =>
        i % 2 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

/**
 * Pillar page for the Licencia de Navegación (titulín): what it is, what it
 * allows, how to get it, and why it matters from 2026-10-01 (RD 1188/2025
 * requires every rental customer to hold a nautical title).
 *
 * Same design as the home of the school's web (its `pages/Portada.tsx`), band by band: framed hero,
 * the three steps, the plans, the limits, the law, the boats, the FAQ and the closing contact. The words are this page's
 * own. The plans and the waiting list exist only in es/ca/en (the school's languages); the other five go to the boats.
 * Each band is a stacked sheet wrapped in the colour of the next one so its rounded corners reveal it.
 */
/** Phones: only the first sentence (the point); sm and up: the full lead with its detail. */
function PhoneLead({ text, className }: { text?: string; className?: string }) {
  const [first] = splitSentences(text);
  return (
    <>
      <p
        className={`text-lg font-medium leading-snug text-foreground text-pretty sm:hidden ${className ?? ""}`}
      >
        {first}
      </p>
      <Lead text={text} className={`max-sm:hidden ${className ?? ""}`} />
    </>
  );
}

export default function NavigationLicensePage() {
  const { language } = useLanguage();
  const t = useTranslations();
  const p = t.navigationLicensePage;
  const b = p?.bento;

  const hreflangLinks = generateHreflangLinks("navigationLicense");
  const canonical = generateCanonicalUrl("navigationLicense", language);
  const licensedFleetPath = getLocalizedPath("categoryLicensed", language);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(p?.whatsappMessage || "")}`;
  const plans = schoolPlansCopy(language);
  // null fuera de es/ca/en: la escuela hermana existe solo en castellano. Es un enlace
  // SECUNDARIO (no vende: aun no esta autorizada); el CTA principal es reservar o ver las
  // lanchas con licencia. Fuera de esos 3 idiomas el secundario es el WhatsApp.
  const school = escolaNauticaHandoff(language, "titulin-course");
  // The course intent lives in the hub inside this site (same es/ca/en gate), so both links stay internal.
  const schoolHub = escolaNauticaHubLinks(language);

  const heroImage = "/images/escuela-nautica-blanes-timon.webp";
  // The hero covers a 3x phone screen (about 1170x2530 px): same photo upscaled to 1620 px wide so it does not blur.
  const heroImageHd = "/images/escuela-nautica-blanes-timon-hd.webp";

  // The three steps of the day, numbered because they are a real sequence.
  const steps = p?.course?.steps ?? [];
  const stepCards: FactCard[] = steps.map((step, i) => ({
    label: `${i + 1} / ${steps.length}`,
    headline: step.title,
    body: step.description,
    art: (["notebook", "helm", "sail"] as const)[i] ?? "sail",
  }));

  // What the licence lets you do and where it stops (the course and the exam are told above).
  const allows = p?.allows;
  const limitCards: FactCard[] =
    b && allows
      ? [
          {
            label: b.rangeLabel,
            figure: b.rangeFigure,
            unit: b.rangeUnit,
            headline: b.rangeNote,
            art: "range",
          },
          {
            label: b.lengthLabel,
            figure: b.lengthFigure,
            unit: b.lengthUnit,
            headline: b.lengthNote,
            art: "length",
          },
          {
            label: allows.daylightLabel,
            headline: allows.items[2],
            body: allows.limits.title,
            art: "daylight",
          },
          { label: allows.title, headline: allows.items[3], art: "jetski" },
        ]
      : [];

  const faq = p?.faq || [];
  const jsonLd = [
    generateBreadcrumbSchema([
      { name: t.nav.home, url: generateCanonicalUrl("home", language) },
      { name: p?.navLabel || "Titulín", url: canonical },
    ]),
    generateFAQSchema(faq.map(f => ({ question: f.q, answer: f.a }))),
  ];

  return (
    <PageShell
      seo={
        <SEO
          title={p?.seoTitle || p?.hero?.title || "Licencia de Navegación (Titulín)"}
          description={p?.seoDescription || p?.hero?.subtitle || ""}
          keywords={p?.navLabel}
          canonical={canonical}
          ogImage={`${BASE_DOMAIN}${heroImage}`}
          hreflang={hreflangLinks}
          jsonLd={jsonLd}
        />
      }
    >
      <PageHero
        variant="framed"
        media={
          <img
            src={heroImageHd}
            alt=""
            width={1620}
            height={2604}
            decoding="async"
            draggable={false}
          />
        }
        title={<HeroTitle text={p?.hero?.title} />}
        // The licence name stays on one line, so the h1 scales with the viewport: about 11.5em, 13.5em with an article.
        titleClassName={`!leading-[1.05] ${
          /^Licencia/.test(p?.hero?.title ?? "")
            ? "text-[length:min(calc((100vw_-_56px)_/_12),60px)] partido:max-w-[12em] partido:text-[length:clamp(38px,4.1vw,64px)] bajo:!text-[length:3.6vw]"
            : "text-[length:min(calc((100vw_-_56px)_/_14),52px)] partido:max-w-[14em] partido:text-[length:clamp(34px,3.6vw,56px)] bajo:!text-[length:3.2vw]"
        }`}
        subtitle={p?.hero?.subtitle}
        actions={
          <>
            {p?.heroBadges && (
              <ul className="mb-[10px] flex list-none gap-[8px]">
                <HeroBadge figure="6" lines={p.heroBadges.hours} />
                {plans ? (
                  <HeroBadge
                    figure={
                      <>
                        {Math.round(SCHOOL_WAITLIST_DISCOUNT * 100)}
                        <span className="ml-px text-[12px]">%</span>
                      </>
                    }
                    lines={plans.heroBadge}
                  />
                ) : (
                  <HeroBadge figure="0" lines={p.heroBadges.exams} />
                )}
              </ul>
            )}
            {/* One action. es/ca/en: the waiting-list form of the school's hub (#lista-de-espera).
                Other languages have no school: the boats the licence covers. */}
            <Link
              href={schoolHub ? schoolHub.waitlistUrl : licensedFleetPath}
              className={`${PILL_CTA} bajo:!h-[48px]`}
              data-testid="cta-hero-titulin"
            >
              {school && schoolHub ? school.waitlistCta : p?.fleet?.cta}
              <ArrowRight
                className={`h-[20px] w-[20px] shrink-0 ${PILL_ARROW}`}
                aria-hidden="true"
              />
            </Link>
          </>
        }
      />

      {/* THE THREE STEPS: no visible heading (the cards say it), kept for the outline. */}
      <Sheet
        tone="background"
        next={plans ? "muted" : "background"}
        pad="none"
        contained
        className="py-10 sm:py-16"
        aria-labelledby="titulin-steps-title"
      >
        <h2 id="titulin-steps-title" className="sr-only">
          {p?.paths?.title}
        </h2>
        <TitulinFacts
          cards={stepCards}
          flow
          cardClassName="bg-muted dark:bg-card sm:max-md:flex-row sm:max-md:items-center sm:max-md:gap-6 lg:p-7"
          artClassName="w-full max-w-[15rem] self-center max-sm:mt-6 sm:max-md:w-[12rem] md:mt-6 lg:mt-8 lg:max-w-[18rem] bajo:!max-w-[10rem]"
          columns="md:grid-cols-3"
          autoplayMs={3000}
          textHeadlineClassName="text-[length:calc(clamp(1.25rem,5.9vw,1.5rem)_-_var(--fs-cut))] leading-[1.125] md:text-[1.25rem] md:max-lg:min-h-[2.25em] lg:text-[1.375rem] xl:text-[1.625rem]"
        />
      </Sheet>

      {/* THE PLANS of the school (es/ca/en): expected prices, nothing can be booked and the lead says so. */}
      {plans && schoolHub && school && isSchoolHubLang(language) && (
        <Sheet
          tone="muted"
          next="background"
          pad="md"
          contained
          containerClassName="max-w-[70rem]"
          aria-labelledby="titulin-plans-title"
        >
          <PlansTiers
            copy={plans}
            lang={language}
            headingId="titulin-plans-title"
            cta={school.waitlistCta}
            waitlistUrl={schoolHub.waitlistUrl}
            schoolLink={{ href: schoolHub.url, label: school.cta }}
          />
        </Sheet>
      )}

      {/* WHAT IT IS: the four limits, all in view from sm. */}
      <Sheet tone="background" next="navy" contained aria-labelledby="titulin-what-title">
        <Rise className="mx-auto max-w-3xl text-center">
          <h2 id="titulin-what-title" className={H2}>
            {p?.whatIs?.title}
          </h2>
          <PhoneLead text={p?.whatIs?.body} className="mx-auto mt-5 max-w-[45rem]" />
        </Rise>

        <Rise className="mt-10 sm:mt-14">
          <TitulinFacts
            cards={limitCards}
            flow
            cardClassName="bg-muted p-6 dark:bg-card sm:p-6"
            artClassName="-mx-6 -mb-6 mt-4 w-[calc(100%+3rem)]"
            columns="sm:grid-cols-2 lg:grid-cols-4"
            autoplayMs={3000}
          />
          {b && (
            <p className="mt-8 text-center text-base font-medium text-foreground">
              <span className="block sm:inline">{b.validStatement}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                {" · "}
              </span>
              <span className="block sm:inline">{b.expiryStatement}</span>
            </p>
          )}
        </Rise>
      </Sheet>

      {/* NEW RULE (RD 1188/2025): navy band, the note as its own light panel. */}
      <Sheet
        tone="navy"
        next="background"
        contained
        className="overflow-x-clip"
        aria-labelledby="titulin-rule-title"
      >
        <div className="grid items-center gap-10 max-md:text-center md:grid-cols-[6fr_5fr] lg:gap-16">
          <Rise x={-24} y={0}>
            <h2 id="titulin-rule-title" className={H2}>
              {p?.newRule?.title}
            </h2>
            <p
              className={`mt-5 max-w-xl text-base leading-relaxed text-pretty max-md:mx-auto max-sm:hidden sm:text-lg ${ON_NAVY_SOFT}`}
            >
              {p?.newRule?.body}
            </p>
          </Rise>
          <Rise x={24} y={0} delay={0.1}>
            <p
              className={`${PANEL_ON_NAVY} p-6 text-base font-medium leading-relaxed text-pretty sm:p-8 sm:text-lg`}
            >
              {p?.newRule?.note}
            </p>
          </Rise>
        </div>
      </Sheet>

      {/* THE BOATS THE LICENCE COVERS: live fleet, tall photo cards */}
      <Sheet
        tone="background"
        next="background"
        contained
        id="titulin-flota"
        className="scroll-mt-24 max-sm:pb-[2.4rem]"
        aria-labelledby="titulin-fleet-title"
      >
        <Rise>
          <TitulinBoats
            heading={
              <h2 id="titulin-fleet-title" className={H2}>
                {p?.fleet?.title}
              </h2>
            }
            lead={<PhoneLead text={p?.fleet?.body} />}
          />
        </Rise>
      </Sheet>

      {/* FAQ: navy aside + folded cards, as the home (born folded, answers stay in the DOM) */}
      <FaqSheet
        items={faq.map(f => ({ question: f.q, answer: f.a }))}
        idPrefix="titulin"
        ctaClassName="max-sm:min-h-11 max-sm:gap-1 max-sm:rounded-[calc(14.67px*var(--rs,1))] max-sm:px-4 max-sm:py-2"
        subtitleClassName="max-sm:max-w-none max-sm:[text-wrap:wrap]"
        questionClassName="max-sm:[text-wrap:wrap]"
        sheetClassName="max-sm:relative max-sm:z-10 max-sm:rounded-b-[calc(26.67px*var(--rs,1))] max-sm:[--sq:2.5rem] max-sm:shadow-[0_18px_24px_-18px_rgb(15_23_42/0.28)]"
        title={p?.faqTitle}
        tone="background"
        next="muted"
      />

      {/* FINAL CTA: closes over the footer colour; the school is a text link, not a second button */}
      <Sheet tone="muted" next="footer" contained aria-labelledby="titulin-final-title">
        <Rise className="text-center">
          <h2 id="titulin-final-title" className={`${H2} xl:whitespace-nowrap`}>
            {p?.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty max-sm:hidden sm:text-lg">
            {p?.ctaText}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener"
              className={`${PILL_CTA} max-w-[420px]`}
              data-testid="cta-final-titulin"
            >
              {p?.ctaButton}
              <ArrowRight
                className={`h-[20px] w-[20px] shrink-0 ${PILL_ARROW}`}
                aria-hidden="true"
              />
            </a>
            {school && schoolHub && (
              <Link
                href={schoolHub.url}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none"
                data-testid="link-final-titulin-school"
              >
                {school.cta}
              </Link>
            )}
          </div>
        </Rise>
      </Sheet>
    </PageShell>
  );
}
