import { ClickEffects } from "@/components/ui/click-effects";
import { useState, useEffect, useRef, lazy, Suspense, Component } from "react";
import { Switch, Route, useSearch, useLocation, useParams, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider, useLanguage } from "@/hooks/use-language";
import type { Language } from "@/hooks/use-language";
import { BookingModalProvider } from "@/hooks/useBookingModal";
import { useUtmCapture } from "@/hooks/useUtmCapture";
import { trackJsError } from "@/utils/analytics";
import { repairAndReload } from "@/utils/swAutoUpdate";
import { useJourneyState } from "@/hooks/useJourneyState";
import { isValidLang, resolveSlug, isSchoolHubSlug, getSchoolHubPath } from "@shared/i18n-routes";
import { OCCASION_MATRIX_ENABLED } from "@shared/occasionMatrix";
import { resolveMatrixSlug } from "@shared/occasionMatrixPage";
import type { PageKey } from "@shared/i18n-routes";

// Import critical components (above the fold)
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

// Lazy load below-fold homepage sections
const FleetSection = lazy(() => import("@/components/FleetSection"));
const LifetimeStatsSection = lazy(() => import("@/components/LifetimeStatsSection"));
const ActivitiesSection = lazy(() => import("@/components/ActivitiesSection"));
const TitulinSection = lazy(() => import("@/components/TitulinSection"));
const BusinessLinesBento = lazy(() => import("@/components/BusinessLinesBento"));
const FAQPreview = lazy(() => import("@/components/FAQPreview"));
const HomeSummarySection = lazy(() => import("@/components/HomeSummarySection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));

// Lazy load non-critical components
const BookingFormWidget = lazy(() => import("./components/BookingFormWidget"));
const CRMDashboard = lazy(() => import("./components/CRMDashboard"));
const BoatDetailPage = lazy(() => import("./components/BoatDetailPage"));
const CondicionesGenerales = lazy(() => import("./components/CondicionesGenerales"));
const FAQPage = lazy(() => import("@/pages/faq"));
const GlosarioPage = lazy(() => import("@/pages/glosario"));
const PrivacyPolicyPage = lazy(() => import("@/pages/privacy-policy"));
const TermsConditionsPage = lazy(() => import("@/pages/terms-conditions"));
const CookiesPolicyPage = lazy(() => import("@/pages/cookies-policy"));
const LegalNoticePage = lazy(() => import("@/pages/legal-notice"));
const LocationBlanesPage = lazy(() => import("@/pages/location-blanes"));
const LocationLloretPage = lazy(() => import("@/pages/location-lloret-de-mar"));
const LocationTossaPage = lazy(() => import("@/pages/location-tossa-de-mar"));
const LocationMalgratPage = lazy(() => import("@/pages/location-malgrat-de-mar"));
const LocationSantaSusannaPage = lazy(() => import("@/pages/location-santa-susanna"));
const LocationCalellaPage = lazy(() => import("@/pages/location-calella"));
const LocationPinedaDeMarPage = lazy(() => import("@/pages/location-pineda-de-mar"));
const LocationPalafollsPage = lazy(() => import("@/pages/location-palafolls"));
const LocationTorderaPage = lazy(() => import("@/pages/location-tordera"));
const CategoryLicenseFreePage = lazy(() => import("@/pages/category-license-free"));
const CategoryLicensedPage = lazy(() => import("@/pages/category-licensed"));
const TestimoniosPage = lazy(() => import("@/pages/testimonios"));
const BlogPage = lazy(() => import("@/pages/blog"));
const BlogDetailPage = lazy(() => import("@/pages/blog-detail"));
const DestinationDetailPage = lazy(() => import("@/pages/destination-detail"));
const ClientDashboardPage = lazy(() => import("@/pages/ClientDashboardPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const GalleryPage = lazy(() => import("@/pages/gallery"));
const RoutesPage = lazy(() => import("@/pages/routes"));
const AiCitationsPage = lazy(() => import("@/pages/ai-citations"));
const AiConnectorPage = lazy(() => import("@/pages/ai-connector"));
const GiftCardsPage = lazy(() => import("@/pages/gift-cards"));
const CancelBookingPage = lazy(() => import("@/pages/CancelBookingPage"));
const PricingPage = lazy(() => import("@/pages/pricing"));
const LocationBarcelonaPage = lazy(() => import("@/pages/location-barcelona"));
const LocationCostaBravaPage = lazy(() => import("@/pages/alquiler-barcos-costa-brava"));
const ActivitySnorkelPage = lazy(() => import("@/pages/activity-snorkel"));
const ActivityFamiliesPage = lazy(() => import("@/pages/activity-families"));
const ActivitySunsetPage = lazy(() => import("@/pages/activity-sunset"));
const ActivityFishingPage = lazy(() => import("@/pages/activity-fishing"));
const AboutPage = lazy(() => import("@/pages/about"));
const SharedSailingPage = lazy(() => import("@/pages/shared-sailing"));
const JetSkiCircuitoPage = lazy(() => import("@/pages/jet-ski-circuito"));
const JetSkiExcursionPage = lazy(() => import("@/pages/jet-ski-excursion"));
const EfoilBlanesPage = lazy(() => import("@/pages/efoil-blanes"));
const JetSkiBlanesHubPage = lazy(() => import("@/pages/jet-ski-blanes"));
const ScootersPage = lazy(() => import("@/pages/scooters"));
const BoatClubPage = lazy(() => import("@/pages/boat-club"));
const ActivitiesPage = lazy(() => import("@/pages/actividades"));
const CategoryCaptainedPage = lazy(() => import("@/pages/category-captained"));
const NavigationLicensePage = lazy(() => import("@/pages/licencia-navegacion"));
const GarantiasPage = lazy(() => import("@/pages/garantias"));
const TiendaPage = lazy(() => import("@/pages/tienda"));
const FuegosBlanesPage = lazy(() => import("@/pages/fuegos-blanes"));
const AdiosPedroPage = lazy(() => import("@/pages/adios-pedro"));
const OccasionMatrixPage = lazy(() => import("@/pages/OccasionMatrixPage"));
const EscuelaNauticaBlanesPage = lazy(() => import("@/pages/escuela-nautica-blanes"));

const NotFound = lazy(() => import("@/pages/not-found"));
const OnboardingPage = lazy(() => import("@/pages/OnboardingPage"));
const AccessibilityDeclarationPage = lazy(() => import("@/pages/accessibility-declaration"));

import { RouteProgressBar } from "./components/RouteProgressBar";
import { usePrefetchCriticalRoutes } from "@/hooks/usePrefetch";
const WhatsAppFloatingButton = lazy(() => import("./components/WhatsAppFloatingButton"));
const CookieBanner = lazy(() => import("./components/CookieBanner"));
const ReturnVisitorBanner = lazy(() => import("./components/ReturnVisitorBanner").then(m => ({ default: m.ReturnVisitorBanner })));

const ReviewsSection = lazy(() => import("@/components/ReviewsSection"));
const HomePageSEO = lazy(() => import("@/components/HomePageSEO"));

// SPA Virtual Pageview Tracking
function usePageViewTracking() {
  const [location] = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: 'virtual_page_view',
        page_location: window.location.href,
        page_path: location,
        page_title: document.title,
        user_language: document.documentElement.lang || 'es',
      });
    }

    if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).fbq) {
      ((window as unknown as Record<string, unknown>).fbq as (...args: unknown[]) => void)('track', 'PageView');
    }
  }, [location]);
}

class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    trackJsError(error.message, "ErrorBoundary", 0);
    void repairAndReload();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Algo ha ido mal</h1>
          <p className="text-muted-foreground">Ha ocurrido un error inesperado. Por favor recarga la página.</p>
          <button
            onClick={() => void repairAndReload(true)}
            className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Recargar página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function HomePage() {
  usePrefetchCriticalRoutes();

  return (
    <div className="min-h-screen">
      <Suspense fallback={null}>
        <HomePageSEO />
      </Suspense>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<div className="min-h-[560px]" />}>
          <BusinessLinesBento />
        </Suspense>
        {/* v2 (2026-12): boats, jet ski / eFoil, one trust band, the titulín
            band, FAQ and one contact + map band. Extras, "why us" and the weather
            guarantee left the home (boat pages, /garantias and footer). Licence-free boats leave the fleet on
            2026-10-01 by themselves (isPubliclyListed). */}
        <Suspense fallback={<div className="min-h-[400px] below-fold" />}>
          <FleetSection excludeActivities />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px] below-fold" />}>
          <ActivitiesSection />
        </Suspense>
        <Suspense fallback={null}>
          <LifetimeStatsSection />
        </Suspense>
        <Suspense fallback={null}>
          <ReviewsSection tone="muted" next="navy" />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px] below-fold" />}>
          <TitulinSection />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px] below-fold" />}>
          <FAQPreview />
        </Suspense>
        <Suspense fallback={null}>
          <HomeSummarySection />
        </Suspense>
        <Suspense fallback={<div className="min-h-[400px] below-fold" />}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

// Full-page host for the same 6-step wizard the Hero modal opens. Until
// 2026-07-30 this route rendered a separate 3-step flow (components/booking-flow)
// that never produced a single request in production while the modal produced
// 562 — so the duplicate died and the route now mounts the wizard that converts.
function BookingFlowPage() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const { localizedPath } = useLanguage();
  const params = new URLSearchParams(search);

  return (
    <div className="h-[100dvh] flex flex-col bg-background pb-safe pt-[max(env(safe-area-inset-top),var(--cookie-top,0px))]">
      <BookingFormWidget
        preSelectedBoatId={params.get("boat") || undefined}
        prefillDate={params.get("date") || undefined}
        prefillTime={params.get("time") || undefined}
        prefillDuration={params.get("duration") || undefined}
        onClose={() => setLocation(localizedPath("home"))}
      />
    </div>
  );
}

function CRMDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [, setLocation] = useLocation();
  const { localizedPath } = useLanguage();
  const setLocationRef = useRef(setLocation);
  useEffect(() => { setLocationRef.current = setLocation; });
  // El recorte de 1px de texto es solo de las rutas publicas (index.css: html.crm).
  useEffect(() => {
    document.documentElement.classList.add("crm");
    return () => document.documentElement.classList.remove("crm");
  }, []);

  useEffect(() => {
    const authenticated = sessionStorage.getItem("adminAuthenticated");
    if (authenticated) {
      setIsAuthenticated(true);
    } else {
      setLocation(localizedPath("login"));
    }
  }, [setLocation, localizedPath]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const refreshInterval = setInterval(async () => {
      try {
        const response = await fetch("/api/auth/refresh-token", {
          method: "POST",
          credentials: "include",
        });

        if (!response.ok) {
          sessionStorage.clear();
          setLocationRef.current(localizedPath("login"));
        }
      } catch {
        // Silent failure on refresh
      }
    }, 50 * 60 * 1000);

    return () => clearInterval(refreshInterval);
  }, [isAuthenticated, localizedPath]);

  if (!isAuthenticated) {
    return null;
  }

  return <CRMDashboard adminToken="cookie" />;
}

function MainRouteFallback() {
  return (
    <div className="min-h-screen">
      <div className="h-16" />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="h-8 w-64 bg-muted animate-pulse rounded mb-6" />
        <div className="h-4 w-full bg-muted animate-pulse rounded mb-3" />
        <div className="h-4 w-3/4 bg-muted animate-pulse rounded mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-48 bg-muted animate-pulse rounded-lg" />
          <div className="h-48 bg-muted animate-pulse rounded-lg" />
          <div className="h-48 bg-muted animate-pulse rounded-lg" />
        </div>
      </div>
    </div>
  );
}

function SecondaryRouteFallback() {
  return (
    <div className="min-h-screen">
      <div className="h-16" />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-8" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
          <div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
          <div className="h-4 w-4/6 bg-muted animate-pulse rounded" />
        </div>
      </div>
    </div>
  );
}

function MinimalRouteFallback() {
  return <div className="min-h-screen" />;
}

// Static page component map for PageResolver
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PAGE_COMPONENTS: Record<string, React.LazyExoticComponent<any> | React.ComponentType<any>> = {
  locationBlanes: LocationBlanesPage,
  locationLloret: LocationLloretPage,
  locationTossa: LocationTossaPage,
  locationMalgrat: LocationMalgratPage,
  locationSantaSusanna: LocationSantaSusannaPage,
  locationCalella: LocationCalellaPage,
  locationPinedaDeMar: LocationPinedaDeMarPage,
  locationPalafolls: LocationPalafollsPage,
  locationTordera: LocationTorderaPage,
  locationBarcelona: LocationBarcelonaPage,
  locationCostaBrava: LocationCostaBravaPage,
  categoryLicenseFree: CategoryLicenseFreePage,
  categoryLicensed: CategoryLicensedPage,
  blog: BlogPage,
  faq: FAQPage,
  glossary: GlosarioPage,
  gallery: GalleryPage,
  routes: RoutesPage,
  destinations: RoutesPage,
  pricing: PricingPage,
  testimonials: TestimoniosPage,
  giftCards: GiftCardsPage,
  about: AboutPage,
  garantias: GarantiasPage,
  sharedSailing: SharedSailingPage,
  jetskiCircuito: JetSkiCircuitoPage,
  jetskiExcursion: JetSkiExcursionPage,
  efoilBlanes: EfoilBlanesPage,
  jetskiHub: JetSkiBlanesHubPage,
  scooters: ScootersPage,
  boatClub: BoatClubPage,
  activities: ActivitiesPage,
  categoryCaptained: CategoryCaptainedPage,
  navigationLicense: NavigationLicensePage,
  tienda: TiendaPage,
  fuegosBlanes: FuegosBlanesPage,
  adiosPedro: AdiosPedroPage,
  activitySnorkel: ActivitySnorkelPage,
  activityFamilies: ActivityFamiliesPage,
  activitySunset: ActivitySunsetPage,
  activityFishing: ActivityFishingPage,
  privacyPolicy: PrivacyPolicyPage,
  termsConditions: TermsConditionsPage,
  cookiesPolicy: CookiesPolicyPage,
  legalNotice: LegalNoticePage,
  condicionesGenerales: CondicionesGenerales,
  accessibility: AccessibilityDeclarationPage,
  login: LoginPage,
  onboarding: OnboardingPage,
  myAccount: ClientDashboardPage,
  clientDashboard: ClientDashboardPage,
  booking: BookingFlowPage,
};

// Fallback group for Suspense based on page key
const MAIN_ROUTE_KEYS = new Set<string>([
  "pricing", "gallery", "categoryLicenseFree", "categoryLicensed",
  "giftCards", "testimonials", "booking",
]);

const MINIMAL_ROUTE_KEYS = new Set<string>([
  "login", "onboarding", "myAccount", "clientDashboard",
  "privacyPolicy", "termsConditions", "cookiesPolicy", "legalNotice",
  "condicionesGenerales", "accessibility", "crm",
]);

function getFallback(pageKey: string) {
  if (MAIN_ROUTE_KEYS.has(pageKey)) return <MainRouteFallback />;
  if (MINIMAL_ROUTE_KEYS.has(pageKey)) return <MinimalRouteFallback />;
  return <SecondaryRouteFallback />;
}

// Resolves a static page slug to its component
function PageResolver() {
  const { localizedPath, language } = useLanguage();
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  if (!slug) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  // Handle fleet-related slugs -> redirect to homepage #fleet anchor
  const fleetSlugs = ["barcos", "flota", "fleet", "flotte", "floot", "boten"];
  if (fleetSlugs.includes(slug)) {
    const homePath = localizedPath("home");
    window.location.href = homePath + "#fleet";
    return null;
  }

  // Handle booking-related slugs -> redirect to localized booking path
  const bookingSlugs = ["reservar", "reserva", "buchen", "boeken", "prenotare", "rezervirovat"];
  if (bookingSlugs.includes(slug)) {
    return <Redirect to={localizedPath("booking")} />;
  }

  // Escola Nàutica Blanes hub: es/ca/en only and outside ROUTE_SLUGS. Valid solely as its own
  // language/slug pair; every other language (or another language's slug) is a real 404.
  if (isSchoolHubSlug(slug)) {
    if (getSchoolHubPath(language) !== `/${language}/${slug}`) {
      return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
    }
    return <Suspense fallback={<SecondaryRouteFallback />}><EscuelaNauticaBlanesPage /></Suspense>;
  }

  // Programmatic matrix pages (occasion × location) — gated by the master switch.
  // Resolved here because their composite slugs are not in ROUTE_SLUGS.
  if (OCCASION_MATRIX_ENABLED) {
    const matrixCombo = resolveMatrixSlug(slug);
    if (matrixCombo) {
      return (
        <Suspense fallback={<MinimalRouteFallback />}>
          <OccasionMatrixPage combo={matrixCombo} />
        </Suspense>
      );
    }
  }

  const resolved = resolveSlug(slug);

  if (!resolved) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  // Dynamic routes should not be handled here -- they have explicit Route entries
  // But if someone navigates to e.g. /es/blog without a slug, it resolves to blogDetail or blog
  // For ambiguous slugs (blog, destinos), prefer the index page over the detail page
  const pageKey = resolved.pageKey as string;

  // CRM gets special treatment since it has a sub-path for tabs
  if (pageKey === "crm") {
    return <Suspense fallback={<MinimalRouteFallback />}><CRMDashboardPage /></Suspense>;
  }

  const PageComponent = PAGE_COMPONENTS[pageKey];

  if (!PageComponent) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  return <Suspense fallback={getFallback(pageKey)}><PageComponent /></Suspense>;
}

// Map from index page keys to their dynamic counterparts.
// resolveSlug may return the index page key when the slug is ambiguous (e.g. "blog").
const DYNAMIC_KEY_MAP: Record<string, PageKey> = {
  blog: "blogDetail",
  blogDetail: "blogDetail",
  destinations: "destinationDetail",
  destinationDetail: "destinationDetail",
  boatDetail: "boatDetail",
  cancel: "cancel",
};

function DynamicPageResolver() {
  const params = useParams<{ slug: string; param: string }>();
  const slug = params.slug;
  const dynamicParam = params.param;

  if (!slug || !dynamicParam) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  const resolved = resolveSlug(slug);

  if (!resolved) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  const dynamicKey = DYNAMIC_KEY_MAP[resolved.pageKey];

  if (!dynamicKey) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }

  if (dynamicKey === "boatDetail") {
    return <Suspense fallback={<MainRouteFallback />}><BoatDetailPage boatId={dynamicParam} /></Suspense>;
  }

  if (dynamicKey === "blogDetail") {
    return <Suspense fallback={<SecondaryRouteFallback />}><BlogDetailPage slug={dynamicParam} /></Suspense>;
  }

  if (dynamicKey === "destinationDetail") {
    return <Suspense fallback={<SecondaryRouteFallback />}><DestinationDetailPage slug={dynamicParam} /></Suspense>;
  }

  if (dynamicKey === "cancel") {
    return <Suspense fallback={<MinimalRouteFallback />}><CancelBookingPage token={dynamicParam} /></Suspense>;
  }

  return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
}

// Detects the user language from localStorage or browser for the root redirect
function detectLanguageForRedirect(): Language {
  const saved = localStorage.getItem('costa-brava-language');
  if (saved && isValidLang(saved)) return saved as Language;

  const browserLang = navigator.language || navigator.languages?.[0] || 'es';
  const langCode = browserLang.toLowerCase().split('-')[0];
  if (isValidLang(langCode)) return langCode as Language;
  return 'es';
}

function RootRedirect() {
  const lang = detectLanguageForRedirect();
  return <Redirect to={`/${lang}/`} />;
}

// Validates the :lang param and renders home or 404
function LangHome() {
  const params = useParams<{ lang: string }>();
  if (!params.lang || !isValidLang(params.lang)) {
    return <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>;
  }
  return <HomePage />;
}

// CRM route handler with optional tab
function CRMRoute() {
  return <Suspense fallback={<MinimalRouteFallback />}><CRMDashboardPage /></Suspense>;
}

// Legacy redirect helpers for unprefixed paths in Markdown content & old links
function LegacyBoatRedirect() {
  const params = useParams<{ id: string }>();
  const { localizedPath } = useLanguage();
  return <Redirect to={localizedPath("boatDetail", params.id)} />;
}

function LegacyBlogRedirect() {
  const params = useParams<{ slug: string }>();
  const { localizedPath } = useLanguage();
  return <Redirect to={localizedPath("blogDetail", params.slug)} />;
}

function LegacyFleetRedirect() {
  const { localizedPath } = useLanguage();
  return <Redirect to={localizedPath("home") + "#fleet"} />;
}

function Router() {
  useUtmCapture();
  usePageViewTracking();
  return (
    <Switch>
      {/* Root: redirect to /:lang/ */}
      <Route path="/" component={RootRedirect} />

      {/* CRM routes — must come before /:lang to avoid being caught as a language slug */}
      <Route path="/crm/:tab?" component={CRMRoute} />
      <Route path="/:lang/crm/:tab?" component={CRMRoute} />

      {/* Legacy unprefixed routes — redirect to localized equivalents */}
      <Route path="/barco/:id" component={LegacyBoatRedirect} />
      <Route path="/blog/:slug" component={LegacyBlogRedirect} />
      <Route path="/barcos" component={LegacyFleetRedirect} />

      {/* AI Citation Hub — single anchor-addressable page for assistant citations */}
      <Route path="/ai-citations">
        {() => <Suspense fallback={<MinimalRouteFallback />}><AiCitationsPage /></Suspense>}
      </Route>

      {/* Public documentation of the MCP connector (Claude directory) */}
      <Route path="/ai-connector">
        {() => <Suspense fallback={<MinimalRouteFallback />}><AiConnectorPage /></Suspense>}
      </Route>

      {/* /:lang/ home page */}
      <Route path="/:lang" component={LangHome} />

      {/* Dynamic routes: /:lang/:slug/:param */}
      <Route path="/:lang/:slug/:param" component={DynamicPageResolver} />

      {/* Static routes: /:lang/:slug */}
      <Route path="/:lang/:slug" component={PageResolver} />

      {/* 404 fallback */}
      <Route>
        {() => <Suspense fallback={<MinimalRouteFallback />}><NotFound /></Suspense>}
      </Route>
    </Switch>
  );
}

function App() {
  useJourneyState();

  useEffect(() => {
    const initDeferred = () => {
      import("./utils/web-vitals").then(({ initWebVitals }) => initWebVitals());

      const metaPixelId = document.querySelector('meta[name="fb-pixel-id"]')?.getAttribute("content");
      if (metaPixelId) {
        import("./utils/meta-pixel").then(({ initMetaPixel }) => initMetaPixel(metaPixelId));
      }
    };

    if ("requestIdleCallback" in window) {
      (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(initDeferred, { timeout: 5000 });
    } else {
      setTimeout(initDeferred, 3000);
    }
  }, []);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      trackJsError(
        event.message || 'Unknown error',
        event.filename || 'unknown',
        event.lineno || 0,
      );
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <BookingModalProvider>
            <TooltipProvider>
              <Toaster />
              <ClickEffects />
              <RouteProgressBar />
              <Router />
              <Suspense fallback={null}>
                <ReturnVisitorBanner />
                <WhatsAppFloatingButton />
                <CookieBanner />
              </Suspense>
            </TooltipProvider>
          </BookingModalProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
