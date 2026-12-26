import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Cookie, Waves } from "lucide-react";
import { trackCookieConsent } from "@/utils/analytics";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { ROUTE_SLUGS } from "@shared/i18n-routes";

// On the booking wizard the bottom edge belongs to the "Next" CTA: a bottom
// banner sits on top of it and swallows the tap of anyone who ignores the
// notice. There the banner docks to the TOP edge (over the progress bar,
// which is informational) so the flow is never blocked.
const BOOKING_SLUGS = new Set<string>(Object.values(ROUTE_SLUGS.booking));

function updateGTMConsent(granted: boolean) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    const consent = {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
      functional_storage: "granted",
      security_storage: "granted",
    };
    window.gtag("consent", "update", consent as unknown);
  }
}

// Server mirror of the choice (server/lib/consent.ts gates Meta CAPI / GA4 MP).
function setConsentCookie(value: "accepted" | "essential") {
  document.cookie = `cookieConsent=${value}; max-age=31536000; path=/; SameSite=Lax`;
}

// Withdrawing consent must actually stop tracking: drop the analytics/ads
// cookies that GTM or the Meta Pixel set while consent was granted.
function clearTrackingCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach(c => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(name)) return;
    domains.forEach(d => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

export default function CookieBanner() {
  const [location] = useLocation();
  const { localizedPath } = useLanguage();
  const t = useTranslations();
  const dockTop = location
    .split("/")
    .filter(Boolean)
    .some(segment => BOOKING_SLUGS.has(segment));
  const cb = t.cookieBanner;
  const [visible, setVisible] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const show = () => {
      setVisible(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimateIn(true)));
    };
    const stored = localStorage.getItem("cookieConsent");
    if (!stored) show();
    // Visitors who chose before the server cookie existed: backfill it.
    else if (
      (stored === "accepted" || stored === "essential") &&
      !document.cookie.includes("cookieConsent=")
    ) {
      setConsentCookie(stored);
    }
    // Footer "Cookie settings" re-opens the banner to change/withdraw consent.
    window.addEventListener("cbrb:cookie-settings", show);
    return () => window.removeEventListener("cbrb:cookie-settings", show);
  }, []);

  const dismiss = (action: () => void) => {
    setAnimateIn(false);
    setTimeout(() => {
      action();
      setVisible(false);
    }, 200);
  };

  const handleAcceptAll = () =>
    dismiss(() => {
      localStorage.setItem("cookieConsent", "accepted");
      setConsentCookie("accepted");
      updateGTMConsent(true);
      (window as unknown as { cbrbLoadTracking?: () => void }).cbrbLoadTracking?.();
      trackCookieConsent("accepted");

      const metaPixelId = document
        .querySelector('meta[name="fb-pixel-id"]')
        ?.getAttribute("content");
      if (metaPixelId) {
        import("@/utils/meta-pixel").then(({ initMetaPixel }) => initMetaPixel(metaPixelId));
      }
    });

  const handleEssentialOnly = () =>
    dismiss(() => {
      const wasAccepted = localStorage.getItem("cookieConsent") === "accepted";
      localStorage.setItem("cookieConsent", "essential");
      setConsentCookie("essential");
      updateGTMConsent(false);
      if (wasAccepted) {
        // GTM / Pixel are already running in this tab: wipe their cookies and
        // reload so nothing keeps firing after the withdrawal.
        clearTrackingCookies();
        window.location.reload();
        return;
      }
      trackCookieConsent("essential");
    });

  // How far the banner reaches up from the bottom edge, as --cookie-h on <html> while it shows: the framed hero
  // (PageHero) shrinks by it, so its only button is never born under the notice.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!visible || dockTop || !el) return;
    const root = document.documentElement;
    const measure = () =>
      root.style.setProperty(
        "--cookie-h",
        `${el.offsetHeight + parseFloat(getComputedStyle(el).bottom)}px`
      );
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--cookie-h");
    };
  }, [visible, dockTop]);

  if (!visible) return null;

  return (
    <div
      ref={box}
      role="region"
      aria-label={cb?.ariaLabel ?? "Aviso de cookies"}
      className={`fixed left-3 right-3 z-[300] rounded-2xl border border-border bg-background shadow-xl transition-[transform,opacity] duration-200 ease-out md:left-4 md:right-4 md:mx-auto md:max-w-5xl ${
        dockTop ? "top-3 md:top-4" : "bottom-3 md:bottom-4"
      } ${animateIn ? "translate-y-0 opacity-100" : dockTop ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"}`}
    >
      <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-5 md:px-5 md:py-3">
        <div className="flex flex-1 flex-col items-center gap-2 text-center md:flex-row md:gap-3 md:text-left">
          <span className="flex flex-shrink-0 items-center gap-1" aria-hidden="true">
            <Cookie className="h-5 w-5 text-primary dark:text-chart-1" />
            <Waves className="h-4 w-4 text-primary/70 dark:text-chart-1/70" />
          </span>
          <p className="text-sm text-foreground">
            {cb?.wink && <span className="font-medium">{cb.wink} </span>}
            {cb?.message ??
              "Las propias van de serie. Las de terceros, para analítica y publicidad, solo suben a bordo si tú las aceptas."}{" "}
            <a
              href={localizedPath("cookiesPolicy")}
              className="whitespace-nowrap text-primary dark:text-chart-1 underline hover:text-primary dark:hover:text-chart-1/80 transition-colors"
            >
              {cb?.cookiesPolicy ?? "Política de Cookies"}
            </a>
          </p>
        </div>
        <div className="flex flex-row items-center gap-2">
          {/* Accept is the main action (wider, 25% taller). Reject stays a full button on the same row and layer, at the 44px touch-target minimum: the label does not fit in half the width. */}
          <InteractiveHoverButton
            tone="light"
            onClick={handleEssentialOnly}
            className="h-11 flex-[2] border-cta/40 px-[18px] text-xs leading-none md:flex-none md:px-5"
          >
            {cb?.essentialOnly ?? "Solo esenciales"}
          </InteractiveHoverButton>
          <InteractiveHoverButton
            onClick={handleAcceptAll}
            className="h-[55px] flex-[3] px-[18px] text-xs leading-none md:flex-none md:px-5"
          >
            {cb?.acceptAll ?? "Aceptar todas"}
          </InteractiveHoverButton>
        </div>
      </div>
    </div>
  );
}
