import {
  CtaSheet,
  Fold,
  NavyButton,
  HERO_PILL,
  HERO_PILL_DISC,
  HeroBadge,
  PageHero,
  PILL_ON_NAVY,
} from "@/components/page";
import { useState, type ImgHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import RelatedContent from "@/components/RelatedContent";
import { PlansComparison } from "@/components/boat-club/PlansComparison";
import { CostPerOuting } from "@/components/boat-club/CostPerOuting";
import { BOAT_CLUB_MONTHLY_EUR, boatClubOffersJsonLd } from "@shared/boatClubPricing";
import { keepBoatClub } from "@shared/framedHero";
import {
  BUSINESS_RATING_STR,
  BUSINESS_REVIEW_COUNT_STR,
  GBP_PROFILE_URL,
} from "@shared/businessProfile";
import BoatClubWaitlistModal from "@/components/BoatClubWaitlistModal";
import TitulinFacts from "@/components/TitulinFacts";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { openWhatsApp } from "@/utils/whatsapp";
import { trackEvent, trackWhatsAppClick } from "@/utils/analytics";
import { generateHreflangLinks, generateCanonicalUrl, BASE_DOMAIN } from "@/utils/seo-config";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/utils/seo-schemas";

/** One pictogram per step, in order (TitulinIllustrations). */
const HOW_ART = ["clipboard", "calendar", "sail"] as const;

const SECTION = "px-4 py-10 sm:px-6 sm:py-12 lg:py-16";
const H2 =
  "text-center font-heading text-h2 font-semibold tracking-tight text-foreground text-balance";

// The WhatsApp message goes to the owner: Spanish for Spanish visitors, English for the rest.
const WA_MESSAGE = {
  es: "¡Hola! Me gustaría información sobre el Boat Club de Costa Brava Rent a Boat.",
  en: "Hi! I'd like some information about the Costa Brava Rent a Boat Boat Club.",
} as const;

const FONDO = "/images/boat-club/boat-club-blanes-fondo-desktop.webp";
const FONDO_MOBILE = "/images/boat-club/boat-club-blanes-fondo-mobile.webp";
// Landscape photo for og:image and the Service schema (mirrored in server/seoInjector.ts).
const OG_IMAGE = "/images/boat-club/boat-club-blanes-hero.webp";

// react-dom 18.3 drops camelCase `fetchPriority`: the lowercase attribute is the one that reaches the DOM.
const HIGH_PRIORITY = { fetchpriority: "high" } as unknown as ImgHTMLAttributes<HTMLImageElement>;

/** In every locale compare[1] is the club column (same order as es.ts, length guarded by the copy test). */
/** A requirement or FAQ answer may carry one "[[link text]]" marker that points to the licence page (stripped from the JSON-LD). */
function withLink(text: string, href: string) {
  const m = /\[\[(.+?)\]\]/.exec(text);
  if (!m) return text;
  return (
    <>
      {text.slice(0, m.index)}
      <a
        href={href}
        className="font-medium underline underline-offset-4 hover:decoration-2 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {m[1]}
      </a>
      {text.slice(m.index + m[0].length)}
    </>
  );
}

const CLUB_COLUMN = 1;

/**
 * Landing of the Costa Brava Boat Club (subscription boat club, pre-launch). Nothing is sold
 * here: the page captures a waitlist through BoatClubWaitlistModal and a WhatsApp tap-out.
 * Copy lives in i18n `boatClubPage`; its forbidden wording (all-risk insurance, ownership,
 * unlimited, member counts) is guarded by shared/boatClubCopy.test.ts.
 *
 * Reading order: hero (what it is) > how it works + what the fee covers > plans (the decision)
 * > is it for me (club vs rental vs owning, requirements) > questions > close. One waitlist
 * action, repeated only at the decision points (hero, plans, close).
 */
export default function BoatClubPage() {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const s = t.boatClubPage;
  const heroTitle = s.hero.title.match(/^(.+?)\.\s+(.+)$/);

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  /** Plan whose button opened the waitlist (index in [...plans, offSeason]); -1 from the generic buttons. */
  const [waitlistPlan, setWaitlistPlan] = useState(-1);

  const hreflangLinks = generateHreflangLinks("boatClub");
  const canonical = generateCanonicalUrl("boatClub", language);

  const openWaitlist = (plan = -1) => {
    trackEvent("boat_club_waitlist_open", { plan });
    setWaitlistPlan(plan);
    setWaitlistOpen(true);
  };
  const askWhatsApp = (source: string) => {
    trackWhatsAppClick(source);
    openWhatsApp(language === "es" ? WA_MESSAGE.es : WA_MESSAGE.en);
  };

  const jsonLd = [
    generateBreadcrumbSchema([
      { name: t.nav.home, url: generateCanonicalUrl("home", language) },
      { name: s.navLabel, url: canonical },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${BASE_DOMAIN}/#service-boat-club`,
      name: s.hero.title,
      serviceType: s.navLabel,
      description: s.seoDescription,
      url: canonical,
      image: `${BASE_DOMAIN}${OG_IMAGE}`,
      provider: { "@type": "LocalBusiness", "@id": `${BASE_DOMAIN}/#organization` },
      areaServed: { "@type": "Place", name: "Blanes, Costa Brava" },
      offers: boatClubOffersJsonLd(
        s.plans.map(p => p.name),
        canonical,
        s.offSeason.name
      ),
    },
    generateFAQSchema(
      s.faq.map(f => ({ question: f.q, answer: f.a.replace(/\[\[(.+?)\]\]/g, "$1") }))
    ),
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={s.seoTitle}
        description={s.seoDescription}
        keywords={s.navLabel}
        canonical={canonical}
        ogImage={`${BASE_DOMAIN}${OG_IMAGE}`}
        hreflang={hreflangLinks}
        jsonLd={jsonLd}
      />
      <Navigation />
      <main id="main-content">
        <PageHero
          variant="framed"
          mediaClassName="partido:left-[28%]"
          scrimClassName="partido:w-[42%] partido:via-cielo/80 partido:via-35%"
          media={
            <picture>
              <source media="(orientation: portrait)" srcSet={FONDO_MOBILE} />
              <img
                src={FONDO}
                alt=""
                className="!object-[50%_100%] md:portrait:!object-[50%_75%] dark:brightness-[0.55] partido:!object-[72%_100%]"
                width={2400}
                height={1340}
                decoding="async"
                draggable={false}
                {...HIGH_PRIORITY}
              />
            </picture>
          }
          titleClassName="text-[length:clamp(27px,8.2vw,40px)] sm:text-[48px] partido:!max-w-[13.5em] partido:!text-[length:clamp(34px,3.7vw,56px)] bajo:!text-[length:3.3vw] leading-[1.05]"
          title={
            /* The place, then the promise. */
            heroTitle ? (
              <>
                <span className="block">{keepBoatClub(heroTitle[1])}</span>
                <span className="block">{heroTitle[2]}</span>
              </>
            ) : (
              s.hero.title
            )
          }
          subtitle={
            <>
              <span className="partido:hidden bajo:!inline">{s.hero.subtitleShort}</span>
              <span className="hidden partido:inline bajo:!hidden">{s.hero.subtitle}</span>
            </>
          }
          actions={
            <>
              <ul className="mb-[10px] flex list-none gap-[8px] [&>li:first-child]:flex-none [&>li:first-child]:pr-[16px] max-[374px]:[&>li:first-child]:pr-[12px]">
                <HeroBadge
                  figure={
                    <>
                      {Math.min(...BOAT_CLUB_MONTHLY_EUR)}
                      <span className="ml-px text-[12px]">€</span>
                    </>
                  }
                  lines={s.hero.feeBadge}
                />
                <li className="flex min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => askWhatsApp("boat_club_hero")}
                    aria-label={s.ctaWhatsapp}
                    className={HERO_PILL}
                  >
                    {s.hero.askShort}
                    <span className={HERO_PILL_DISC}>
                      <SiWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              </ul>
              <button type="button" onClick={() => openWaitlist()} className={`${PILL_CTA} bajo:!h-[48px]`}>
                {s.cta}
                <ArrowRight
                  className={`h-[20px] w-[20px] shrink-0 ${PILL_ARROW}`}
                  aria-hidden="true"
                />
              </button>
            </>
          }
        />

        {/* HOW IT WORKS + WHAT THE FEE COVERS: a gallery of cards with animated pictograms (same family as the titulin page) */}
        <section
          className={`${SECTION} relative z-10 rounded-b-[calc(26.67px*var(--rs,1))] bg-background`}
          aria-labelledby="bc-how-title"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="bc-how-title"
              className="font-heading text-h2 font-semibold tracking-tight text-foreground text-balance"
            >
              {s.howTitle}
            </h2>
            <div className="mt-8 sm:mt-10">
              <TitulinFacts
                cards={s.steps.map((step, i) => ({
                  label: `${i + 1} / ${s.steps.length}`,
                  headline: step.title,
                  body: step.text,
                  art: HOW_ART[i] ?? "sail",
                }))}
                cardClassName="min-h-[32rem] bg-muted dark:bg-card sm:min-h-[27rem] lg:min-h-[26.5rem]"
                artClassName="max-sm:bottom-[2.7rem] lg:inset-x-auto lg:left-1/2 lg:h-48 lg:w-72 lg:-translate-x-1/2"
                columns="sm:grid-cols-3"
                autoplayMs={3000}
                textHeadlineClassName="text-[length:calc(1.75rem_-_var(--fs-cut))] max-sm:text-[length:calc(clamp(1.25rem,5.9vw,1.75rem)_-_var(--fs-cut))] leading-[1.125]"
              />
            </div>
          </div>
        </section>

        {/* PLANS: the decision. The only tinted band on the page, one navy panel with a tab per plan. */}
        <section
          className={`${SECTION} -mt-10 rounded-b-[calc(26.67px*var(--rs,1))] bg-muted/50 pt-20 sm:pt-[5.5rem] lg:pt-[6.5rem]`}
          aria-labelledby="bc-plans-title"
        >
          <div className="mx-auto max-w-5xl">
            <PlansComparison
              heading={
                <h2
                  id="bc-plans-title"
                  className={`${H2} max-sm:text-[length:calc(clamp(1rem,6.2vw,1.5rem)_-_var(--fs-cut))]`}
                >
                  {s.plansTitle}
                </h2>
              }
              plans={s.plans}
              offSeason={s.offSeason}
              copy={s.pricing}
              lang={language}
              label={s.plansTitle}
              onCta={openWaitlist}
              ctaNote={s.ctaNote}
              footnote={s.plansFootnote}
            />
            {/* The two rules that decide the purchase, in plain sight: weekends and the sign-up fee. */}
            <div className="mt-8 grid gap-6 border-t border-border pt-6 md:grid-cols-2 md:gap-10">
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground lg:leading-[calc(20px_-_var(--fs-cut))]">
                  {s.weekendTitle}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
                  {s.weekendNote}
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground lg:leading-[calc(20px_-_var(--fs-cut))]">
                  {s.signupTitle}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
                  {s.signupNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IS IT FOR ME: club vs renting vs owning (the club column is the one that matters), then the requirements */}
        <section className={SECTION} aria-labelledby="bc-compare-title">
          <div className="mx-auto max-w-5xl">
            <h2 id="bc-compare-title" className={H2}>
              {s.compareTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground text-pretty">
              {s.compareIntro}
            </p>
            {/* One card per option: header (title + the one-line answer) over a rule, then the explanation.
                From md the two rows are a subgrid, so the rules line up across the three cards. */}
            <div className="mt-6 grid gap-3 sm:mt-8 md:grid-cols-3 md:grid-rows-[auto_auto_1fr] md:gap-x-4 md:gap-y-0">
              {s.compare.map((c, i) => (
                <article
                  key={c.title}
                  aria-label={c.title}
                  className={`flex min-w-0 flex-col rounded-[20px] p-5 sm:p-6 md:row-span-3 md:grid md:grid-rows-subgrid ${
                    i === CLUB_COLUMN ? "bg-cielo" : "bg-panel"
                  }`}
                >
                  <header className="contents">
                    <p className="font-heading text-[length:calc(28px_-_var(--fs-cut))] font-semibold leading-[1.1] text-foreground text-balance">
                      {c.lead}
                    </p>
                    <h3 className="mt-3 flex min-h-6 items-center border-b border-border pb-5 text-[length:calc(18px_-_var(--fs-cut))] font-medium text-foreground">
                      {c.title}
                    </h3>
                  </header>
                  <p className="pt-4 text-[length:calc(14px_-_var(--fs-cut))] leading-5 text-muted-foreground text-pretty">
                    {c.text}
                  </p>
                </article>
              ))}
            </div>

            <CostPerOuting planNames={s.plans.map(p => p.name)} copy={s.outing} lang={language} />

            <div className="mt-6 grid gap-3 rounded-[20px] bg-panel p-5 sm:mt-8 sm:p-6 lg:grid-cols-[16rem_1fr] lg:gap-10 lg:p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground text-balance">
                {s.requirementsTitle}
              </h3>
              <ul className="divide-y divide-border">
                {s.requirements.map(r => (
                  <li
                    key={r}
                    className="py-2.5 leading-relaxed text-foreground first:pt-0 last:pb-0 text-pretty sm:py-3"
                  >
                    {withLink(r, localizedPath("navigationLicense"))}
                  </li>
                ))}
              </ul>
            </div>

            {/* The only social proof that exists: the rental business's Google rating (shared/businessProfile.ts). */}
            <div className="mt-6 sm:mt-8">
              <h3 className="font-heading text-xl font-semibold text-foreground text-balance">
                {s.proof.title}
              </h3>
              <p className="mt-2 max-w-2xl text-muted-foreground text-pretty">
                {s.proof.text
                  .replace("{rating}", BUSINESS_RATING_STR)
                  .replace("{count}", BUSINESS_REVIEW_COUNT_STR)}{" "}
                <a
                  href={GBP_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4 hover:decoration-2 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {s.proof.link}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* FAQ: native <details>, born folded; answers stay in the DOM for SEO/JSON-LD */}
        <section
          className={`${SECTION} relative z-10 rounded-b-[calc(26.67px*var(--rs,1))] bg-background`}
          aria-labelledby="bc-faq-title"
        >
          <div className="mx-auto max-w-5xl">
            <h2 id="bc-faq-title" className={H2.replace("text-center", "text-left")}>
              {s.faqTitle}
            </h2>
            <div className="mt-6 grid items-start gap-[8px] sm:mt-8 sm:gap-[10px] lg:grid-cols-2">
              {s.faq.map((f, i) => (
                <Fold
                  key={f.q}
                  id={`bc-faq-${i}`}
                  title={f.q}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <p>{withLink(f.a, localizedPath("navigationLicense"))}</p>
                </Fold>
              ))}
            </div>
          </div>
        </section>

        <CtaSheet
          titleId="bc-close-title"
          title={s.closeTitle}
          text={s.waitlist.intro}
          actions={
            <>
              <NavyButton onClick={() => openWaitlist()}>{s.cta}</NavyButton>
              <button
                type="button"
                onClick={() => askWhatsApp("boat_club_footer")}
                className={PILL_ON_NAVY}
              >
                <SiWhatsapp className="h-5 w-5" aria-hidden="true" />
                {s.ctaWhatsapp}
              </button>
            </>
          }
        />

        <RelatedContent currentPage="boatClub" variant="links" />
      </main>
      <Footer />

      <BoatClubWaitlistModal open={waitlistOpen} plan={waitlistPlan} onClose={() => setWaitlistOpen(false)} />
    </div>
  );
}
