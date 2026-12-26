import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { HERO_PILL, HERO_PILL_DISC, HeroBadge, PageHero } from "@/components/page";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { useBusinessStats } from "@/hooks/useBusinessStats";
import { HOME_HERO, homeTitleEm, keepBoatClub } from "@shared/framedHero";

/**
 * Home hero (v3): the framed hero of the school's web (PageHero variant "framed") with this business's photo, words and
 * one action. The h1 text is t.hero.title untouched (server/homeSsr.test.ts pins it for the SSR body). The server paints
 * the same box before React (buildHomeHeroShell, server/seoInjector.ts): the markup of both goes in step.
 */
export default function Hero() {
  const t = useTranslations();
  const { language, localizedPath } = useLanguage();
  const { openBookingModal } = useBookingModal();
  const { data: google } = useBusinessStats();
  const h = t.hero;

  return (
    <div id="home" style={{ "--h1-em": homeTitleEm(h.titleShort) } as React.CSSProperties}>
      <PageHero
        variant="framed"
        mediaClassName={HOME_HERO.media}
        scrimClassName={HOME_HERO.scrim}
        titleClassName={HOME_HERO.h1}
        media={
          /* index.html preloads the AVIFs. */
          <picture>
            <source
              media="(min-width: 768px)"
              type="image/avif"
              srcSet="/images/hero/hero-dive-desktop.avif"
            />
            <source
              media="(max-width: 767px)"
              type="image/avif"
              srcSet="/images/hero/hero-dive-mobile.avif"
            />
            <source
              media="(min-width: 768px)"
              type="image/webp"
              srcSet="/images/hero/hero-dive-desktop.webp"
            />
            <source
              media="(max-width: 767px)"
              type="image/webp"
              srcSet="/images/hero/hero-dive-mobile.webp"
            />
            <img
              src="/images/hero/hero-dive-mobile.webp"
              alt={h.imageAlt}
              className={HOME_HERO.img}
              width={1920}
              height={1372}
              loading="eager"
              {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
            />
          </picture>
        }
        title={
          h.titleShort ? (
            <>
              {/* Phone: the short two-line version is what you see; the full title stays as text for assistive tech and crawlers. */}
              <span aria-hidden="true" className="whitespace-pre sm:hidden">
                {h.titleShort}
              </span>
              <span className="max-sm:sr-only">{keepBoatClub(h.title)}</span>
            </>
          ) : (
            keepBoatClub(h.title)
          )
        }
        subtitle={
          h.subtitleShort ? (
            <>
              <span className="whitespace-pre sm:hidden">{h.subtitleShort}</span>
              <span data-speakable className="max-sm:hidden">
                {keepBoatClub(h.subtitleLine1)}
              </span>
            </>
          ) : (
            h.subtitleLine1
          )
        }
        actions={
          <div className="partido:max-w-[34vw]">
            {h.summaryShort && (
              <p className="sr-only" data-testid="hero-summary-geo">
                {h.summaryShort}
              </p>
            )}
            <ul className="mb-[10px] flex list-none gap-[8px] [&>li:first-child]:flex-none [&>li:first-child]:pr-[14px] max-[359px]:[&>li:first-child]:pr-[10px]">
              {google && (
                <HeroBadge
                  figure={google.rating.toLocaleString(language, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  /* "4.8/5 en Google" minus the typed figure: the number is the live one. */
                  lines={[
                    (h.googleRating ?? "Google").replace(/^[\d.,/]+\s*/, ""),
                    `${google.userRatingCount.toLocaleString(language)} ${h.reviewsLabel}`,
                  ]}
                />
              )}
              {/* The licence was the hero's second button: it keeps its place as a pill like the figures. */}
              <li className="flex min-w-0 flex-1">
                <Link
                  href={localizedPath("navigationLicense")}
                  className={HERO_PILL}
                  data-testid="button-hero-titulin"
                >
                  {h.ctaTitulinShort ?? h.ctaTitulin}
                  <span className={HERO_PILL_DISC}>
                    <ArrowRight className={`h-[16px] w-[16px] ${PILL_ARROW}`} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => openBookingModal()}
              className={`${PILL_CTA} bajo:!h-[48px]`}
              data-testid="button-hero-cta"
            >
              {h.findYourBoat}
              <ArrowRight
                className={`h-[20px] w-[20px] shrink-0 ${PILL_ARROW}`}
                aria-hidden="true"
              />
            </button>
          </div>
        }
      />
    </div>
  );
}
