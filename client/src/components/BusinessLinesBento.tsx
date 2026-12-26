import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { PILL_ARROW } from "@/components/page/cta";
import { cn } from "@/lib/utils";

/**
 * Home, right under the hero: the three business lines (boat rental, Boat Club, nautical school), all in sight at every
 * size and on the hero's own box (1392 px, 16 px gaps), so both read as one piece. Copy lives in t.businessLinesSection
 * and is policed by shared/boatClubCopy.test.ts: the school is always future tense with no date, price or enrolment, the
 * club has no member counts, no insurance claims and no "unlimited".
 *
 * Phones: the boats and two rows under them. Tablets: the boats on top and two tiles below. From `lg`: big tile plus two.
 * Phone on its side (`bajo:`): three columns that fit the screen.
 */
const TILES = [
  { image: "/images/alquiler-barco-brava-familia-cala-costa-brava.webp", position: "object-[50%_62%] max-sm:object-[42%_80%] bajo:!object-[42%_80%]" },
  { image: "/images/boat-club/boat-club-blanes-consola-puerto.webp", position: "object-[50%_45%]" },
  // Vertical photo: this is the band with the hands and the helm.
  { image: "/images/escuela-nautica-blanes-timon-hd.webp", position: "object-[50%_76%]" },
];

const VEIL = "from-[hsl(215_45%_10%/0.88)] via-[hsl(215_45%_10%/0.45)] to-transparent";

export default function BusinessLinesBento() {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  const s = t.businessLinesSection;

  // Boats tile jumps to the fleet, which sits right below this section.
  const hrefs = ["#fleet", localizedPath("boatClub"), localizedPath("navigationLicense")];

  return (
    <section
      id="business-lines"
      className="bg-background px-[16px] pb-10 pt-[16px] sm:pb-16"
      aria-labelledby="business-lines-title"
    >
      {/* No visible heading (the tiles say it); kept for the outline and the SSR copy. */}
      <h2 id="business-lines-title" className="sr-only">
        {s.title}
      </h2>

      <div className="mx-auto grid max-w-[1392px] gap-[12px] sm:grid-cols-2 sm:gap-[16px] lg:h-[clamp(480px,calc(100svh_-_124px),680px)] lg:grid-cols-3 lg:grid-rows-2 bajo:!h-[max(260px,calc(100svh_-_100px))] bajo:!grid-cols-3 bajo:!grid-rows-1 bajo:!gap-[12px]">
        {s.tiles.map((tile, i) => {
          const big = i === 0;
          const cls = cn(
            "group relative isolate flex flex-col justify-end overflow-hidden rounded-[24px] bg-[hsl(215_45%_12%)] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta bajo:!min-h-0",
            big
              ? "min-h-[clamp(320px,44svh,390px)] sm:col-span-2 sm:min-h-[400px] lg:row-span-2 lg:min-h-0 bajo:!col-span-1 bajo:!row-span-1"
              : "min-h-[136px] sm:min-h-[260px] lg:min-h-0"
          );
          const content = (
            <>
              <img
                src={TILES[i].image}
                alt={tile.imageAlt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-0 -z-10 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.04]",
                  // The copy goes under the people, on the navy, not over their faces.
                  big && "max-sm:h-[72%] bajo:!h-[66%]",
                  TILES[i].position
                )}
              />
              {/* Keeps the white copy above 4.5:1. The rows of the phone have the copy on the left, not at the foot. */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10",
                  VEIL,
                  big
                    ? "bg-gradient-to-t via-35% to-70% max-sm:from-[hsl(215_45%_12%)] max-sm:from-[29%] max-sm:via-[hsl(215_45%_12%/0.8)] max-sm:via-[46%] max-sm:to-[66%] bajo:!from-[hsl(215_45%_12%)] bajo:!from-[35%] bajo:!via-[hsl(215_45%_12%/0.75)] bajo:!via-[48%] bajo:!to-[70%]"
                    : "bg-gradient-to-r via-60% sm:bg-gradient-to-t sm:via-50% sm:to-95%"
                )}
              />
              <div
                className={cn(
                  "flex gap-4 p-[16px] sm:p-6 bajo:!p-[16px]",
                  big
                    ? "flex-col sm:flex-row sm:items-end sm:justify-between lg:p-8 bajo:!flex-col bajo:!items-stretch bajo:!gap-3"
                    : "h-full items-center justify-between sm:h-auto sm:items-end"
                )}
              >
                <div className="min-w-0">
                  <h3
                    className={cn(
                      "text-balance font-heading font-semibold leading-[1.05] tracking-[-0.02em]",
                      big
                        ? "text-[30px] sm:text-[38px] lg:text-[clamp(38px,3.4vw,52px)] bajo:!text-[21px]"
                        : "text-[21px] sm:text-[26px] bajo:!text-[21px]"
                    )}
                  >
                    {tile.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-pretty leading-snug text-white/90",
                      big ? "text-[15px] sm:text-[17px] lg:text-[18px] bajo:!text-[13.5px]" : "text-[13.5px] sm:text-[15px] bajo:!text-[13.5px]"
                    )}
                  >
                    {(tile.statusShort ?? tile.status).split("\n").map(line => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
                {big ? (
                  <span className="flex h-[52px] shrink-0 items-center justify-between gap-6 rounded-full bg-white pl-[22px] pr-[18px] text-[16px] font-medium text-[hsl(215_45%_20%)] shadow-hundida bajo:!h-[44px] bajo:!text-[14px]">
                    {tile.cta}
                    <ArrowRight className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)} aria-hidden="true" />
                  </span>
                ) : (
                  <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-white text-[hsl(215_45%_20%)] shadow-hundida sm:h-[52px] sm:w-[52px] bajo:!hidden">
                    <span className="sr-only">{tile.cta}</span>
                    <ArrowRight className={cn("h-[20px] w-[20px]", PILL_ARROW)} aria-hidden="true" />
                  </span>
                )}
              </div>
            </>
          );
          return big ? (
            <a key={tile.name} href={hrefs[i]} className={cls} data-testid={`tile-line-${i}`}>
              {content}
            </a>
          ) : (
            <Link key={tile.name} href={hrefs[i]} className={cls} data-testid={`tile-line-${i}`}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
