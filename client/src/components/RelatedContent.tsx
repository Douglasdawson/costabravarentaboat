import { cn } from "@/lib/utils";
import { TONE_SECTION } from "@/components/page/primitives";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { ArrowRight } from "lucide-react";

type ContentType = "blog" | "actividad" | "ubicacion" | "guia";

interface RelatedItemDef {
  title: string;
  description: string;
  pageKey: string;
  param?: string;
  type: ContentType;
}

interface RelatedContentProps {
  currentPage: string;
  /** "cards" (default): the full card grid. "links": one quiet row of text links, for pages that end on a CTA. */
  variant?: "cards" | "links";
}

const RELATED_CONTENT: Record<string, RelatedItemDef[]> = {
  locationBlanes: [
    {
      title: "Explorar toda la Costa Brava en barco",
      description: "Rutas, calas y destinos desde el Puerto de Blanes",
      pageKey: "locationCostaBrava",
      type: "ubicacion",
    },
    {
      title: "Las 10 mejores calas de Blanes en barco",
      description: "Descubre las calas mas bonitas accesibles solo desde el mar",
      pageKey: "blogDetail",
      param: "mejores-calas-blanes-accesibles-en-barco",
      type: "blog",
    },
    {
      title: "Excursion de snorkel en barco",
      description: "Las mejores calas para snorkel cerca de Blanes",
      pageKey: "activitySnorkel",
      type: "actividad",
    },
    {
      title: "Alquiler de moto de agua sin licencia",
      description: "Circuito y excursion guiada en moto de agua desde Blanes",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Rutas en barco desde Blanes",
      description: "5 rutas con mapas interactivos",
      pageKey: "routes",
      type: "guia",
    },
  ],
  locationLloret: [
    {
      title: "Mejores calas Costa Brava en barco",
      description: "Las 10 calas mas espectaculares entre Blanes y Tossa",
      pageKey: "blogDetail",
      param: "mejores-calas-costa-brava-en-barco",
      type: "blog",
    },
    {
      title: "Sunset boat trip",
      description: "Experiencia de atardecer en barco",
      pageKey: "activitySunset",
      type: "actividad",
    },
    {
      title: "Barcos con licencia",
      description: "Pilota tu propia lancha con el titulin",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Alquiler de scooters en Lloret de Mar",
      description:
        "Recorre la Costa Brava por carretera, scooters desde 45EUR/dia y bicis desde 15EUR/dia con seguro incluido",
      pageKey: "scooters",
      type: "actividad",
    },
    {
      title: "Motos de agua cerca de Lloret",
      description: "Circuito y excursion guiada en moto de agua desde Blanes, sin licencia",
      pageKey: "jetskiHub",
      type: "actividad",
    },
  ],
  locationTossa: [
    {
      title: "Mas destinos en la Costa Brava",
      description: "Descubre todas las rutas y calas de la Costa Brava en barco",
      pageKey: "locationCostaBrava",
      type: "ubicacion",
    },
    {
      title: "Mejores calas Costa Brava en barco",
      description: "Las 10 calas mas espectaculares entre Blanes y Tossa",
      pageKey: "blogDetail",
      param: "mejores-calas-costa-brava-en-barco",
      type: "blog",
    },
    {
      title: "Barcos con licencia",
      description: "Llega a Tossa en 30 min con nuestros barcos potentes",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Pesca desde barco",
      description: "Pesca deportiva en las aguas de la Costa Brava",
      pageKey: "activityFishing",
      type: "actividad",
    },
    {
      title: "Excursion en moto de agua a Tossa",
      description: "Ruta guiada en moto de agua de Blanes a Tossa de Mar",
      pageKey: "jetskiExcursion",
      type: "actividad",
    },
  ],
  locationCostaBrava: [
    {
      title: "Alquiler barcos en Blanes",
      description: "Puerto base con parking gratuito y todos los servicios",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
    {
      title: "Excursion a Lloret de Mar",
      description: "Playas y calas espectaculares a 25 min en barco",
      pageKey: "locationLloret",
      type: "ubicacion",
    },
    {
      title: "Navega hasta Tossa de Mar",
      description: "Vila Vella medieval y calas cristalinas a 1h",
      pageKey: "locationTossa",
      type: "ubicacion",
    },
    {
      title: "Mejores calas Costa Brava en barco",
      description: "Las 10 calas mas espectaculares entre Blanes y Tossa",
      pageKey: "blogDetail",
      param: "mejores-calas-costa-brava-en-barco",
      type: "blog",
    },
  ],
  activitySnorkel: [
    {
      title: "Mejores calas de Blanes en barco",
      description: "Calas con aguas cristalinas perfectas para snorkel",
      pageKey: "blogDetail",
      param: "mejores-calas-blanes-accesibles-en-barco",
      type: "blog",
    },
    {
      title: "Barcos con licencia",
      description: "Pilota tu propia lancha con el titulin",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
    {
      title: "Circuito en moto de agua",
      description: "Adrenalina en moto de agua sin licencia frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
  ],
  activityFamilies: [
    {
      title: "Que llevar en un barco",
      description: "Checklist completo para tu dia en el mar",
      pageKey: "blogDetail",
      param: "que-llevar-barco-alquiler-checklist",
      type: "blog",
    },
    {
      title: "Excursion de snorkel",
      description: "Actividad perfecta para ninos",
      pageKey: "activitySnorkel",
      type: "actividad",
    },
    {
      title: "Precios alquiler barcos",
      description: "Consulta tarifas por temporada",
      pageKey: "pricing",
      type: "guia",
    },
  ],
  activitySunset: [
    {
      title: "Boat routes from Blanes",
      description: "5 routes with interactive maps",
      pageKey: "routes",
      type: "guia",
    },
    {
      title: "Best coves Costa Brava",
      description: "Top 10 coves between Blanes and Tossa",
      pageKey: "blogDetail",
      param: "mejores-calas-costa-brava-en-barco",
      type: "blog",
    },
    {
      title: "Licensed boats",
      description: "Skipper your own motorboat with the Licencia de Navegacion",
      pageKey: "categoryLicensed",
      type: "guia",
    },
  ],
  activityFishing: [
    {
      title: "Barcos con licencia",
      description: "Barcos potentes para zonas de pesca",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Rutas en barco desde Blanes",
      description: "Descubre las mejores zonas",
      pageKey: "routes",
      type: "guia",
    },
    {
      title: "Alquiler barcos Costa Brava",
      description: "9 barcos disponibles en Blanes",
      pageKey: "locationCostaBrava",
      type: "ubicacion",
    },
    {
      title: "Excursion en moto de agua",
      description: "Ruta guiada en moto de agua de Blanes a Tossa de Mar",
      pageKey: "jetskiExcursion",
      type: "actividad",
    },
  ],
  categoryLicenseFree: [
    {
      title: "Barco sin licencia vs con licencia",
      description: "Guia comparativa completa",
      pageKey: "blogDetail",
      param: "barco-sin-licencia-vs-con-licencia-guia",
      type: "blog",
    },
    {
      title: "Barcos para familias",
      description: "Experiencia perfecta sin necesidad de licencia",
      pageKey: "activityFamilies",
      type: "actividad",
    },
    {
      title: "Que llevar en el barco",
      description: "Checklist para tu dia en el mar",
      pageKey: "blogDetail",
      param: "que-llevar-barco-alquiler-checklist",
      type: "blog",
    },
    {
      title: "Alquiler de moto de agua sin licencia",
      description: "Circuito y excursion guiada en moto de agua desde Blanes",
      pageKey: "jetskiHub",
      type: "actividad",
    },
  ],
  categoryLicensed: [
    {
      title: "Barco sin licencia vs con licencia",
      description: "Guia comparativa completa",
      pageKey: "blogDetail",
      param: "barco-sin-licencia-vs-con-licencia-guia",
      type: "blog",
    },
    {
      title: "Pesca desde barco",
      description: "Barcos con licencia para zonas de pesca",
      pageKey: "activityFishing",
      type: "actividad",
    },
    {
      title: "Excursion a Tossa de Mar",
      description: "Llega en 30-45 min pilotando tu propia lancha",
      pageKey: "locationTossa",
      type: "ubicacion",
    },
    {
      title: "La ruta Blanes a Tossa en barco",
      description: "Tiempos, calas y consejos para hacerla pilotando tu",
      pageKey: "blogDetail",
      param: "alquiler-barco-tossa-de-mar-desde-blanes",
      type: "blog",
    },
    {
      title: "Excursion privada con patron",
      description: "Sin licencia y sin pilotar: el patron os lleva hasta Tossa",
      pageKey: "categoryCaptained",
      type: "actividad",
    },
    {
      title: "Boat Club en Blanes",
      description: "Navega con cuota mensual. Lista de espera abierta",
      pageKey: "boatClub",
      type: "guia",
    },
  ],
  categoryCaptained: [
    {
      title: "Excursion a Tossa de Mar",
      description: "El destino estrella de la ruta con patron",
      pageKey: "locationTossa",
      type: "ubicacion",
    },
    {
      title: "Mejores calas Costa Brava en barco",
      description: "Las 10 calas mas espectaculares entre Blanes y Tossa",
      pageKey: "blogDetail",
      param: "mejores-calas-costa-brava-en-barco",
      type: "blog",
    },
    {
      title: "Lanchas sin patron",
      description: "Con titulacion nautica, pilota tu mismo hasta Tossa",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Titulin en 1 dia",
      description: "La Licencia de Navegacion: curso de 1 dia, sin examen",
      pageKey: "navigationLicense",
      type: "guia",
    },
    {
      title: "Paseo al atardecer en barco",
      description: "La salida de ultima hora del dia desde Blanes",
      pageKey: "activitySunset",
      type: "actividad",
    },
  ],
  jetskiHub: [
    {
      title: "Circuito en moto de agua",
      description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
    {
      title: "Excursion guiada a Tossa en moto de agua",
      description: "Ruta guiada de Blanes a Tossa de Mar con monitor",
      pageKey: "jetskiExcursion",
      type: "actividad",
    },
    {
      title: "eFoil en Blanes",
      description: "Vuela sobre el agua con una tabla electrica, con instructor y sin licencia",
      pageKey: "efoilBlanes",
      type: "actividad",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
  ],
  jetskiCircuito: [
    {
      title: "Alquiler de moto de agua en Blanes",
      description: "Todas las experiencias en moto de agua sin licencia",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Excursion guiada a Tossa en moto de agua",
      description: "Ruta guiada de Blanes a Tossa de Mar con monitor",
      pageKey: "jetskiExcursion",
      type: "actividad",
    },
    {
      title: "eFoil en Blanes",
      description: "Vuela sobre el agua con una tabla electrica, con instructor y sin licencia",
      pageKey: "efoilBlanes",
      type: "actividad",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
  ],
  jetskiExcursion: [
    {
      title: "Alquiler de moto de agua en Blanes",
      description: "Todas las experiencias en moto de agua sin licencia",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Circuito en moto de agua",
      description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
    {
      title: "Excursion a Tossa de Mar",
      description: "Descubre la Vila Vella y sus calas cristalinas",
      pageKey: "locationTossa",
      type: "ubicacion",
    },
    {
      title: "eFoil en Blanes",
      description: "Vuela sobre el agua con una tabla electrica, con instructor y sin licencia",
      pageKey: "efoilBlanes",
      type: "actividad",
    },
  ],
  efoilBlanes: [
    {
      title: "Alquiler de moto de agua en Blanes",
      description: "Todas las experiencias en moto de agua sin licencia",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Circuito en moto de agua",
      description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
    {
      title: "Excursion guiada a Tossa en moto de agua",
      description: "Ruta guiada de Blanes a Tossa de Mar con monitor",
      pageKey: "jetskiExcursion",
      type: "actividad",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
  ],
  locationMalgrat: [
    {
      title: "Alquiler de moto de agua en Blanes",
      description: "Circuito y excursion guiada en moto de agua, a pocos minutos de Malgrat",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Circuito en moto de agua",
      description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
  ],
  locationSantaSusanna: [
    {
      title: "Alquiler de moto de agua en Blanes",
      description: "Circuito y excursion guiada en moto de agua, a pocos minutos de Santa Susanna",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Circuito en moto de agua",
      description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes",
      pageKey: "jetskiCircuito",
      type: "actividad",
    },
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
  ],
  scooters: [
    {
      title: "Alquiler barcos en Lloret de Mar",
      description: "Playas y calas espectaculares desde el puerto de Blanes",
      pageKey: "locationLloret",
      type: "ubicacion",
    },
    {
      title: "Barcos con licencia",
      description: "Pilota tu propia lancha con el titulin",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Alquiler de moto de agua sin licencia",
      description: "Circuito y excursion guiada en moto de agua desde Blanes",
      pageKey: "jetskiHub",
      type: "actividad",
    },
    {
      title: "Excursion a Tossa de Mar",
      description: "Descubre la Vila Vella y sus calas cristalinas",
      pageKey: "locationTossa",
      type: "ubicacion",
    },
  ],
  boatClub: [
    {
      title: "Alquiler barcos Blanes",
      description: "Todo sobre alquilar barco en Puerto de Blanes",
      pageKey: "locationBlanes",
      type: "ubicacion",
    },
    {
      title: "Barcos con licencia",
      description: "Pilota tu propia lancha con el titulin",
      pageKey: "categoryLicensed",
      type: "guia",
    },
    {
      title: "Alquiler de barco con patron",
      description: "Excursion privada con patron desde el puerto de Blanes",
      pageKey: "categoryCaptained",
      type: "actividad",
    },
    {
      title: "Licencia de Navegación (Titulín)",
      description: "Qué es y qué te permite pilotar",
      pageKey: "navigationLicense",
      type: "guia",
    },
  ],
};

export default function RelatedContent({ currentPage, variant = "cards" }: RelatedContentProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const itemDefs = RELATED_CONTENT[currentPage];

  if (!itemDefs || itemDefs.length === 0) {
    return null;
  }

  // Card copy now lives in t.relatedContent (8 locales); the structural data
  // (pageKey/param/type) stays here. The hardcoded titles below are only the
  // fallback if a locale is missing the keys.
  const rc = t.relatedContent;
  const rcItems = (
    rc?.items as
      | Record<string, Array<{ title: string; description: string }> | undefined>
      | undefined
  )?.[currentPage];
  const isEnglish = language === "en";
  const sectionTitle =
    rc?.sectionTitle ?? (isEnglish ? "You might also like" : "Tambien te puede interesar");

  if (variant === "links") {
    return (
      <nav aria-label={sectionTitle} className="border-t border-border px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="text-sm font-semibold text-muted-foreground">{sectionTitle}</p>
          <ul className="flex flex-col gap-x-8 gap-y-1 md:flex-row md:flex-wrap md:justify-end">
            {itemDefs.map((item, index) => (
              <li key={item.pageKey}>
                <a
                  href={localizedPath(item.pageKey, item.param)}
                  className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary dark:hover:text-chart-1"
                >
                  {rcItems?.[index]?.title ?? item.title}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    );
  }

  // Cards variant: one quiet band, a hairline list of links (title always visible, the description
  // from tablet up). Every link of the old card grid is still here.
  return (
    <section aria-label={sectionTitle} className={cn(TONE_SECTION.muted, "py-12 sm:py-16")}>
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl">
          {sectionTitle}
        </h2>
        <ul className="mt-6 grid gap-[8px] sm:mt-8 sm:gap-[10px] md:grid-cols-2">
          {itemDefs.map((item, index) => {
            const copy = rcItems?.[index];
            const title = copy?.title ?? item.title;
            const description = copy?.description ?? item.description;
            return (
              <li key={index}>
                <a
                  href={localizedPath(item.pageKey, item.param)}
                  className="group flex h-full min-h-[64px] items-center justify-between gap-4 rounded-[20px] bg-panel px-5 py-3.5 transition-colors [@media(hover:hover)]:hover:bg-cielo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug text-foreground text-pretty [@media(hover:hover)]:group-hover:text-primary dark:[@media(hover:hover)]:group-hover:text-chart-1">
                      {title}
                    </span>
                    <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground text-pretty sm:block">
                      {description}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
