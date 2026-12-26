import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { PILL_ARROW } from "@/components/page/cta";
import {
  GalleryDots,
  PHONE_ITEM,
  PHONE_SCROLLER,
  usePhoneGallery,
} from "@/components/ui/phone-gallery";
import { cn } from "@/lib/utils";
import { JETSKI_PRODUCTS } from "@shared/jetskiProducts";
import type { PageKey } from "@shared/i18n-routes";

// Catalogue photos are 1600px wide: same resize endpoint as the fleet cards.
const BOATS_DIR = "/images/boats/";
const srcSetFor = (image: string) =>
  image.startsWith(BOATS_DIR)
    ? [400, 800, 1200]
        .map(
          w => `/img/resize?file=${encodeURIComponent(image.slice(BOATS_DIR.length))}&w=${w} ${w}w`
        )
        .join(", ")
    : undefined;

// Looked up, never inferred: an unknown product falls back to its catalogue name.
const COPY_KEY_BY_PAGE: Record<string, "circuito" | "excursion" | "efoil"> = {
  jetskiCircuito: "circuito",
  jetskiExcursion: "excursion",
  efoilBlanes: "efoil",
};

/**
 * Home, right after the fleet: jet ski and eFoil, with the tiles of BusinessLinesBento (same box, veil and sunken pill).
 * Prices come from shared/jetskiProducts.ts; each tile goes to its own landing, where the request form lives.
 * Phones: one row that snaps sideways. From `sm` (and on a phone on its side) the three are in sight.
 */
export default function ActivitiesSection() {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  const s = t.activitiesSection;
  const from = t.jetskiLanding?.fromLabel ?? t.jetski.fromLabel;

  const tiles = JETSKI_PRODUCTS.map(p => {
    const key = COPY_KEY_BY_PAGE[p.pageKey];
    const copy = key ? t.jetskiLanding?.[key] : undefined;
    return {
      id: p.id,
      efoil: key === "efoil",
      href: localizedPath(p.pageKey as PageKey),
      image: p.image,
      alt: p.altText,
      title: copy?.navLabel || p.name,
      subtitle: copy?.hero?.subtitle || p.subtitle,
      price: Math.min(...p.slots.map(slot => slot.price)),
    };
  }).sort((a, b) => Number(a.efoil) - Number(b.efoil));
  const gallery = usePhoneGallery(tiles.length, 3000);

  return (
    <section
      id="activities"
      className="bg-background px-[16px] py-12 sm:py-16"
      aria-labelledby="activities-title"
    >
      <div className="mx-auto max-w-[1392px]">
        <h2
          id="activities-title"
          className="text-balance text-center font-heading text-h2 font-semibold tracking-tight text-foreground"
        >
          {s.title}
        </h2>
        <p className="mx-auto mb-6 mt-3 max-w-3xl text-pretty text-center text-base text-muted-foreground sm:mb-10 sm:text-lg">
          {/* Phones: three short lines that never wrap (copy per locale in subtitleShort). */}
          <span className="sm:hidden">
            {(s.subtitleShort ?? s.subtitle).split("\n").map(line => (
              <span key={line} className="block text-[length:clamp(13px,4vw,16px)]">
                {line}
              </span>
            ))}
          </span>
          <span className="max-sm:hidden">{s.subtitle}</span>
        </p>

        <div
          ref={gallery.ref}
          onScroll={gallery.onScroll}
          className={cn("grid sm:grid-cols-3 sm:gap-[16px]", PHONE_SCROLLER)}
        >
          {tiles.map(c => (
            <Link
              key={c.id}
              href={c.href}
              data-testid={`tile-activity-${c.id}`}
              className={cn(
                "group relative isolate flex min-h-[clamp(340px,56svh,440px)] flex-col justify-end overflow-hidden rounded-[24px] bg-[hsl(215_45%_12%)] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta sm:min-h-[420px] lg:min-h-[clamp(420px,62svh,540px)] bajo:!min-h-[max(250px,calc(100svh_-_110px))]",
                PHONE_ITEM
              )}
            >
              <img
                src={c.image}
                srcSet={srcSetFor(c.image)}
                sizes="(min-width: 640px) 33vw, 82vw"
                alt={c.alt}
                width={1600}
                height={1080}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-x-0 top-0 -z-10 h-[78%] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.04]",
                  c.efoil && "object-[52%_10%]"
                )}
              />
              {/* The veil belongs to the copy, so white text stays above 4.5:1 however long it runs. */}
              <div className="bg-gradient-to-t from-[hsl(215_45%_12%)] from-[calc(100%-88px)] to-transparent p-[16px] pt-[88px] lg:p-6 lg:pt-[88px] bajo:!p-[14px] bajo:!pt-[60px]">
                <h3 className="text-balance font-heading text-[24px] font-semibold leading-[1.05] tracking-[-0.02em] lg:text-[30px] bajo:!text-[18px]">
                  {c.title}
                </h3>
                <p className="mt-2 text-pretty text-[14px] leading-snug text-white/90 lg:text-[16px] bajo:!hidden">
                  {c.subtitle}
                </p>
                <span className="mt-4 flex h-[52px] shrink-0 items-center justify-between gap-3 rounded-full bg-white pl-[22px] pr-[18px] text-[16px] font-medium tabular-nums text-[hsl(215_45%_20%)] shadow-hundida sm:max-lg:pl-[16px] sm:max-lg:pr-[14px] bajo:!mt-3 bajo:!h-[44px] bajo:!text-[14px]">
                  {from} {c.price} €
                  <ArrowRight
                    className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <GalleryDots
          labels={tiles.map(c => c.title)}
          active={gallery.active}
          onSelect={gallery.goTo}
          progressMs={gallery.progressMs}
          onAdvance={gallery.advance}
        />
      </div>
    </section>
  );
}
