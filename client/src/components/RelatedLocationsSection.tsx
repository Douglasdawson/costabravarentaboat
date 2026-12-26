import { TONE_SECTION } from "@/components/page/primitives";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";

interface RelatedLocationsSectionProps {
  currentLocation: string;
}

type RouteKey =
  | "locationCostaBrava"
  | "locationBlanes"
  | "locationLloret"
  | "locationTossa"
  | "locationMalgrat"
  | "locationSantaSusanna"
  | "locationCalella"
  | "locationPinedaDeMar"
  | "locationPalafolls"
  | "locationTordera";

const BOAT_DESTINATIONS: { id: string; route: RouteKey }[] = [
  { id: "costaBrava", route: "locationCostaBrava" },
  { id: "blanes", route: "locationBlanes" },
  { id: "lloret", route: "locationLloret" },
  { id: "tossa", route: "locationTossa" },
];

const CAR_TOWNS: { id: string; route: RouteKey }[] = [
  { id: "malgrat", route: "locationMalgrat" },
  { id: "santaSusanna", route: "locationSantaSusanna" },
  { id: "calella", route: "locationCalella" },
  { id: "pineda", route: "locationPinedaDeMar" },
  { id: "palafolls", route: "locationPalafolls" },
  { id: "tordera", route: "locationTordera" },
];

const LOCATION_ALIASES: { [key: string]: string } = {
  "costa-brava": "costaBrava",
  blanes: "blanes",
  lloret: "lloret",
  tossa: "tossa",
  malgrat: "malgrat",
  santaSusanna: "santaSusanna",
  calella: "calella",
  pineda: "pineda",
  palafolls: "palafolls",
  tordera: "tordera",
};

/**
 * Cross-links between location pages, as ONE muted band of hairline link lists (sailing
 * destinations, towns reached by car, boat categories; three columns on desktop). v1 was three
 * stacked card grids (about 2.100 px on a phone); every link is still here and the descriptions
 * show from tablet up. All copy lives in t.relatedLocations.
 */
const ROW =
  "group flex min-h-11 items-center justify-between gap-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none";
const NAME =
  "block font-semibold leading-snug text-foreground [@media(hover:hover)]:group-hover:text-primary dark:[@media(hover:hover)]:group-hover:text-chart-1";
const ARROW =
  "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-0.5";

function Column({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground text-balance">
        {title}
      </h2>
      {intro && <p className="mt-2 text-sm text-muted-foreground text-pretty">{intro}</p>}
      <ul className="mt-4 divide-y divide-border overflow-hidden rounded-[20px] bg-panel px-5">
        {children}
      </ul>
    </div>
  );
}

export default function RelatedLocationsSection({ currentLocation }: RelatedLocationsSectionProps) {
  const { localizedPath } = useLanguage();
  const t = useTranslations();
  const rl = t.relatedLocations;
  if (!rl) return null;

  const current = LOCATION_ALIASES[currentLocation];
  const boatDestinations = BOAT_DESTINATIONS.filter(l => l.id !== current);
  const carTowns = CAR_TOWNS.filter(l => l.id !== current);
  const categories = (
    [
      { id: "licenseFree", route: "categoryLicenseFree" },
      { id: "licensed", route: "categoryLicensed" },
    ] as const
  ).filter(c => rl.categories[c.id]);
  const columns = [boatDestinations.length, carTowns.length, categories.length].filter(
    n => n > 0
  ).length;

  return (
    <section className={`${TONE_SECTION.muted} py-12 sm:py-16`}>
      <div className="container mx-auto max-w-6xl px-4">
        <div
          className={`grid gap-10 lg:gap-12 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
        >
          {boatDestinations.length > 0 && (
            <Column title={rl.boatTitle} intro={rl.boatIntro}>
              {boatDestinations.map(location => {
                const info = rl.locations[location.id];
                if (!info) return null;
                return (
                  <li key={location.id}>
                    <Link
                      href={localizedPath(location.route)}
                      className={ROW}
                      data-testid={`link-related-${location.id}`}
                    >
                      <span className="min-w-0">
                        <span className={NAME}>{info.name}</span>
                        <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground text-pretty sm:block lg:hidden">
                          {info.description}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                        {info.duration}
                        <ArrowRight className={ARROW} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </Column>
          )}

          {carTowns.length > 0 && (
            <Column title={rl.carTitle} intro={rl.carIntro}>
              {carTowns.map(town => {
                const info = rl.locations[town.id];
                if (!info) return null;
                return (
                  <li key={town.id}>
                    <Link
                      href={localizedPath(town.route)}
                      className={ROW}
                      data-testid={`link-related-${town.id}`}
                    >
                      <span className={NAME}>{info.name}</span>
                      <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                        {info.duration}
                        <ArrowRight className={ARROW} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </Column>
          )}

          {categories.length > 0 && (
            <Column title={rl.categoriesTitle} intro={rl.categoriesIntro}>
              {categories.map(({ id, route }) => {
                const info = rl.categories[id];
                return (
                  <li key={id}>
                    <Link
                      href={localizedPath(route)}
                      className={ROW}
                      data-testid={`link-related-category-${id}`}
                    >
                      <span className="min-w-0">
                        <span className={NAME}>{info.name}</span>
                        <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground text-pretty sm:block lg:hidden">
                          {info.description}
                        </span>
                        {info.features?.length > 0 && (
                          <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground sm:block lg:hidden">
                            {info.features.join(" · ")}
                          </span>
                        )}
                      </span>
                      <ArrowRight className={ARROW} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </Column>
          )}
        </div>
      </div>
    </section>
  );
}
