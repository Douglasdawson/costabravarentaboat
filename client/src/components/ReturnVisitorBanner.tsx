import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowRight, X } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import {
  isReturnVisitor,
  getLastViewedBoat,
  isBannerDismissed,
  markBannerDismissed,
} from "@/hooks/useJourneyState";
import { trackEvent } from "@/utils/analytics";
import { getBoatImage } from "@/utils/boatImages";

export function ReturnVisitorBanner() {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();
  const { localizedPath } = useLanguage();
  const t = useTranslations();

  useEffect(() => {
    // Only show on homepage: path is /<lang> or /<lang>/
    const segments = location.replace(/\/$/, "").split("/").filter(Boolean);
    const isHomePage = segments.length <= 1;
    if (!isHomePage) return;

    if (isBannerDismissed()) return;
    if (!isReturnVisitor()) return;

    const boat = getLastViewedBoat();
    if (!boat) return;

    // Small delay so it doesn't flash immediately
    const timer = setTimeout(() => {
      setVisible(true);
      trackEvent("return_visitor_banner_shown", {
        boat_id: boat.id,
        boat_name: boat.name,
      });
    }, 1200);

    return () => clearTimeout(timer);
  }, [location]);

  if (!visible) return null;

  const boat = getLastViewedBoat();
  if (!boat) return null;

  const rt = t.returnVisitor;
  const boatText = rt?.stillThinking
    ? rt.stillThinking.replace("{boat}", boat.name)
    : `Still thinking about ${boat.name}?`;

  const handleClick = () => {
    trackEvent("return_visitor_banner_clicked", {
      boat_id: boat.id,
      boat_name: boat.name,
    });
    markBannerDismissed();
    setVisible(false);
  };

  const handleClose = () => {
    markBannerDismissed();
    setVisible(false);
  };

  const boatDetailPath = localizedPath("boatDetail", boat.id);
  const label = rt?.checkAvailability ?? "Check availability";
  const photo = getBoatImage(boat.id);
  const hasPhoto = !photo.includes("placeholder-boat");

  const info = (
    <>
      {hasPhoto && (
        <img
          src={photo}
          alt=""
          width={56}
          height={56}
          decoding="async"
          className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14"
        />
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-primary-foreground/75 dark:text-foreground/75">
          {rt?.welcomeBack ?? "Welcome back"}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-sm font-medium leading-snug text-pretty">
          <span className="sm:hidden">{boat.name}</span>
          <span className="hidden sm:inline">{boatText}</span>
        </span>
      </span>
    </>
  );

  // Docked to the bottom edge, thumb reach on phones. data-return-banner lifts
  // the WhatsApp FAB above it (see WhatsAppFloatingButton).
  return (
    <div
      data-return-banner
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-40 rounded-2xl bg-primary text-primary-foreground shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none dark:bg-[hsl(215_45%_16%)] dark:text-foreground md:mx-auto md:max-w-xl xl:max-w-2xl"
      role="region"
      aria-label={rt?.welcomeBack ?? "Welcome back"}
    >
      <div className="flex items-center gap-1 p-2 sm:gap-3 sm:pr-1.5">
        {/* Phones: the whole row is the link, a 48px photo + name + arrow is the target. */}
        <a
          href={boatDetailPath}
          onClick={handleClick}
          aria-label={`${boat.name}: ${label}`}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-foreground sm:hidden"
        >
          {info}
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </a>
        {/* sm+: text on the left, labelled button on the right. */}
        <div className="hidden min-w-0 flex-1 items-center gap-3 pl-1 sm:flex">{info}</div>
        <PillButton
          tone="light"
          href={boatDetailPath}
          onClick={handleClick}
          className="hidden shrink-0 sm:inline-flex"
        >
          {label}
        </PillButton>
        <button
          onClick={handleClose}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-foreground dark:text-foreground/75 dark:hover:text-foreground"
          aria-label={t.common?.close ?? "Close"}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default ReturnVisitorBanner;
