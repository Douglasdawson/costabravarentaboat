import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getBoatImage } from "@/utils/boatImages";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { BOAT_DATA, isCaptainedBoat, type BoatData } from "@shared/boatData";
import { translateBoatText } from "@shared/boatTextTranslations";
import { BOAT_IMAGE_HEIGHT, BOAT_IMAGE_WIDTH } from "@shared/boatImages";
import type { Boat } from "@shared/schema";

/**
 * Titulín page: the boats the licence covers. Header with arrows and tall photo cards in a rail; from lg the three
 * fit and the arrows go away (same section as the school's web, but here each card opens its boat).
 * Same source as the licensed category page: the live fleet from /api/boats (active, licence
 * required, no captained excursion) and the static catalogue until it answers or if it is empty.
 * Nothing about specs is typed here: capacity and engine come from the boat itself.
 */
export default function TitulinBoats({ heading, lead }: { heading: ReactNode; lead: ReactNode }) {
  const t = useTranslations();
  const { language, localizedPath } = useLanguage();
  const { data: boats } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });

  const live = (boats ?? []).filter(b => b.isActive && b.requiresLicense && !isCaptainedBoat(b.id));
  const fallback = Object.values(BOAT_DATA).filter(
    b => b.subtitle.startsWith("Con licencia") && !isCaptainedBoat(b.id)
  );
  const source: Array<Boat | BoatData> = live.length > 0 ? live : fallback;

  const cards = source.map(b => {
    const specs = (b.specifications ?? {}) as { engine?: string; capacity?: string };
    const isDb = "isActive" in b;
    const capacity = isDb ? `${(b as Boat).capacity} ${t.boats.people}` : (specs.capacity ?? "");
    const gallery = isDb ? (b as Boat).imageGallery?.[0]?.trim() : undefined;
    const name = translateBoatText(b.name, language);
    return {
      id: b.id,
      name,
      capacity,
      engine: specs.engine ?? "",
      image: getBoatImage(gallery || (isDb ? (b as Boat).imageUrl : null) || b.id),
      alt: `${name}, ${capacity}`,
    };
  });

  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const measure = () => {
    const el = rail.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setEdge(e => (e.start === start && e.end === end ? e : { start, end }));
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [cards.length]);
  const move = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollBy({
      left: dir * (card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  const arrows = [
    { Icon: ChevronLeft, label: t.photoLightbox.previous, dir: -1, off: edge.start },
    { Icon: ChevronRight, label: t.photoLightbox.next, dir: 1, off: edge.end },
  ] as const;

  return (
    <>
      <div className="grid items-center gap-x-4 gap-y-2 min-[360px]:grid-cols-[1fr_auto] sm:gap-x-10 lg:grid-cols-1">
        {heading}
        <div className="flex gap-2 max-[359px]:hidden sm:row-span-2 sm:gap-3 lg:hidden">
          {arrows.map(({ Icon, label, dir, off }) => (
            // aria-disabled, not disabled: at the end of the rail the focus is not lost.
            <button
              key={dir}
              type="button"
              aria-label={label}
              aria-disabled={off}
              onClick={() => !off && move(dir)}
              className={cn(
                "flex h-[44px] w-[44px] items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta sm:h-[48px] sm:w-[48px]",
                off
                  ? "cursor-default bg-muted text-muted-foreground/60"
                  : "bg-cta text-cta-foreground dark:text-background"
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="max-w-[45rem] min-[360px]:max-sm:col-span-2">{lead}</div>
      </div>
      <ul
        ref={rail}
        onScroll={measure}
        className="mt-6 flex list-none gap-4 max-lg:-mx-4 max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-4 max-lg:overflow-x-auto max-lg:px-4 max-lg:py-1 max-lg:[scrollbar-width:none] sm:mt-8 sm:gap-5 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-6 max-lg:[&::-webkit-scrollbar]:hidden"
      >
        {cards.map(c => (
          <li
            key={c.id}
            className="max-lg:w-[min(78%,22.5rem)] max-lg:shrink-0 max-lg:snap-start bajo:!w-[17rem]"
          >
            <Link
              href={localizedPath("boatDetail", c.id)}
              className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta lg:aspect-[3/4]"
              data-testid={`card-titulin-boat-${c.id}`}
            >
              <img
                src={c.image}
                alt={c.alt}
                width={BOAT_IMAGE_WIDTH}
                height={BOAT_IMAGE_HEIGHT}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-10 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 via-35% to-transparent to-70%"
                aria-hidden="true"
              />
              <div className="p-5 lg:p-6">
                <h3 className="flex items-end justify-between gap-3 font-heading text-[clamp(1.25rem,6.2vw,1.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-balance xl:text-[2rem] bajo:!text-[1.5rem]">
                  {c.name}
                  <ArrowRight
                    className="mb-1 h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </h3>
                <p className="mt-4 flex items-baseline justify-between gap-3 border-t border-white/35 pt-3">
                  <span className="whitespace-nowrap font-heading text-xl font-semibold tabular-nums">
                    {c.capacity}
                  </span>{" "}
                  <span className="text-right text-sm leading-snug text-white/90 text-balance">
                    {c.engine}
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
