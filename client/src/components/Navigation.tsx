import { Roll } from "@/components/ui/click-effects";
import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useId,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { ArrowRight, UserCircle, Sun, Moon, ShoppingBag, ChevronDown } from "lucide-react";
import LogoCostaBravaSVG from "@/components/icons/LogoCostavaBravaSVG";
import { useLocation, Link } from "wouter";
import LanguageSelector from "./LanguageSelector";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { getSlugForPage } from "@shared/i18n-routes";
import { ACTIVITATUM_GUIDE_PATH, activitatumUrl } from "@shared/activitatumLinks";
import { openActiviframe } from "@/lib/activiframe";
import { useSiteAccount } from "@/hooks/useSiteAccount";

const AuthDialog = lazy(() => import("@/components/account/AuthDialog"));
import { useBookingModal } from "@/hooks/bookingModalContext";
import { trackBookingFormOpen } from "@/utils/analytics";
import { useTheme } from "@/hooks/use-theme";
import { lockScroll, unlockScroll } from "@/utils/scroll-lock";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

// The same bar as the school's web (its `NavBlanca.tsx`): a translucent pill up to 1392px wide (the framed hero's
// width) and, below lg, a full-screen navy menu. Links, logo, booking CTA, cart, session and theme are this site's own.
// Hysteresis: "scrolled" turns on past ON and off below OFF so the shadow never flickers at the threshold.
const SCROLL_ON = 32;
const SCROLL_OFF = 12;
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta";
const FOCUS_ON_NAVY =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const SOFT_EASE = "ease-out-quint";
const ICON_BUTTON =
  "flex size-[44px] cursor-pointer items-center justify-center rounded-full transition-colors duration-200 motion-reduce:transition-none";
// Same margins on the bar and on the menu's own header, which lands exactly on top of it.
const MARGINS =
  "pl-[max(16px,env(safe-area-inset-left))] pr-[max(16px,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] sm:pt-5 lg:pt-6";

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    cb => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

// React 18 has no typed `inert` prop: pass it as a plain attribute.
const inertAttr = (on: boolean): Record<string, string> => (on ? { inert: "" } : {});

interface Highlight {
  x: number;
  width: number;
  visible: boolean;
  slide: boolean;
}

interface NavItem {
  label: string;
  href: string;
  /** Activitatum path: opens in the Activiframe overlay; href stays a real link as fallback. */
  embedPath?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

interface NavigationProps {
  /** Shop cart: when onCartClick is set, a cart icon with badge renders in the header (used by /tienda only). */
  cartCount?: number;
  onCartClick?: () => void;
}

export default function Navigation({ cartCount = 0, onCartClick }: NavigationProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [, setLocation] = useLocation();
  const t = useTranslations();
  const { language, localizedPath } = useLanguage();
  const { account } = useSiteAccount();
  const [authOpen, setAuthOpen] = useState(false);
  const { openBookingModal } = useBookingModal();
  const { theme, toggleTheme } = useTheme();

  const openMenu = () => {
    setIsOpen(true);
    lockScroll("mobile-nav");
  };

  const closeMenu = () => {
    setIsOpen(false);
    unlockScroll("mobile-nav");
  };

  // Guarantee scroll unlock on unmount
  useEffect(() => {
    return () => unlockScroll("mobile-nav");
  }, []);

  // Full-screen menu: the page behind is out of reach, focus starts on the close button and closing gives it back.
  useEffect(() => {
    if (!isOpen) return;
    const behind = [...(headerRef.current?.parentElement?.children ?? [])].filter(
      el => el !== headerRef.current
    );
    behind.forEach(el => el.setAttribute("inert", ""));
    closeButtonRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      // The language dropdown handles its own Escape first (Radix prevents the default).
      if (e.key === "Escape" && !e.defaultPrevented) closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      behind.forEach(el => el.removeAttribute("inert"));
      // After the commit: the bar is no longer inert. A dialog opened from the menu takes the focus right after.
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const handleMyAccountClick = () => {
    closeMenu();
    if (account) setLocation(localizedPath("myAccount"));
    else setAuthOpen(true);
  };

  const scrollToSection = (sectionId: string, maxAttempts = 10) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Use scrollIntoView which respects CSS scroll-margin-top
      // Wait for next frame to ensure mobile menu has fully closed
      requestAnimationFrame(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      return;
    }

    // If element not found and we have attempts left, try again
    if (maxAttempts > 0) {
      requestAnimationFrame(() => scrollToSection(sectionId, maxAttempts - 1));
    }
  };

  const handleLogoClick = () => {
    closeMenu();
    setLocation(localizedPath("home"));
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const handleNavigation = (href: string, label: string) => {
    closeMenu();

    const homePath = localizedPath("home");
    const blogPath = localizedPath("blog");
    const faqPath = localizedPath("faq");

    if (href === homePath) {
      // Navigate to homepage
      const currentPath = window.location.pathname;
      if (currentPath === `/${language}/` || currentPath === `/${language}`) {
        // Already on homepage, scroll to top
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        // Navigate to homepage
        setLocation(homePath);
      }
    } else if (href === "#booking") {
      // Open booking modal
      trackBookingFormOpen();
      openBookingModal();
    } else if (href === blogPath) {
      // Navigate to Blog page or scroll to top if already on Blog page
      const currentPath = window.location.pathname;
      if (currentPath.startsWith(`/${language}/blog`)) {
        // Already on Blog, scroll to top
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        // Navigate to Blog page
        setLocation(blogPath);
        window.scrollTo({ top: 0 });
      }
    } else if (href === faqPath) {
      // Navigate to FAQ page or scroll to top if already on FAQ page
      const currentPath = window.location.pathname;
      if (currentPath === faqPath) {
        // Already on FAQ page, scroll to top
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        // Navigate to FAQ page
        setLocation(faqPath);
      }
    } else if (href.startsWith("#")) {
      // For anchor links, first navigate to homepage if not already there
      const sectionId = href.substring(1);
      const currentPath = window.location.pathname;

      if (currentPath !== `/${language}/` && currentPath !== `/${language}`) {
        // Navigate to homepage first, then scroll to section
        setLocation(homePath);
        // Use robust scroll after navigation
        setTimeout(() => scrollToSection(sectionId), 50);
      } else {
        // Already on homepage, just scroll to section
        scrollToSection(sectionId);
      }
    } else {
      // Regular navigation
      setLocation(href);
    }
  };

  const nav = {
    home: { label: t.nav.home, href: localizedPath("home") },
    fleet: { label: t.nav.fleet, href: "#fleet" },
    // Pivote 2026 (RD 1188/2025): las dos categorías que se venden desde octubre salen del footer al menú.
    licensed: {
      label: t.nav.licensedBoats ?? "Lanchas con licencia",
      href: localizedPath("categoryLicensed"),
    },
    captained: { label: t.nav.captained ?? "Con patrón", href: localizedPath("categoryCaptained") },
    // Pivote 2026 (RD 1188/2025): el pilar del titulín entra en el menú principal.
    titulin: {
      label: t.nav.school,
      href: localizedPath("navigationLicense"),
    },
    jetski: { label: t.nav.jetski, href: localizedPath("jetskiHub") },
    scooters: { label: t.nav.scooters, href: localizedPath("scooters") },
    boatClub: { label: t.boatClubPage?.navLabel ?? "Boat Club", href: localizedPath("boatClub") },
    tienda: { label: t.nav.tienda, href: localizedPath("tienda") },
    // Activitatum (sister OTA): our guide page, curated without our own boats/jet skis.
    activities: {
      label: t.nav.activities,
      href: activitatumUrl(ACTIVITATUM_GUIDE_PATH, language, "nav"),
      embedPath: ACTIVITATUM_GUIDE_PATH,
    },
    garantias: { label: t.garantiasPage.navLabel, href: localizedPath("garantias") },
    blog: { label: "Blog", href: localizedPath("blog") },
  };

  // 11 flat links overflowed the desktop bar below ~1450px (measured 2026-09-24) and made
  // the mobile menu a long scroll, so both use two disclosure groups. "Inicio" is the logo.
  const desktopItems: (NavItem | NavGroup)[] = [
    {
      id: "boats",
      label: t.nav.boats,
      items: [{ ...nav.fleet, label: t.nav.allFleet }, nav.licensed, nav.captained],
    },
    nav.boatClub,
    nav.titulin,
    nav.jetski,
    { id: "more", label: t.nav.more, items: [nav.scooters, nav.tienda, nav.garantias, nav.blog] },
  ];

  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Close the open desktop group on outside click / Escape.
  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(`[data-nav-group="${openGroup}"]`)) setOpenGroup(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document
        .querySelector<HTMLButtonElement>(`[data-nav-group="${openGroup}"] > button`)
        ?.focus();
      setOpenGroup(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup]);

  const renderNavLink = (item: NavItem, className: string, testId: string, onDone?: () => void) => {
    const active = isNavItemActive(item.href);
    if (item.embedPath) {
      return (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener"
          onClick={e => {
            e.preventDefault();
            onDone?.();
            void openActiviframe(item.embedPath!, language, item.href);
          }}
          className={className}
          data-testid={testId}
        >
          {item.label}
        </a>
      );
    }
    // Page routes: render as <a> so Googlebot can crawl them
    if (!item.href.startsWith("#")) {
      return (
        <a
          key={item.href}
          href={item.href}
          onClick={e => {
            e.preventDefault();
            onDone?.();
            handleNavigation(item.href, item.label);
          }}
          className={className}
          data-testid={testId}
          {...(active ? { "aria-current": "page" as const } : {})}
        >
          {item.label}
        </a>
      );
    }
    // Anchor links: keep as button
    return (
      <button
        key={item.href}
        onClick={() => {
          onDone?.();
          handleNavigation(item.href, item.label);
        }}
        className={`cursor-pointer bg-transparent border-none ${className}`}
        data-testid={testId}
      >
        {item.label}
      </button>
    );
  };

  const isNavItemActive = (href: string): boolean => {
    const path = window.location.pathname;
    if (href === localizedPath("home")) return path === `/${language}/` || path === `/${language}`;
    if (href === localizedPath("blog")) return path.startsWith(`/${language}/blog`);
    if (href === localizedPath("routes")) {
      const routesSlug = getSlugForPage("routes", language);
      const destSlug = getSlugForPage("destinations", language);
      return path.includes(routesSlug) || path.includes(destSlug);
    }
    if (href.startsWith("#")) return false;
    return path === href || path.startsWith(`${href}/`);
  };

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isPhone = useMediaQuery("(max-width: 639px)");
  const [highlight, setHighlight] = useState<Highlight>({
    x: 0,
    width: 0,
    visible: false,
    slide: false,
  });

  useEffect(() => {
    const update = () =>
      setScrolled(prev => (prev ? window.scrollY > SCROLL_OFF : window.scrollY > SCROLL_ON));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Resizing past lg with the mobile panel open would leave the body scroll-locked.
  useEffect(() => {
    if (isDesktop && isOpen) closeMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDesktop]);

  const showHighlight = (e: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    const { offsetLeft, offsetWidth } = e.currentTarget;
    setHighlight(prev => ({
      x: offsetLeft,
      width: offsetWidth,
      visible: true,
      slide: prev.visible,
    }));
  };
  const hideHighlight = () => setHighlight(prev => ({ ...prev, visible: false }));

  const topLinkClass = (active: boolean) =>
    `relative flex h-9 items-center gap-1 rounded-full px-3.5 text-sm leading-none whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none hover:text-foreground ${FOCUS_RING} ${active ? "text-foreground" : "text-foreground/70"}`;
  const panelLinkClass = (active: boolean) =>
    `flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm whitespace-nowrap transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-visible:bg-foreground/[0.07] ${FOCUS_RING} ${active ? "text-foreground" : "text-foreground/75"}`;
  const mobileRowClass = `flex min-h-[56px] w-full items-center rounded-xl text-left font-heading text-[length:clamp(28px,9.4vw,40px)] font-medium leading-none tracking-[-0.025em] text-white ${FOCUS_ON_NAVY}`;
  const mobileSubClass = `flex min-h-[44px] items-center rounded-xl text-left text-[length:clamp(15px,4.4vw,18px)] leading-tight text-white/85 transition-colors hover:text-white ${FOCUS_ON_NAVY}`;
  // Phones: the four things we sell go big (boats, with its two categories under it) and "More" stays small at the foot.
  const [boatsGroup, moreGroup] = desktopItems.filter((i): i is NavGroup => "items" in i);
  const directItems = desktopItems.filter((i): i is NavItem => !("items" in i));
  const step = (i: number) => ({
    style: { transitionDelay: isOpen ? `${120 + i * 50}ms` : "0ms" } as CSSProperties,
    className: `transition-[opacity,transform] duration-500 ${SOFT_EASE} motion-reduce:transition-none ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
  });

  // Rendered twice: on the bar and on the menu, which covers it.
  const brand = (className: string, testId: string) => (
    <a
      href={localizedPath("home")}
      onClick={e => {
        e.preventDefault();
        handleLogoClick();
      }}
      className={`inline-flex min-h-11 shrink-0 items-center rounded-full motion-reduce:transition-none ${className}`}
      data-testid={testId}
      aria-label={t.a11y.goToHomePage}
    >
      <LogoCostaBravaSVG className="h-9 w-auto lg:h-10" />
    </a>
  );
  const icon = (d: string) => (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d={d} />
    </svg>
  );

  const cartButton = onCartClick && (
    <button
      type="button"
      onClick={onCartClick}
      data-testid={isDesktop ? "desktop-button-cart" : "mobile-button-cart"}
      aria-label={t.shopPage.cart.title}
      className={`relative flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground/80 transition-colors duration-200 hover:bg-foreground/[0.07] hover:text-foreground ${FOCUS_RING}`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      {cartCount > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-cta px-1 text-[length:calc(10px_-_var(--fs-cut))] font-bold text-primary-foreground dark:text-background">
          <Roll value={cartCount} />
        </span>
      )}
    </button>
  );

  return (
    <header
      ref={headerRef}
      // Open, it goes above the floating buttons; on close it waits for the navy circle to finish.
      style={{ transition: `z-index 0s linear ${isOpen ? 0 : 500}ms` }}
      className={`pointer-events-none fixed inset-x-0 top-0 flex justify-center ${isOpen ? "z-[60]" : "z-50"} ${MARGINS}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:outline-none"
      >
        {t.nav.skipToContent}
      </a>
      <div
        data-scrolled={scrolled}
        {...inertAttr(isOpen)}
        className="pointer-events-auto w-full max-w-[1392px] animate-appear rounded-full bg-background/80 text-foreground shadow-[0_10px_30px_-12px_rgb(0_0_0/0.28)] ring-1 ring-border backdrop-blur-xl transition-shadow duration-300 [--appear-y:-14px] motion-reduce:animate-none motion-reduce:transition-none data-[scrolled=true]:shadow-[0_18px_44px_-14px_rgb(0_0_0/0.4)]"
      >
        <nav aria-label="Primary" className="flex h-[52px] items-center pl-4 pr-1 lg:pl-5">
          {brand(`text-foreground ${FOCUS_RING}`, "brand-logo")}

          {/* Desktop links. Closed groups stay in the DOM (hidden via CSS) so crawlers see them. */}
          <div className="hidden lg:mx-auto lg:block">
            <div className="flex w-max items-center px-1">
              <ul
                onPointerLeave={hideHighlight}
                onBlur={e => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideHighlight();
                }}
                className="relative flex h-9 items-center"
              >
                <li
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-foreground/[0.07] transition-[transform,width,opacity] duration-200 ease-out motion-reduce:transition-none ${highlight.visible ? "opacity-100" : "opacity-0"}`}
                  style={
                    {
                      width: highlight.width,
                      transform: `translateX(${highlight.x}px)`,
                      transitionProperty: highlight.slide ? undefined : "opacity",
                    } as CSSProperties
                  }
                />
                {desktopItems.map(entry => {
                  if (!("items" in entry)) {
                    return (
                      <li key={entry.href} onPointerEnter={showHighlight} onFocus={showHighlight}>
                        {renderNavLink(
                          entry,
                          topLinkClass(isNavItemActive(entry.href)),
                          `nav-link-${entry.label.toLowerCase()}`
                        )}
                      </li>
                    );
                  }
                  const open = openGroup === entry.id;
                  const groupActive = entry.items.some(i => isNavItemActive(i.href));
                  return (
                    // Links stay in the DOM while closed (hidden via CSS, not unmounted) so crawlers see them.
                    <li
                      key={entry.id}
                      data-nav-group={entry.id}
                      className="group relative"
                      onPointerEnter={showHighlight}
                      onFocus={showHighlight}
                      onMouseLeave={() => open && setOpenGroup(null)}
                      onBlur={e => {
                        // Tabbing out of the group closes it (keyboard parity with the mouse).
                        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null))
                          setOpenGroup(null);
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`nav-group-${entry.id}`}
                        onClick={() => setOpenGroup(open ? null : entry.id)}
                        className={`cursor-pointer border-none bg-transparent ${topLinkClass(groupActive)}`}
                        data-testid={`nav-group-${entry.id}`}
                      >
                        {entry.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover:rotate-180 ${open ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      {/* pt-3 bridges the gap so the pointer can travel from trigger to panel without closing it.
                          First group opens rightwards, last leftwards, so neither is cut by the X clip. */}
                      <div
                        id={`nav-group-${entry.id}`}
                        className={`absolute top-full pt-3 transition-[opacity,visibility] duration-150 motion-reduce:transition-none ${entry.id === "more" ? "right-0" : "left-0"} ${open ? "visible opacity-100" : "invisible opacity-0 [@media(hover:hover)]:group-hover:visible [@media(hover:hover)]:group-hover:opacity-100"}`}
                      >
                        <div className="min-w-52 rounded-[calc(13.33px*var(--rs,1))] bg-background p-1.5 shadow-[0_18px_44px_-14px_rgb(0_0_0/0.4)] ring-1 ring-border">
                          {entry.items.map(item =>
                            renderNavLink(
                              item,
                              panelLinkClass(isNavItemActive(item.href)),
                              `nav-link-${item.label.toLowerCase()}`,
                              () => setOpenGroup(null)
                            )
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Always visible: cart (shop only), booking CTA, mobile menu button */}
          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <div className="hidden items-center gap-1 lg:flex">
              <LanguageSelector
                variant="minimal"
                className="text-foreground/70 hover:bg-foreground/[0.07] hover:text-foreground"
              />
              <button
                type="button"
                onClick={handleMyAccountClick}
                data-testid="button-my-account"
                aria-label={account ? t.a11y.accessMyAccount : t.account.signIn}
                title={account ? t.nav.myAccount : t.account.signIn}
                className={`${ICON_BUTTON} text-foreground/70 hover:bg-foreground/[0.07] hover:text-foreground ${FOCUS_RING}`}
              >
                <UserCircle className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {cartButton}
            <InteractiveHoverButton
              tone="dark"
              onClick={() => handleNavigation("#booking", t.nav.bookNow)}
              data-testid={isDesktop ? "desktop-button-book" : "mobile-button-book"}
              aria-label={t.a11y.bookBoatNow}
              className="h-[44px] rounded-full px-[14px] text-[14px] leading-none max-[359px]:px-[9px] max-[359px]:text-[12.5px] sm:px-[20px]"
            >
              {/* The short label the hero uses on phones: the long one touched the logo in six languages. */}
              {isPhone ? (t.hero.findYourBoatShort ?? t.nav.bookNow) : t.nav.bookNow}
            </InteractiveHoverButton>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              data-testid="button-mobile-menu"
              aria-label={t.a11y.openNavMenu}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={`${ICON_BUTTON} bg-foreground/[0.07] hover:bg-foreground/[0.12] lg:hidden ${FOCUS_RING}`}
            >
              {icon("M4 7.5h12M4 12.5h12")}
            </button>
          </div>
        </nav>
      </div>

      {/* Phone/tablet menu. Outside the pill (its backdrop-filter would trap a fixed child) and above it, with its own
          logo and close button: the circle covers the bar on opening and folds back into the button on closing. */}
      <nav
        id={panelId}
        aria-label={t.a11y.mobileNavMenu}
        aria-hidden={!isOpen}
        {...inertAttr(!isOpen)}
        className={`fixed inset-0 z-10 flex flex-col bg-cta text-white transition-[clip-path] duration-500 dark:bg-background ${SOFT_EASE} motion-reduce:transition-none lg:hidden ${
          isOpen
            ? "pointer-events-auto [clip-path:circle(150%_at_calc(100%_-_42px)_42px)]"
            : "[clip-path:circle(0px_at_calc(100%_-_42px)_42px)]"
        }`}
      >
        <div className={`shrink-0 ${MARGINS}`}>
          <div className="flex h-[52px] items-center justify-between pl-4 pr-1">
            {brand(`text-white ${FOCUS_ON_NAVY}`, "mobile-brand-logo")}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              data-testid="button-mobile-menu-close"
              aria-label={t.a11y.closeNavMenu}
              className={`${ICON_BUTTON} bg-white text-[#1a1a3e] ${FOCUS_ON_NAVY}`}
            >
              {icon("M5.75 5.75l8.5 8.5M14.25 5.75l-8.5 8.5")}
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="flex min-h-full flex-col pb-[calc(max(20px,env(safe-area-inset-bottom))+var(--cookie-h,0px))] pl-[max(32px,env(safe-area-inset-left))] pr-[max(32px,env(safe-area-inset-right))] pt-5">
            <div {...step(0)}>
              {renderNavLink(
                { ...boatsGroup.items[0], label: boatsGroup.label },
                mobileRowClass,
                "mobile-nav-fleet"
              )}
              <div className="flex flex-wrap gap-x-6 pb-1">
                {boatsGroup.items
                  .slice(1)
                  .map(item =>
                    renderNavLink(item, mobileSubClass, `mobile-nav-${item.label.toLowerCase()}`)
                  )}
              </div>
            </div>
            {directItems.map((item, i) => (
              <div key={item.href} {...step(i + 1)}>
                {renderNavLink(item, mobileRowClass, `mobile-nav-${item.label.toLowerCase()}`)}
              </div>
            ))}
            <div className="mt-auto pt-6">
              <div {...step(directItems.length + 1)}>
                <p className="text-[15px] text-white/65">{moreGroup.label}</p>
                <div className="grid grid-cols-2 gap-x-6 sm:max-w-[420px]">
                  {moreGroup.items.map(item =>
                    renderNavLink(item, mobileSubClass, `mobile-nav-${item.label.toLowerCase()}`)
                  )}
                </div>
              </div>
              <div {...step(directItems.length + 2)}>
                <button
                  type="button"
                  onClick={() => handleNavigation("#booking", t.nav.bookNow)}
                  data-testid="mobile-menu-button-book"
                  className={`mt-4 flex h-[56px] w-full cursor-pointer items-center justify-between rounded-full bg-white pl-6 pr-5 text-[17px] font-medium text-[#1a1a3e] shadow-hundida transition-transform motion-reduce:transition-none sm:max-w-[420px] ${FOCUS_ON_NAVY}`}
                >
                  {t.nav.bookNow}
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleMyAccountClick}
                    data-testid="mobile-button-my-account"
                    aria-label={account ? t.a11y.accessMyAccount : t.account.signIn}
                    className={`inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full text-[16px] font-medium ${FOCUS_ON_NAVY}`}
                  >
                    <UserCircle className="h-4 w-4" aria-hidden="true" />
                    {account ? t.nav.myAccount : t.account.signIn}
                  </button>
                  <div className="-mr-3 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={
                        theme === "dark" ? t.a11y.switchToLightMode : t.a11y.switchToDarkMode
                      }
                      className={`${ICON_BUTTON} text-white/85 hover:text-white ${FOCUS_ON_NAVY}`}
                    >
                      {theme === "dark" ? (
                        <Sun className="h-5 w-5" />
                      ) : (
                        <Moon className="h-5 w-5" />
                      )}
                    </button>
                    <LanguageSelector
                      variant="minimal"
                      className="text-white/85 hover:bg-white/10 hover:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {authOpen && (
        <Suspense fallback={null}>
          <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
        </Suspense>
      )}
    </header>
  );
}
