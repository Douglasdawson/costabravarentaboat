import { SendContent } from "@/components/ui/click-effects";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { eraCopy, isLicenseFreeEraActive } from "@shared/constants";
import { Phone, Mail, MapPin, Clock, Lock, ArrowUpRight } from "lucide-react";
import LogoCostaBravaFooter from "@/components/icons/LogoCostaBravaFooter";
import {
  BravissimaIcon,
  SiFacebook,
  SiGoogle,
  SiInstagram,
  SiTiktok,
  SiTripadvisor,
  SiWhatsapp,
} from "@/components/icons/BrandIcons";
import { useTranslations } from "@/lib/translations";
import { NewsletterLegalNote } from "@/components/NewsletterLegalNote";
import CoastrentOfficeNote from "@/components/CoastrentOfficeNote";
import { useLanguage } from "@/hooks/use-language";
import { useBusinessStats } from "@/hooks/useBusinessStats";
import {
  BUSINESS_ADDRESS_FORMATTED,
  GBP_PROFILE_URL,
  REVIEW_PORTALS,
} from "@shared/businessProfile";
import CentresNLCatalunyaLogo from "@/components/icons/CentresNLCatalunyaLogo";
import ClusterNauticLogo from "@/components/icons/ClusterNauticLogo";
import DonQualitaLogo from "@/components/icons/DonQualitaLogo";
import { trackPhoneClick, trackNewsletterSignup } from "@/utils/analytics";
import { isValidEmail } from "@/utils/booking-validation";
import { openWhatsApp } from "@/utils/whatsapp";

const ring = "focus-visible:ring-2 focus-visible:ring-cta focus-visible:outline-none";
// Column heading and links share one compact size (12.5px rendered: the site-wide 1px cut is already in the calc).
const colText = "text-[length:calc(13.5px_-_var(--fs-cut))]";
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const rise: Variants = {
  // Rise only: footer text is never gated on opacity (a hidden tab would leave it blank).
  hidden: { y: 20 },
  visible: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
  testId?: string;
}

export default function Footer() {
  const t = useTranslations();
  const currentYear = new Date().getFullYear();
  const { language, localizedPath } = useLanguage();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [website, setWebsite] = useState("");
  const [newsletterEmailError, setNewsletterEmailError] = useState(false);
  const reduce = useReducedMotion();
  const { data: google } = useBusinessStats();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Own validation (form is noValidate): empty or malformed email -> inline i18n error.
    if (!newsletterEmail.trim() || !isValidEmail(newsletterEmail.trim())) {
      setNewsletterEmailError(true);
      return;
    }
    setNewsletterEmailError(false);
    setNewsletterState("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website,
          email: newsletterEmail.trim(),
          language,
          source: "footer",
        }),
      });
      if (res.ok || res.status === 409) {
        trackNewsletterSignup("footer");
        setNewsletterState("success");
      } else {
        setNewsletterState("error");
      }
    } catch {
      setNewsletterState("error");
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const infoLinks: FooterLink[] = [
    { label: t.nav.fleet, href: "#fleet" },
    { label: t.footer.destinations, to: "routes" },
    { label: t.footer.blog, to: "blog", testId: "footer-blog-link" },
    { label: t.sharedSailing.navLabel, to: "sharedSailing", testId: "footer-shared-sailing-link" },
    { label: t.footer.pricing, to: "pricing" },
    { label: t.footer.faqLabel, to: "faq", testId: "footer-faq-link" },
    {
      label: t.garantiasPage?.navLabel || "Garantías",
      to: "garantias",
      testId: "footer-garantias-link",
    },
    { label: t.nav.giftCards, to: "giftCards" },
    { label: t.nav.contact, href: "#contact" },
    { label: t.footer.customerReviews, to: "testimonials", testId: "footer-testimonials-link" },
    { label: t.footer.gallery, to: "gallery" },
  ];

  const locationLinks: FooterLink[] = [
    { label: t.footer.locations.blanes, to: "locationBlanes" },
    { label: t.footer.locations.lloret, to: "locationLloret" },
    { label: t.footer.locations.tossa, to: "locationTossa" },
    { label: t.footer.locations.malgrat, to: "locationMalgrat" },
    { label: t.footer.locations.santaSusanna, to: "locationSantaSusanna" },
    { label: t.footer.locations.calella, to: "locationCalella" },
    { label: t.footer.locations.pinedaDeMar, to: "locationPinedaDeMar" },
    { label: t.footer.locations.palafolls, to: "locationPalafolls" },
    { label: t.footer.locations.tordera, to: "locationTordera" },
    { label: t.footer.locations.barcelona, to: "locationBarcelona" },
    { label: t.footer.locations.costaBrava, to: "locationCostaBrava" },
  ];

  const serviceLinks: FooterLink[] = [
    // "Sin necesidad de licencia" stops being true on 2026-10-01 (RD 1188/2025).
    ...(isLicenseFreeEraActive()
      ? [{ label: t.boats.withoutLicense, to: "categoryLicenseFree" }]
      : []),
    { label: t.boats.withLicense, to: "categoryLicensed" },
    ...(t.captainedPage?.crossLinkLabel
      ? [{ label: t.captainedPage.crossLinkLabel, to: "categoryCaptained" }]
      : []),
    ...(t.navigationLicensePage?.navLabel
      ? [{ label: t.navigationLicensePage.navLabel, to: "navigationLicense" }]
      : []),
    { label: t.footer.boatsNearBarcelona, to: "locationBarcelona" },
    { label: t.jetskiHub?.hero?.title ?? t.nav.jetski, to: "jetskiHub" },
    { label: t.jetskiLanding?.efoil?.navLabel ?? "eFoil", to: "efoilBlanes" },
    { label: t.scootersPage?.hero?.title ?? t.nav.scooters, to: "scooters" },
    { label: t.boatClubPage?.navLabel ?? "Boat Club", to: "boatClub" },
    {
      label: t.activitiesPage?.navLabel ?? t.nav.activities,
      to: "activities",
      testId: "footer-activitatum-link",
    },
    { label: t.shopPage?.navLabel ?? t.nav.tienda, to: "tienda" },
  ];

  const columns = [
    { title: t.footer.information, links: infoLinks, cls: "", list: "" },
    // Phone: information and services side by side, the town list full width in two columns.
    {
      title: t.footer.locationsHeading,
      links: locationLinks,
      cls: "max-sm:order-3 max-sm:col-span-2",
      list: "max-sm:block max-sm:columns-2 max-sm:gap-x-6 [&>li]:break-inside-avoid max-sm:[&>li]:mb-1",
    },
    { title: t.footer.services, links: serviceLinks, cls: "max-sm:order-2", list: "" },
  ];

  const legalLinks: FooterLink[] = [
    { label: t.footer.terms, to: "termsConditions", testId: "footer-terms-link" },
    { label: t.footer.privacy, to: "privacyPolicy", testId: "footer-privacy-link" },
    { label: t.footer.cookiesPolicy, to: "cookiesPolicy", testId: "footer-cookies-link" },
    { label: t.footer.accessibility, to: "accessibility", testId: "footer-accessibility-link" },
    {
      label: t.footer.rentalConditions,
      to: "condicionesGenerales",
      testId: "footer-rental-conditions-link",
    },
    { label: t.footer.legalNotice, to: "legalNotice", testId: "footer-legal-notice-link" },
  ];

  const socials = [
    {
      href: "https://www.instagram.com/costabravarentaboat/",
      label: "Instagram",
      testId: "social-instagram",
      Icon: SiInstagram,
    },
    {
      href: "https://www.facebook.com/costabravarentaboat",
      label: "Facebook",
      testId: "social-facebook",
      Icon: SiFacebook,
    },
    {
      href: "https://www.tiktok.com/@costabravarentaboat",
      label: "TikTok",
      testId: "social-tiktok",
      Icon: SiTiktok,
    },
  ];

  const reviewPortals = [
    ...(google
      ? [
          {
            name: "Google",
            rating: google.rating,
            count: google.userRatingCount,
            url: GBP_PROFILE_URL,
            Icon: SiGoogle,
          },
        ]
      : []),
    { ...REVIEW_PORTALS.tripadvisor, Icon: SiTripadvisor },
    { ...REVIEW_PORTALS.bravissima, Icon: BravissimaIcon },
  ];
  const formatRating = (n: number) =>
    n.toLocaleString(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const linkHref = (l: FooterLink) => (l.to ? localizedPath(l.to) : (l.href ?? "#"));
  const legalClass = `hover:text-primary-foreground transition-colors min-h-11 inline-flex items-center rounded ${ring}`;

  return (
    <footer className="below-fold squircle-b rounded-b-2xl bg-foreground dark:bg-[hsl(215_45%_16%)] text-primary-foreground/80">
      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="container mx-auto px-4 pt-12 pb-24 sm:py-16 lg:px-8 max-w-7xl"
      >
        {/* Brand + newsletter */}
        <motion.div
          variants={rise}
          className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <a
              href={localizedPath("home")}
              onClick={e => {
                e.preventDefault();
                handleLogoClick();
              }}
              className={`mb-5 flex items-center pointer-coarse:py-1 hover:opacity-80 transition-opacity rounded w-fit ${ring} focus-visible:ring-offset-2`}
              data-testid="footer-logo-button"
              aria-label={t.a11y.goToHomePage}
            >
              <LogoCostaBravaFooter className="h-12" />
            </a>
            {/* Phones: the hero's short title on ONE line (its "\n" is the hero's break, not ours); sm and up keep the full description. */}
            {t.hero.titleShort && (
              <p className="mb-5 text-base leading-relaxed text-primary-foreground/70 sm:hidden">
                {t.hero.titleShort.replace(/\n/g, " ")}
              </p>
            )}
            <p
              className={`max-w-md text-base text-primary-foreground/70 mb-5 leading-relaxed text-pretty ${
                t.hero.titleShort ? "max-sm:hidden" : ""
              }`}
            >
              {eraCopy(t.footer.description, t.footer.descriptionPostEra ?? t.footer.description)}
            </p>
            {/* Our score on each review site, linked to the page it comes from. */}
            <ul
              className="flex flex-wrap gap-x-7 gap-y-2 max-sm:justify-between max-sm:gap-x-2"
              data-testid="footer-review-portals"
            >
              {reviewPortals.map(({ name, rating, count, url, Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name}: ${formatRating(rating)}/5, ${count} ${t.reviews.opinions}`}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-sm text-primary-foreground/80 transition-colors [@media(hover:hover)]:hover:text-primary-foreground ${ring}`}
                  >
                    <Icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                    <span className="leading-tight">
                      <span className="block text-base font-semibold tabular-nums text-primary-foreground">
                        {formatRating(rating)}/5
                      </span>
                      <span className="block text-xs text-primary-foreground/70">
                        {name} ({count})
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="w-full lg:max-w-md lg:justify-self-end">
            <h3 className="font-heading text-xl font-semibold text-primary-foreground mb-2 text-balance max-sm:whitespace-nowrap max-sm:text-[length:calc(clamp(0.85rem,4.2vw,1.25rem)_-_var(--fs-cut))]">
              {t.locationPages.newsletter.title}
            </h3>
            <p className="text-sm text-primary-foreground/70 mb-4">
              {t.locationPages.newsletter.subtitle}
            </p>
            {newsletterState === "success" ? (
              <p className="text-sm text-green-400">{t.locationPages.newsletter.success}</p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2" noValidate>
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                  style={{
                    position: "absolute",
                    left: "-9999px",
                    opacity: 0,
                    height: 0,
                    width: 0,
                  }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  {t.locationPages.newsletter.placeholder}
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={e => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterEmailError) setNewsletterEmailError(false);
                  }}
                  placeholder={t.locationPages.newsletter.placeholder}
                  required
                  aria-invalid={newsletterEmailError}
                  aria-describedby={
                    newsletterEmailError ? "footer-newsletter-email-error" : undefined
                  }
                  className={`bg-white/10 border rounded-[calc(14.67px*var(--rs,1))] px-5 py-3 min-h-12 text-base md:text-sm text-primary-foreground placeholder:text-primary-foreground/60 ${ring} focus:border-white/40 flex-1 min-w-0 ${newsletterEmailError ? "border-red-400" : "border-white/20"}`}
                />
                <button
                  type="submit"
                  disabled={newsletterState === "loading"}
                  className={`bg-background text-foreground hover:bg-background/90 rounded-[calc(14.67px*var(--rs,1))] inline-flex items-center justify-center gap-2 px-6 py-3 min-h-12 text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 ${ring}`}
                >
                  <SendContent
                    state={
                      newsletterState === "loading"
                        ? "sending"
                        : newsletterState === "error"
                          ? "error"
                          : "idle"
                    }
                    label={t.locationPages.newsletter.button}
                    sending={t.a11y.sending ?? "..."}
                  />
                </button>
              </form>
            )}
            {newsletterEmailError && (
              <p
                id="footer-newsletter-email-error"
                role="alert"
                className="text-xs text-red-400 mt-1"
              >
                {t.footer.newsletterEmailError}
              </p>
            )}
            {newsletterState === "error" && (
              <p className="text-xs text-red-400 mt-1">{t.locationPages.newsletter.error}</p>
            )}
            {newsletterState !== "success" && (
              <NewsletterLegalNote className="text-xs text-primary-foreground/60 mt-3" />
            )}
          </div>
        </motion.div>

        {/* Link columns + contact */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map(col => (
            <motion.nav
              key={col.title}
              variants={rise}
              aria-label={col.title}
              className={`min-w-0 ${col.cls}`}
            >
              <h3 className={`${colText} font-medium leading-6 text-primary-foreground`}>
                {col.title}
              </h3>
              <ul className={`mt-2.5 flex flex-col gap-1 ${col.list}`}>
                {col.links.map(l => (
                  <li key={`${l.to ?? l.href}-${l.label}`}>
                    <a
                      href={linkHref(l)}
                      data-testid={l.testId}
                      className={`block rounded-sm ${colText} leading-5 text-primary-foreground/65 transition-colors pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center [@media(hover:hover)]:hover:text-primary-foreground ${ring}`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}

          <motion.div
            variants={rise}
            className="col-span-2 min-w-0 max-sm:order-4 sm:col-span-3 lg:col-span-2"
          >
            <h3 className={`${colText} font-medium leading-6 text-primary-foreground`}>
              {t.footer.contact}
            </h3>
            <div className="mt-2.5 space-y-5">
              <div>
                <a
                  href="tel:+34611500372"
                  className={`font-heading text-2xl font-semibold text-primary-foreground hover:text-primary-foreground/70 transition-colors inline-flex items-center gap-2 pointer-coarse:min-h-11 rounded-sm ${ring}`}
                  data-testid="phone-call-link"
                  aria-label={`${t.a11y.callPhone} +34 611 500 372`}
                  onClick={() => trackPhoneClick()}
                >
                  <Phone className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                  +34 611 500 372
                </a>
                <p className="text-xs text-primary-foreground/60 mt-1">
                  {t.footer.callsAndWhatsapp}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openWhatsApp(t.fleet.whatsappHelpPrefill)}
                className={`inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-[calc(14.67px*var(--rs,1))] bg-whatsapp px-6 py-3 text-sm font-semibold text-cta dark:text-nav hover:brightness-95 transition ${ring}`}
              >
                <SiWhatsapp className="w-5 h-5" aria-hidden="true" />
                {t.contact.whatsapp}
              </button>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-primary-foreground/50 flex-shrink-0 mt-1.5"
                  strokeWidth={2.5}
                />
                <a
                  href="mailto:info@costabravarentaboat.com"
                  className="text-sm hover:text-primary-foreground transition-colors py-0.5 break-all pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                  data-testid="email-link"
                  aria-label={`${t.a11y.sendEmail} info@costabravarentaboat.com`}
                >
                  info@costabravarentaboat.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-primary-foreground/50 flex-shrink-0 mt-1.5"
                  strokeWidth={2.5}
                />
                <div>
                  <a
                    href="https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-primary-foreground transition-colors py-0.5 inline-block pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    data-testid="maps-link"
                    aria-label={`${t.a11y.viewOnMap}: Puerto de Blanes`}
                  >
                    {t.footer.location}
                    <ArrowUpRight
                      className="ml-1 inline size-3 align-[-1px] opacity-60"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="text-xs text-primary-foreground/60 mt-0.5">
                    {BUSINESS_ADDRESS_FORMATTED}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-primary-foreground/50 flex-shrink-0 mt-0.5"
                  strokeWidth={2.5}
                />
                <p className="text-sm">{t.footer.businessHours}</p>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin
                  className="w-4 h-4 text-primary-foreground/50 flex-shrink-0 mt-1"
                  strokeWidth={2.5}
                />
                <CoastrentOfficeNote
                  surface="contact"
                  className="text-xs leading-relaxed text-primary-foreground/60"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Brand row: copyright + socials */}
        <motion.div
          variants={rise}
          className="mt-10 flex flex-col items-center gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="text-primary-foreground/60 text-xs flex flex-col items-center gap-y-1 sm:flex-row sm:flex-wrap sm:justify-start sm:gap-x-3">
            <span>
              &copy; {currentYear} Costa Brava Rent a Boat Blanes.
              <br />
              {t.footer.rights}
            </span>
            <span className="flex items-center gap-x-3">
              <span>NIF: B22566327</span>
              <a
                href={localizedPath("login")}
                className="inline-flex items-center justify-center min-h-11 min-w-11 -m-2 hover:text-primary-foreground/60 transition-colors"
                aria-label={t.a11y.adminAccess ?? "Acceso administración"}
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
              </a>
            </span>
          </div>
          <div className="flex items-center gap-1">
            {socials.map(({ href, label, testId, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-11 w-11 items-center justify-center rounded-full text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors ${ring}`}
                data-testid={testId}
                aria-label={label}
              >
                <Icon className="h-[25px] w-[25px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Legal + institutional */}
        <motion.div
          variants={rise}
          className="mt-4 flex flex-col items-center gap-4 text-center sm:items-start sm:text-left"
        >
          <div className="text-primary-foreground/70 text-sm flex flex-wrap items-center justify-center gap-x-5 gap-y-0 sm:justify-start">
            {legalLinks.map(l => (
              <a key={l.to} href={linkHref(l)} className={legalClass} data-testid={l.testId}>
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("cbrb:cookie-settings"))}
              className={legalClass}
              data-testid="footer-cookie-settings"
            >
              {t.footer.cookieSettings}
            </button>
          </div>
          <div className="mt-2 flex w-full flex-col items-center gap-6 sm:items-start lg:flex-row lg:items-center lg:justify-between">
            <p
              className="text-primary-foreground/60 text-xs"
              data-testid="footer-brand-differentiator"
            >
              {t.footer.nameDifferentiator}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-start lg:flex-nowrap">
              <CentresNLCatalunyaLogo className="h-10" />
              <ClusterNauticLogo className="h-10" />
              <DonQualitaLogo className="h-8" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
