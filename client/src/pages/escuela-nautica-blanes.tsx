import { useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { SchoolWaitlistForm } from "@/components/SchoolWaitlistForm";
import NotFound from "@/pages/not-found";
import {
  Callout,
  DefList,
  FaqList,
  FaqSheet,
  H2,
  NavyButton,
  ON_NAVY_SOFT,
  PANEL_ON_NAVY,
  PILL_LINK,
  PageHero,
  PageShell,
  Rise,
  RuledPanel,
  Sheet,
  StepList,
} from "@/components/page";
import { useLanguage } from "@/hooks/use-language";
import { cn } from "@/lib/utils";
import { BASE_DOMAIN } from "@/utils/seo-config";
import {
  escolaNauticaHubCopy,
  schoolHubJsonLd,
  schoolPrice,
  SCHOOL_PRICES,
  ESCOLA_NAUTICA_HUB_LANGS,
} from "@shared/escolaNauticaHub";
import { SCHOOL_HUB_WAITLIST_ANCHOR, escolaNauticaUrl } from "@shared/escolaNauticaLinks";
import { getLocalizedPath, getSchoolHubPath, isSchoolHubLang } from "@shared/i18n-routes";
import { HREFLANG_CODES } from "@shared/seoConstants";

const SUBHEAD = "font-heading text-xl font-semibold leading-snug text-foreground text-balance";
const PRICE =
  "whitespace-nowrap py-4 text-right font-heading text-lg font-semibold tabular-nums text-foreground sm:text-2xl";
const PROSE = "text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg";

/**
 * Hub of Escola Nàutica Blanes: the course page of the school inside this site (es/ca/en only; in the
 * other five languages the route is a 404, see PageResolver in App.tsx and shared/i18n-routes.ts).
 *
 * All copy, the SSR meta, the crawler body and the JSON-LD come from shared/escolaNauticaHub.ts, so the
 * server and this page cannot drift. The school is NOT authorised yet: the copy is future tense with its
 * status first, there is no date or seat, the prices are the school's EXPECTED ones, and the only action is the waiting list (the form at the
 * foot, #lista-de-espera). Layout follows the page kit: navy hero (no photo exists of the school yet),
 * status, the course as a real sequence, expected prices, requirements and what the licence allows, how to get there from
 * Lloret and Malgrat, the visitor's version, the "trae a un amigo" programme with its conditions (the
 * school's own words, see shared/escolaNauticaHubProgram.ts), folded FAQ, form band with the data notice.
 *
 * The school's own site is the main one and this page mirrors it (gemela.test.ts). The form reads `ref` and `utm_*`
 * from this URL, and the anchors #lista-de-espera, #trae-a-un-amigo and #condiciones are stable.
 */

export default function EscuelaNauticaBlanesPage() {
  const { language, localizedPath } = useLanguage();

  // Arriving with an anchor (#lista-de-espera from the pillar, #trae-a-un-amigo or #condiciones from the
  // school's old links): the lazy chunk mounts after the browser looked for it, so scroll here (CSS
  // scroll-behavior already honours prefers-reduced-motion).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  const c = escolaNauticaHubCopy(language);
  const hubPath = getSchoolHubPath(language);
  if (!c || !hubPath || !isSchoolHubLang(language)) return <NotFound />;

  // Explicit hreflang: the auto-generated one would advertise all 8 languages.
  const hreflang = [
    ...ESCOLA_NAUTICA_HUB_LANGS.map(l => ({
      lang: HREFLANG_CODES[l],
      url: `${BASE_DOMAIN}${getSchoolHubPath(l)}`,
    })),
    { lang: "x-default", url: `${BASE_DOMAIN}${getSchoolHubPath("es")}` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": schoolHubJsonLd(language, BASE_DOMAIN),
  };

  return (
    <PageShell
      seo={
        <SEO
          title={c.seoTitle}
          description={c.seoDescription}
          canonical={`${BASE_DOMAIN}${hubPath}`}
          hreflang={hreflang}
          jsonLd={jsonLd}
        />
      }
    >
      {/* HERO: the status first (it is the first thing the subtitle says), one action, the licence's limits */}
      <PageHero
        variant="navy"
        size="h1"
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        facts={c.facts}
        next="background"
      >
        <div className="mt-8 flex justify-center">
          <NavyButton href={`#${SCHOOL_HUB_WAITLIST_ANCHOR}`} data-testid="cta-hero-school">
            {c.hero.cta}
          </NavyButton>
        </div>
      </PageHero>

      {/* WHERE THE SCHOOL STANDS: who is behind it, in plain words */}
      <Sheet tone="background" next="muted" contained aria-labelledby="school-status-title">
        <Rise className="max-w-3xl">
          <h2 id="school-status-title" className={H2}>
            {c.status.title}
          </h2>
          <Callout className="mt-6">{c.status.callout}</Callout>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {c.status.body}
          </p>
        </Rise>
      </Sheet>

      {/* THE COURSE: a real sequence (theory, practice, licence), so the numbers carry information */}
      <Sheet tone="muted" next="background" contained aria-labelledby="school-course-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-course-title" className={H2}>
              {c.course.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              {c.course.intro}
            </p>
          </Rise>
          <Rise>
            <StepList steps={c.course.steps} />
          </Rise>
        </div>
      </Sheet>

      {/* EXPECTED PRICES: the school's own figures; nothing can be booked, and the note says so */}
      <Sheet tone="background" next="muted" contained aria-labelledby="school-prices-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-prices-title" className={H2}>
              {c.prices.title}
            </h2>
            <p className={cn("mt-4 max-w-md", PROSE)}>{c.prices.note}</p>
            <a
              href={escolaNauticaUrl(language, "hub")}
              className={cn(PILL_LINK, "mt-6")}
              data-testid="link-school-site"
            >
              {c.prices.siteLink}
            </a>
          </Rise>
          <Rise className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full" aria-labelledby="school-prices-title">
                <thead>
                  <tr className="border-b border-border align-bottom text-sm text-muted-foreground">
                    <th scope="col" className="py-3 pl-5 pr-2 text-left font-medium sm:pl-6">
                      {c.prices.planColumn}
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-medium">
                      {c.prices.weekday}
                    </th>
                    <th scope="col" className="py-3 pl-2 pr-5 text-right font-medium sm:pr-6">
                      {c.prices.weekend}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.prices.plans.map((plan, i) => (
                    <tr key={plan.name} className="border-b border-border last:border-b-0">
                      <th scope="row" className="py-4 pl-5 pr-2 text-left font-normal sm:pl-6">
                        <span className="block font-heading text-base font-semibold leading-snug text-foreground">
                          {plan.name}
                        </span>
                        <span className="mt-1 block text-sm leading-snug text-muted-foreground text-pretty">
                          {plan.desc}
                        </span>
                      </th>
                      <td className={cn(PRICE, "px-2")}>
                        {schoolPrice(language, SCHOOL_PRICES[i].weekday)}
                      </td>
                      <td className={cn(PRICE, "pl-2 pr-5 sm:pr-6")}>
                        {schoolPrice(language, SCHOOL_PRICES[i].weekend)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DefList items={c.prices.details} />
          </Rise>
        </div>
      </Sheet>

      {/* WHAT YOU NEED + WHAT THE LICENCE ALLOWS (links to the pillar for the full explanation) */}
      <Sheet tone="muted" next="background" contained aria-labelledby="school-req-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-req-title" className={H2}>
              {c.requirements.title}
            </h2>
          </Rise>
          <Rise>
            <DefList items={c.requirements.items} />
          </Rise>
        </div>
        <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-allows-title" className={H2}>
              {c.allows.title}
            </h2>
          </Rise>
          <Rise>
            <p className="text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              {c.allows.body}
            </p>
            <Link
              href={getLocalizedPath("navigationLicense", language)}
              className={cn(PILL_LINK, "mt-6")}
              data-testid="link-school-pillar"
            >
              {c.allows.pillarLink}
            </Link>
          </Rise>
        </div>
      </Sheet>

      {/* HOW TO GET THERE: the two towns the school will serve (the school's own directions) */}
      <Sheet tone="background" next="muted" contained aria-labelledby="school-towns-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-towns-title" className={H2}>
              {c.towns.title}
            </h2>
            <p className={cn("mt-4 max-w-md", PROSE)}>{c.towns.intro}</p>
          </Rise>
          <Rise>
            <DefList items={c.towns.items} />
          </Rise>
        </div>
      </Sheet>

      {/* THE VISITOR'S VERSION: passport, English, what the licence is not */}
      <Sheet tone="muted" next="background" contained aria-labelledby="school-tourists-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-tourists-title" className={H2}>
              {c.tourists.title}
            </h2>
            <p className={cn("mt-4 max-w-md", PROSE)}>{c.tourists.lead}</p>
          </Rise>
          <Rise className="space-y-8">
            {c.tourists.blocks.map(block => (
              <div key={block.title}>
                <h3 className={cn(SUBHEAD, "mb-3")}>{block.title}</h3>
                <RuledPanel items={block.items} />
              </div>
            ))}
          </Rise>
        </div>
      </Sheet>

      {/* TRAE A UN AMIGO: the school's programme and its conditions, in its own words */}
      <Sheet
        id="trae-a-un-amigo"
        tone="background"
        next="muted"
        contained
        aria-labelledby="school-program-title"
      >
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="school-program-title" className={H2}>
              <span className="block">{c.program.titleA}</span>{" "}
              <span className="block">{c.program.titleB}</span>
            </h2>
            <p className={cn("mt-4 max-w-md", PROSE)}>{c.program.lead}</p>
            <Callout className="mt-6">{c.program.earlyBird}</Callout>
          </Rise>
          <Rise className="space-y-8">
            <DefList items={c.program.split} />
            <div>
              <h3 className={cn(SUBHEAD, "mb-3")}>{c.program.howTitle}</h3>
              <div className="space-y-3">
                {c.program.how.map(p => (
                  <p key={p} className={PROSE}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className={cn(SUBHEAD, "mb-3")}>{c.program.customerTitle}</h3>
              <div className="space-y-3">
                {c.program.customer.map(p => (
                  <p key={p} className={PROSE}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Rise>
        </div>
        <div
          id="condiciones"
          className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16"
        >
          <Rise>
            <h3 className={SUBHEAD}>{c.program.conditionsTitle}</h3>
          </Rise>
          <Rise>
            <RuledPanel items={c.program.conditions} />
          </Rise>
        </div>
        <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h3 id="school-program-faq-title" className={SUBHEAD}>
              {c.program.faqTitle}
            </h3>
          </Rise>
          <div>
            <FaqList
              idPrefix="school-program"
              items={c.program.faq.map(f => ({ question: f.q, answer: f.a }))}
            />
          </div>
        </div>
      </Sheet>

      {/* FAQ: born folded, the answers stay in the DOM (and in the FAQPage JSON-LD) */}
      <FaqSheet
        items={c.faq.map(f => ({ question: f.q, answer: f.a }))}
        idPrefix="school"
        title={c.faqTitle}
        tone="muted"
        next="navy"
      />

      {/* THE ONLY ACTION: the waiting list. Nothing is sold: no seat and no payment. */}
      <Sheet
        id={SCHOOL_HUB_WAITLIST_ANCHOR}
        tone="navy"
        next="footer"
        contained
        aria-labelledby="school-form-title"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <Rise x={-24} y={0}>
            <h2 id="school-form-title" className={H2}>
              {c.form.title}
            </h2>
            <p
              className={cn(
                "mt-5 max-w-md text-base leading-relaxed text-pretty sm:text-lg",
                ON_NAVY_SOFT
              )}
            >
              {c.form.intro}
            </p>
            <p className="mt-4 max-w-md font-heading text-lg font-semibold leading-snug text-balance">
              {c.program.earlyBird}
            </p>
            <p className="mt-2 text-sm">
              <a
                href="#condiciones"
                className="underline underline-offset-4 hover:no-underline"
                data-testid="school-conditions-link"
              >
                {c.program.conditionsTitle}
              </a>
            </p>
          </Rise>
          <Rise>
            <div className={cn(PANEL_ON_NAVY, "p-6 sm:p-8")}>
              <SchoolWaitlistForm
                copy={c.form}
                language={language}
                privacyHref={localizedPath("privacyPolicy")}
              />
            </div>
            <section aria-labelledby="school-data-title" className="mt-6">
              <h3 id="school-data-title" className="font-heading text-base font-semibold">
                {c.dataInfo.title}
              </h3>
              <dl
                className={cn(
                  "mt-3 divide-y divide-primary-foreground/15 text-sm leading-relaxed",
                  ON_NAVY_SOFT
                )}
              >
                {c.dataInfo.items.map(item => (
                  <div
                    key={item.title}
                    className="grid gap-1 py-2.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-medium text-primary-foreground dark:text-foreground">
                      {item.title}
                    </dt>
                    <dd className="text-pretty">{item.desc}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </Rise>
        </div>
      </Sheet>
    </PageShell>
  );
}
