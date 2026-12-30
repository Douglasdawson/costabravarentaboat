import { useState } from "react";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SEO } from "@/components/SEO";
import PhotoLightbox from "@/components/PhotoLightbox";
import PhotoSubmissionForm from "@/components/PhotoSubmissionForm";
import { PillButton } from "@/components/ui/pill-button";
import { CtaSheet, PageHero, PageShell, PILL_ON_NAVY, Rise, Sheet } from "@/components/page";
import { useLanguage, type Language } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import {
  getSEOConfig,
  generateCanonicalUrl,
  generateHreflangLinks,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import { queryClient } from "@/lib/queryClient";
import { isLicenseFreeEraActive } from "@shared/constants";

const galleryText: Record<
  string,
  {
    introP1: string;
    introP2pre: string;
    introP2licenseFree: string;
    introP2mid: string;
    introP2licensed: string;
    introP2post: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaFleet: string;
    ctaRoutes: string;
  }
> = {
  es: {
    introP1:
      "Nuestros clientes capturan momentos inolvidables navegando por las aguas turquesa de la Costa Brava. Desde las calas escondidas de Lloret de Mar hasta los impresionantes acantilados cerca de Tossa de Mar, cada salida en barco es una oportunidad para crear recuerdos que duran toda la vida.",
    introP2pre: "Tanto si navegas con nuestra flota de",
    introP2licenseFree: "barcos sin licencia",
    introP2mid: "como si prefieres un",
    introP2licensed: "barco con licencia",
    introP2post:
      "para explorar mas lejos, las fotos de esta galeria muestran la variedad de experiencias que puedes vivir: snorkel en aguas cristalinas, atardeceres desde cubierta, fondeo en calas virgenes y la diversion en familia que solo el mar puede ofrecer.",
    ctaTitle: "Crea tus propios recuerdos",
    ctaSubtitle:
      "Explora la Costa Brava desde el agua. Elige tu barco, reserva tu fecha y preparate para una experiencia inolvidable.",
    ctaFleet: "Ver nuestra flota",
    ctaRoutes: "Descubrir rutas",
  },
  en: {
    introP1:
      "Our customers capture unforgettable moments sailing through the turquoise waters of the Costa Brava. From the hidden coves of Lloret de Mar to the stunning cliffs near Tossa de Mar, every boat trip is a chance to create memories that last a lifetime.",
    introP2pre: "Whether you sail with our fleet of",
    introP2licenseFree: "licence-free boats",
    introP2mid: "or prefer a",
    introP2licensed: "licensed boat",
    introP2post:
      "to explore further, the photos in this gallery show the variety of experiences you can enjoy: snorkelling in crystal-clear waters, sunsets from the deck, anchoring in pristine coves and the family fun that only the sea can offer.",
    ctaTitle: "Create your own memories",
    ctaSubtitle:
      "Explore the Costa Brava from the water. Choose your boat, book your date and get ready for an unforgettable experience.",
    ctaFleet: "See our fleet",
    ctaRoutes: "Discover routes",
  },
  fr: {
    introP1:
      "Nos clients capturent des moments inoubliables en naviguant dans les eaux turquoise de la Costa Brava. Des criques cachees de Lloret de Mar aux falaises impressionnantes pres de Tossa de Mar, chaque sortie en bateau est une occasion de creer des souvenirs qui durent toute la vie.",
    introP2pre: "Que vous naviguiez avec notre flotte de",
    introP2licenseFree: "bateaux sans permis",
    introP2mid: "ou que vous preferiez un",
    introP2licensed: "bateau avec permis",
    introP2post:
      "pour explorer plus loin, les photos de cette galerie montrent la variete d'experiences que vous pouvez vivre : snorkeling dans des eaux cristallines, couchers de soleil depuis le pont, mouillage dans des criques vierges et le plaisir en famille que seule la mer peut offrir.",
    ctaTitle: "Creez vos propres souvenirs",
    ctaSubtitle:
      "Explorez la Costa Brava depuis la mer. Choisissez votre bateau, reservez votre date et preparez-vous pour une experience inoubliable.",
    ctaFleet: "Voir notre flotte",
    ctaRoutes: "Decouvrir les itineraires",
  },
  de: {
    introP1:
      "Unsere Kunden fangen unvergessliche Momente beim Segeln durch das turkisfarbene Wasser der Costa Brava ein. Von den versteckten Buchten von Lloret de Mar bis zu den beeindruckenden Klippen bei Tossa de Mar ist jeder Bootsausflug eine Gelegenheit, Erinnerungen zu schaffen, die ein Leben lang halten.",
    introP2pre: "Ob Sie mit unserer Flotte von",
    introP2licenseFree: "fuhrerscheinfreien Booten",
    introP2mid: "segeln oder ein",
    introP2licensed: "Boot mit Fuhrerschein",
    introP2post:
      "bevorzugen, um weiter zu erkunden — die Fotos in dieser Galerie zeigen die Vielfalt der Erlebnisse: Schnorcheln in kristallklarem Wasser, Sonnenuntergange vom Deck, Ankern in unberuhrten Buchten und der Familienspass, den nur das Meer bieten kann.",
    ctaTitle: "Schaffen Sie Ihre eigenen Erinnerungen",
    ctaSubtitle:
      "Erkunden Sie die Costa Brava vom Wasser aus. Wahlen Sie Ihr Boot, buchen Sie Ihr Datum und bereiten Sie sich auf ein unvergessliches Erlebnis vor.",
    ctaFleet: "Unsere Flotte ansehen",
    ctaRoutes: "Routen entdecken",
  },
  nl: {
    introP1:
      "Onze klanten leggen onvergetelijke momenten vast terwijl ze over het turquoise water van de Costa Brava varen. Van de verborgen baaien van Lloret de Mar tot de indrukwekkende kliffen bij Tossa de Mar, elke boottocht is een kans om herinneringen te creeren die een leven lang meegaan.",
    introP2pre: "Of u nu vaart met onze vloot van",
    introP2licenseFree: "boten zonder vaarbewijs",
    introP2mid: "of de voorkeur geeft aan een",
    introP2licensed: "boot met vaarbewijs",
    introP2post:
      "om verder te verkennen, de foto's in deze galerij tonen de verscheidenheid aan ervaringen: snorkelen in kristalhelder water, zonsondergangen vanaf het dek, ankeren in ongerepte baaien en het familieplezier dat alleen de zee kan bieden.",
    ctaTitle: "Maak uw eigen herinneringen",
    ctaSubtitle:
      "Verken de Costa Brava vanaf het water. Kies uw boot, boek uw datum en bereid u voor op een onvergetelijke ervaring.",
    ctaFleet: "Onze vloot bekijken",
    ctaRoutes: "Routes ontdekken",
  },
  it: {
    introP1:
      "I nostri clienti catturano momenti indimenticabili navigando nelle acque turchesi della Costa Brava. Dalle calette nascoste di Lloret de Mar alle impressionanti scogliere vicino a Tossa de Mar, ogni uscita in barca e un'opportunita per creare ricordi che durano tutta la vita.",
    introP2pre: "Sia che navighi con la nostra flotta di",
    introP2licenseFree: "barche senza patente",
    introP2mid: "o che preferisca una",
    introP2licensed: "barca con patente",
    introP2post:
      "per esplorare piu lontano, le foto di questa galleria mostrano la varieta di esperienze che puoi vivere: snorkeling in acque cristalline, tramonti dal ponte, ancoraggio in calette incontaminate e il divertimento in famiglia che solo il mare puo offrire.",
    ctaTitle: "Crea i tuoi ricordi",
    ctaSubtitle:
      "Esplora la Costa Brava dall'acqua. Scegli la tua barca, prenota la tua data e preparati per un'esperienza indimenticabile.",
    ctaFleet: "Vedi la nostra flotta",
    ctaRoutes: "Scopri gli itinerari",
  },
  ru: {
    introP1:
      "Наши клиенты запечатлевают незабываемые моменты, плавая по бирюзовым водам Коста-Бравы. От скрытых бухт Льорет-де-Мар до впечатляющих скал возле Тосса-де-Мар — каждая морская прогулка это возможность создать воспоминания на всю жизнь.",
    introP2pre: "Плаваете ли вы на нашем флоте",
    introP2licenseFree: "лодок без лицензии",
    introP2mid: "или предпочитаете",
    introP2licensed: "лодку с лицензией",
    introP2post:
      "для дальних путешествий — фотографии в этой галерее показывают разнообразие впечатлений: снорклинг в кристально чистой воде, закаты с палубы, якорные стоянки в нетронутых бухтах и семейное веселье, которое может подарить только море.",
    ctaTitle: "Создайте свои воспоминания",
    ctaSubtitle:
      "Исследуйте Коста-Браву с воды. Выберите лодку, забронируйте дату и приготовьтесь к незабываемому опыту.",
    ctaFleet: "Посмотреть наш флот",
    ctaRoutes: "Открыть маршруты",
  },
  ca: {
    introP1:
      "Els nostres clients capturen moments inoblidables navegant per les aigues turquesa de la Costa Brava. Des de les cales amagades de Lloret de Mar fins als impressionants penya-segats prop de Tossa de Mar, cada sortida en vaixell es una oportunitat per crear records que duren tota la vida.",
    introP2pre: "Tant si navegues amb la nostra flota de",
    introP2licenseFree: "barques sense llicencia",
    introP2mid: "com si prefereixes una",
    introP2licensed: "barca amb llicencia",
    introP2post:
      "per explorar mes lluny, les fotos d'aquesta galeria mostren la varietat d'experiencies que pots viure: snorkel en aigues cristal·lines, postes de sol des de coberta, fondeig en cales verges i la diversio en familia que nomes el mar pot oferir.",
    ctaTitle: "Crea els teus propis records",
    ctaSubtitle:
      "Explora la Costa Brava des de l'aigua. Tria la teva barca, reserva la teva data i prepara't per a una experiencia inoblidable.",
    ctaFleet: "Veure la nostra flota",
    ctaRoutes: "Descobrir rutes",
  },
};

// Post-era (RD 1188/2025): from 2026-10-01 there is no licence-free fleet, so the
// sentence pairs the licensed boats with the skippered excursion instead.
type PostEraKey = "introP2licenseFree" | "introP2mid" | "introP2licensed" | "introP2post";

const galleryTextPostEra: Record<string, Record<PostEraKey, string>> = {
  es: {
    introP2licenseFree: "barcos con licencia",
    introP2mid: "como si prefieres una",
    introP2licensed: "excursión con patrón",
    introP2post:
      "en la que solo te dejas llevar, las fotos de esta galería muestran la variedad de experiencias que puedes vivir: snorkel en aguas cristalinas, atardeceres desde cubierta, fondeo en calas vírgenes y la diversión en familia que solo el mar puede ofrecer.",
  },
  en: {
    introP2licenseFree: "licensed boats",
    introP2mid: "or prefer a",
    introP2licensed: "skippered excursion",
    introP2post:
      "where you simply relax, the photos in this gallery show the variety of experiences you can enjoy: snorkelling in crystal-clear waters, sunsets from the deck, anchoring in pristine coves and the family fun that only the sea can offer.",
  },
  fr: {
    introP2licenseFree: "bateaux avec permis",
    introP2mid: "ou que vous préfériez une",
    introP2licensed: "excursion avec skipper",
    introP2post:
      "pour simplement profiter, les photos de cette galerie montrent la variété d'expériences que vous pouvez vivre : snorkeling dans des eaux cristallines, couchers de soleil depuis le pont, mouillage dans des criques vierges et le plaisir en famille que seule la mer peut offrir.",
  },
  de: {
    introP2licenseFree: "Booten mit Führerschein",
    introP2mid: "fahren oder eine",
    introP2licensed: "Ausfahrt mit Skipper",
    introP2post:
      "bevorzugen, um einfach zu genießen: Die Fotos in dieser Galerie zeigen die Vielfalt der Erlebnisse, vom Schnorcheln in kristallklarem Wasser über Sonnenuntergänge vom Deck und Ankern in unberührten Buchten bis zum Familienspaß, den nur das Meer bieten kann.",
  },
  nl: {
    introP2licenseFree: "boten met vaarbewijs",
    introP2mid: "of de voorkeur geeft aan een",
    introP2licensed: "excursie met schipper",
    introP2post:
      "om gewoon te genieten, de foto's in deze galerij tonen de verscheidenheid aan ervaringen: snorkelen in kristalhelder water, zonsondergangen vanaf het dek, ankeren in ongerepte baaien en het familieplezier dat alleen de zee kan bieden.",
  },
  it: {
    introP2licenseFree: "barche con patente",
    introP2mid: "o che preferisca la nostra",
    introP2licensed: "escursione con skipper",
    introP2post:
      "per goderti il mare senza pensieri, le foto di questa galleria mostrano la varietà di esperienze che puoi vivere: snorkeling in acque cristalline, tramonti dal ponte, ancoraggio in calette incontaminate e il divertimento in famiglia che solo il mare può offrire.",
  },
  ru: {
    introP2licenseFree: "лодок с правами",
    introP2mid: "или предпочитаете",
    introP2licensed: "экскурсию с капитаном",
    introP2post:
      "чтобы просто отдохнуть, фотографии в этой галерее показывают разнообразие впечатлений: снорклинг в кристально чистой воде, закаты с палубы, якорные стоянки в нетронутых бухтах и семейное веселье, которое может подарить только море.",
  },
  ca: {
    introP2licenseFree: "barques amb llicència",
    introP2mid: "com si prefereixes una",
    introP2licensed: "excursió amb patró",
    introP2post:
      "per només gaudir, les fotos d'aquesta galeria mostren la varietat d'experiències que pots viure: snorkel en aigües cristal·lines, postes de sol des de coberta, fondeig en cales verges i la diversió en família que només el mar pot oferir.",
  },
};

function getGalleryText(language: Language) {
  const base = galleryText[language] || galleryText.es;
  return isLicenseFreeEraActive()
    ? base
    : { ...base, ...(galleryTextPostEra[language] || galleryTextPostEra.es) };
}

interface GalleryPhoto {
  id: string;
  imageUrl: string;
  caption: string | null;
  customerName: string;
  boatName: string | null;
  boatId: string | null;
  tripDate: string | null;
  createdAt: string;
}

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const gt = getGalleryText(language);

  const { data: photos = [], isLoading } = useQuery<GalleryPhoto[]>({
    queryKey: ["/api/gallery"],
  });

  const seoConfig = getSEOConfig("gallery", language) || {
    title: "Galeria de Fotos | Costa Brava Rent a Boat",
    description:
      "Fotos de nuestros clientes disfrutando en barco por la Costa Brava. Comparte tu experiencia.",
  };
  const canonical = generateCanonicalUrl("gallery", language);
  const hreflangLinks = generateHreflangLinks("gallery");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.breadcrumbs.home, url: "/" },
    { name: t.breadcrumbs.gallery, url: "/galeria" },
  ]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <PageShell
      seo={
        <SEO
          title={seoConfig.title}
          description={seoConfig.description}
          keywords={seoConfig.keywords}
          ogImage={seoConfig.image}
          canonical={canonical}
          hreflang={hreflangLinks}
          jsonLd={breadcrumbSchema}
        />
      }
    >
      <>
        <PageHero
          variant="panel"
          actions={<PillButton href={localizedPath("home") + "#fleet"}>{gt.ctaFleet}</PillButton>}
          title={t.gallery?.title || "Galeria de Fotos"}
          subtitle={
            t.gallery?.subtitle || "Fotos de nuestros clientes disfrutando de la Costa Brava"
          }
        />

        {/* PHOTO GRID */}
        <Sheet tone="background" next="background">
          <div className="container mx-auto max-w-6xl px-4">
            <button
              type="button"
              onClick={() => setShowSubmitForm(true)}
              className="mb-8 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[calc(14.67px*var(--rs,1))] border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t.gallery?.sharePhoto || "Comparte tu foto"}
            </button>

            {isLoading ? (
              <div className="flex justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary motion-reduce:animate-none" />
              </div>
            ) : photos.length === 0 ? (
              <p className="py-12 text-center text-lg text-muted-foreground">
                {t.gallery?.noPhotos || "Aun no hay fotos. Se el primero en compartir!"}
              </p>
            ) : (
              /* Masonry grid with CSS columns */
              <Rise className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
                {photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="group w-full cursor-pointer break-inside-avoid text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 rounded-2xl"
                    onClick={() => openLightbox(index)}
                    aria-label={`Ver imagen ${index + 1} en pantalla completa`}
                  >
                    <div className="overflow-hidden rounded-[20px] bg-panel">
                      <img
                        data-gallery-photo={index}
                        src={photo.imageUrl}
                        alt={photo.caption || `Photo by ${photo.customerName}`}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.03]"
                        loading="lazy"
                        width={600}
                        height={450}
                      />
                      <div className="p-3">
                        {photo.caption && (
                          <p className="mb-1 text-sm text-muted-foreground">{photo.caption}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {photo.customerName}
                          {photo.boatName && ` - ${photo.boatName}`}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </Rise>
            )}
          </div>
        </Sheet>

        {/* CTA: closes over the footer colour */}
        <CtaSheet
          next="footer"
          title={gt.ctaTitle}
          text={gt.ctaSubtitle}
          actions={
            <>
              <PillButton tone="light" href={localizedPath("home") + "#fleet"}>
                {gt.ctaFleet}
              </PillButton>
              <a href={localizedPath("routes")} className={PILL_ON_NAVY}>
                {gt.ctaRoutes}
              </a>
            </>
          }
        />

        <PhotoLightbox
          photos={photos}
          initialIndex={lightboxIndex}
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
          getOrigin={i => document.querySelector<HTMLElement>(`[data-gallery-photo="${i}"]`)}
        />

        <PhotoSubmissionForm
          open={showSubmitForm}
          onOpenChange={setShowSubmitForm}
          onSuccess={() => queryClient.invalidateQueries({ queryKey: ["/api/gallery"] })}
        />
      </>
    </PageShell>
  );
}
