import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { trackCookieConsent } from "@/utils/analytics";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { ROUTE_SLUGS } from "@shared/i18n-routes";

// On the booking wizard the bottom edge belongs to the "Next" CTA: a bottom
// banner sits on top of it and swallows the tap of anyone who ignores the
// notice. There the banner docks to the TOP edge (over the progress bar,
// which is informational) and pushes the page down by --cookie-top, so neither
// end is covered. While a dialog is open index.css hides the banner instead:
// Radix makes everything outside inert, so it would cover "Next" and not be dismissable.
const BOOKING_SLUGS = new Set<string>(Object.values(ROUTE_SLUGS.booking));

const CHOICE =
  "min-h-[44px] cursor-pointer rounded-full bg-white px-3 py-2 text-[14px] font-medium leading-tight text-[#1a1a3e] shadow-hundida transition-transform duration-200 motion-reduce:transition-none sm:px-5 lg:whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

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
  const [leaving, setLeaving] = useState(false);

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
    setLeaving(true);
    setTimeout(() => {
      action();
      setVisible(false);
      setLeaving(false);
      setAnimateIn(false);
    }, 340);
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

  // How far the banner reaches from its edge, as a variable on <html> while it shows. --cookie-h (bottom): the framed
  // hero (PageHero) shrinks by it, so its only button is never born under the notice. --cookie-top: /booking moves down.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!visible || !el) return;
    const root = document.documentElement;
    const name = dockTop ? "--cookie-top" : "--cookie-h";
    const measure = () =>
      root.style.setProperty(
        name,
        `${el.offsetHeight + parseFloat(getComputedStyle(el)[dockTop ? "top" : "bottom"])}px`
      );
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty(name);
    };
  }, [visible, dockTop]);

  if (!visible) return null;

  return (
    <div
      ref={box}
      role="region"
      aria-label={cb?.ariaLabel ?? "Aviso de cookies"}
      // Same card as the school's web: navy, stacked and centred up to lg, one row from lg up and on a phone held sideways.
      className={`cookie-banner fixed inset-x-3 z-[300] mx-auto max-w-[30rem] rounded-[calc(13.33px*var(--rs,1))] bg-cta p-4 text-center text-white shadow-[0_18px_44px_-14px_rgb(0_0_0/0.5)] ring-1 ring-white/15 transition-[transform,opacity] duration-500 ease-out-expo motion-reduce:transition-none dark:bg-card sm:p-5 bajo:flex bajo:max-w-[46rem] bajo:items-center bajo:gap-4 bajo:p-3 bajo:pl-5 bajo:text-left lg:flex lg:w-fit lg:max-w-[min(66rem,calc(100vw_-_2rem))] lg:items-center lg:gap-8 lg:py-4 lg:pl-7 lg:pr-4 lg:text-left ${
        dockTop
          ? "top-[max(0.75rem,env(safe-area-inset-top))]"
          : "bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] bajo:!bottom-2"
      } ${leaving ? (dockTop ? "!duration-300 !ease-in -translate-y-[140%]" : "!duration-300 !ease-in translate-y-[140%]") : animateIn ? "translate-y-0 opacity-100" : dockTop ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"}`}
    >
      <div className="min-w-0">
        {cb?.wink && (
          <p className="font-heading text-[17px] font-semibold leading-tight tracking-[-0.01em] bajo:hidden [@media(max-height:620px)]:hidden">
            {cb.wink}
          </p>
        )}
        <p className="mt-1.5 text-sm leading-snug text-white/85 text-pretty bajo:mt-0 bajo:text-[13px]">
          {cb?.message ??
            "Las propias van de serie. Las de terceros, para analítica y publicidad, solo suben a bordo si tú las aceptas."}{" "}
          <a
            href={localizedPath("cookiesPolicy")}
            className="inline-block rounded-sm text-white underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {cb?.cookiesPolicy ?? "Política de Cookies"}
          </a>
        </p>
      </div>
      {/* Two identical buttons on purpose: rejecting must weigh and cost the same as accepting (AEPD cookie guide). */}
      <div className="mt-4 grid grid-cols-2 gap-2 bajo:mt-0 bajo:shrink-0 lg:mt-0 lg:shrink-0">
        <button type="button" onClick={handleEssentialOnly} className={CHOICE}>
          {cb?.essentialOnly ?? "Solo esenciales"}
        </button>
        <button type="button" onClick={handleAcceptAll} className={CHOICE}>
          {cb?.acceptAll ?? "Aceptar todas"}
        </button>
      </div>
    </div>
  );
}
