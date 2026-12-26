import { useCallback, useEffect, useMemo, useRef, useState, useDeferredValue, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Info,
  Search,
  ChevronDown,
  Loader2,
  WifiOff,
  ExternalLink,
} from "lucide-react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import CountryFlag from "@/components/booking/CountryFlag";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { useIsMobile } from "@/hooks/use-mobile";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useStandaloneDisplay } from "@/hooks/useStandaloneDisplay";
import { openWhatsApp } from "@/utils/whatsapp";
import { LICENSE_COUNTRIES, getCountryDisplayName, findCountry } from "@/utils/license-countries";
import {
  isEeeCountry,
  getLicensesForCountry,
  findLicense,
  getDefaultCountryForLanguage,
  type LicenseVerificationStatus,
} from "@shared/nauticalLicenseRules";
import type { UseLicenseVerifierResult } from "@/hooks/useLicenseVerifier";

interface LicenseVerifierPanelProps {
  verifier: UseLicenseVerifierResult;
  /**
   * Callback fired when the user picks "Ver barcos sin licencia" on an
   * inland-only verdict. Wizard parents pass a handler that flips the
   * license toggle to "without". When absent, the CTA is hidden.
   */
  onSwitchToUnlicensed?: () => void;
}

// Entry animation that respects prefers-reduced-motion. Reused across the
// filling form, the country picker dropdown, and the summary card. Slight
// overshoot easing gives the summary a satisfying confirm-feel.
const FADE_IN_TOP = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-150";
const FADE_IN_TOP_BOUNCY = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)]";
const COLOR_TRANSITION = "transition-[background-color,border-color,color] duration-150";
const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function tinyHaptic() {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try { navigator.vibrate(8); } catch { /* iOS Safari without Web Vibration */ }
  }
}

export default function LicenseVerifierPanel({ verifier, onSwitchToUnlicensed }: LicenseVerifierPanelProps) {
  const { language } = useLanguage();
  const t = useTranslations();
  const tv = t.bookingWizard?.licenseVerifier;
  const isMobile = useIsMobile();
  const isStandalonePwa = useStandaloneDisplay();

  const { state, setCountry, setLicenseCode, setHasIcc, verify, resetStatus, dismiss, undismiss } = verifier;
  const isEee = state.country ? isEeeCountry(state.country) : false;
  const isIccCode = state.licenseCode === "icc";

  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const deferredSearch = useDeferredValue(countrySearch);
  const [isVerifying, setIsVerifying] = useState(false);

  // Tracks whether the current country selection was set automatically
  // (language default or geo upgrade) or by the user. Flipped to false
  // the first time the user picks something. Also flipped on hydration —
  // a country restored from sessionStorage is a previous decision and
  // we shouldn't second-guess it with geo.
  const isAutoCountryRef = useRef(true);

  useEffect(() => {
    if (isEee && state.hasIcc !== null) setHasIcc(null);
  }, [isEee, state.hasIcc, setHasIcc]);

  useEffect(() => {
    if (isIccCode && state.hasIcc !== null) setHasIcc(null);
  }, [isIccCode, state.hasIcc, setHasIcc]);

  // Pre-fill country on first mount: language default first (synchronous,
  // no flash), then upgrade to a geo-IP result if it differs AND the user
  // hasn't manually picked yet. A country already in state means it was
  // hydrated from sessionStorage — treat as manual to avoid overriding a
  // prior decision.
  useEffect(() => {
    if (state.country) {
      isAutoCountryRef.current = false;
      return;
    }
    const langDefault = getDefaultCountryForLanguage(language);
    if (langDefault) setCountry(langDefault);

    let cancelled = false;
    fetch("/api/geo", { credentials: "omit" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { country?: string | null } | null) => {
        if (cancelled || !data?.country) return;
        if (!isAutoCountryRef.current) return; // user touched it first
        const geo = data.country.toUpperCase();
        if (geo === (langDefault ?? "").toUpperCase()) return; // no upgrade
        // Only swap if the geo country is in the curated list — otherwise
        // we'd set state to an unselectable iso2.
        if (LICENSE_COUNTRIES.some((c) => c.iso2 === geo)) {
          setCountry(geo);
        }
      })
      .catch(() => {
        /* offline / blocked — language default stays */
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredCountries = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    if (!q) return LICENSE_COUNTRIES;
    return LICENSE_COUNTRIES.filter((c) => {
      const haystack = `${c.iso2} ${getCountryDisplayName(c.iso2, language)} ${getCountryDisplayName(c.iso2, "en")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [deferredSearch, language]);

  const catalogue = useMemo(
    () => getLicensesForCountry(state.country),
    [state.country],
  );

  const needsIccQuestion = !!state.country && !isEee && !!state.licenseCode && !isIccCode;

  const canVerify = useMemo(() => {
    if (!state.country || !state.licenseCode) return false;
    if (needsIccQuestion && state.hasIcc === null) return false;
    return true;
  }, [state, needsIccQuestion]);

  const selectedCountry = state.country ? findCountry(state.country) : undefined;
  const selectedCountryName = state.country ? getCountryDisplayName(state.country, language) : "";

  function handleVerify() {
    if (!canVerify || isVerifying) return;
    setIsVerifying(true);
    // 250ms artificial latency: makes the verify feel like the system worked
    // for the customer instead of an instant snap. Long enough to register,
    // short enough to never feel slow.
    window.setTimeout(() => {
      verify();
      setIsVerifying(false);
      tinyHaptic();
    }, 250);
  }

  function handleChange() {
    resetStatus();
    undismiss();
  }

  function handleCountrySelect(iso2: string) {
    isAutoCountryRef.current = false;
    setCountry(iso2);
    setCountryOpen(false);
    setCountrySearch("");
  }

  /* ────────────── Summary view (collapsed) ────────────── */
  if (state.status !== null) {
    return (
      <SummaryView
        country={state.country}
        countryName={selectedCountryName}
        flag={selectedCountry?.flag ?? ""}
        status={state.status}
        licenseCode={state.licenseCode}
        onChange={handleChange}
        onSwitchToUnlicensed={onSwitchToUnlicensed}
      />
    );
  }

  /* ────────────── Filling view ────────────── */
  return (
    <section
      aria-label={tv?.panelEyebrow ?? "Verifica tu licencia"}
      className={`p-4 sm:p-5 rounded-[20px] bg-muted space-y-5 ${FADE_IN_TOP}`}
    >
      {/* Title + helper */}
      <header className="space-y-1 text-center">
        <p className="font-heading text-lg font-semibold leading-tight text-foreground">
          {tv?.panelEyebrow ?? "Verifica tu licencia · 30 s"}
        </p>
        <p className="text-sm text-foreground/75 leading-snug">
          {tv?.panelHelper ?? "Comprueba si tu título sirve para alquilar en España."}
        </p>
      </header>

      {/* Country picker */}
      <FieldSection label={tv?.countryLabel ?? "País que emitió tu licencia"}>
        <button
          type="button"
          onClick={() => setCountryOpen(true)}
          aria-expanded={countryOpen}
          aria-haspopup={isMobile ? "dialog" : "listbox"}
          className={[
            "flex w-full items-center justify-between gap-3 border border-input bg-background px-5 h-12 text-[length:calc(15px_-_var(--fs-cut))] text-foreground hover:border-foreground/30 rounded-full active:scale-[0.99] transform-gpu",
            FOCUS_RING,
            COLOR_TRANSITION,
          ].join(" ")}
        >
          {selectedCountry ? (
            <span className="flex items-center gap-2.5 min-w-0">
              <CountryFlag iso2={selectedCountry.iso2} emoji={selectedCountry.flag} />
              <span className="truncate font-medium">{selectedCountryName}</span>
            </span>
          ) : (
            <span className="text-foreground/55 font-normal">
              {tv?.countryPlaceholder ?? "Selecciona un país"}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 shrink-0 text-foreground/55 ${countryOpen && !isMobile ? "rotate-180" : ""} ${COLOR_TRANSITION}`}
            aria-hidden
          />
        </button>

        {/* Mobile: bottom sheet. Desktop: inline expand. */}
        {isMobile ? (
          <CountrySheet
            open={countryOpen}
            onOpenChange={(v) => {
              setCountryOpen(v);
              if (!v) setCountrySearch("");
            }}
            countries={filteredCountries}
            search={countrySearch}
            onSearch={setCountrySearch}
            searchPlaceholder={tv?.countrySearchPlaceholder ?? "Buscar país..."}
            emptyText={tv?.countryNotFound ?? "No se encontraron países."}
            sheetTitle={tv?.countryLabel ?? "País que emitió tu licencia"}
            selected={state.country}
            language={language}
            onSelect={handleCountrySelect}
          />
        ) : (
          countryOpen && (
            <CountryListInline
              search={countrySearch}
              onSearch={setCountrySearch}
              searchPlaceholder={tv?.countrySearchPlaceholder ?? "Buscar país..."}
              emptyText={tv?.countryNotFound ?? "No se encontraron países."}
              countries={filteredCountries}
              selected={state.country}
              language={language}
              onSelect={handleCountrySelect}
              onCancel={() => {
                setCountryOpen(false);
                setCountrySearch("");
              }}
            />
          )
        )}
      </FieldSection>

      {/* License chips */}
      {state.country && (
        <FieldSection label={tv?.licenseTypeLabel ?? "Tipo de licencia"}>
          <div
            role="radiogroup"
            aria-label={tv?.licenseTypeLabel ?? "Tipo de licencia"}
            className={`flex flex-wrap gap-2 ${FADE_IN_TOP}`}
          >
            {catalogue.map((lic) => {
              const selected = state.licenseCode === lic.code;
              return (
                <button
                  key={lic.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setLicenseCode(lic.code)}
                  aria-label={lic.label}
                  className={[
                    "inline-flex items-center text-left px-4 min-h-11 rounded-full leading-snug active:scale-[0.98] transform-gpu",
                    selected
                      ? "bg-cta text-primary-foreground dark:text-background border border-cta"
                      : "bg-background text-foreground/85 border border-border hover:border-foreground/25",
                    FOCUS_RING,
                    COLOR_TRANSITION,
                    "transition-transform",
                  ].join(" ")}
                >
                  <p className="text-sm font-medium">{lic.label}</p>
                </button>
              );
            })}
          </div>
        </FieldSection>
      )}

      {/* ICC question — non-EEE + non-ICC chip */}
      {needsIccQuestion && (
        <fieldset className={`m-0 p-0 border-0 space-y-2 ${FADE_IN_TOP}`}>
          <legend className="text-sm font-medium text-foreground">
            {tv?.hasIccLabel ?? "¿Tienes un ICC (International Certificate of Competence)?"}
          </legend>
          <div
            role="radiogroup"
            aria-label={tv?.hasIccLabel ?? "¿Tienes un ICC?"}
            className="grid grid-cols-2 gap-1 p-1 rounded-full border border-input bg-background"
          >
            <SegmentButton
              selected={state.hasIcc === true}
              onClick={() => setHasIcc(true)}
              label={tv?.hasIccYes ?? "Sí"}
            />
            <SegmentButton
              selected={state.hasIcc === false}
              onClick={() => setHasIcc(false)}
              label={tv?.hasIccNo ?? "No"}
            />
          </div>
        </fieldset>
      )}

      {/* Actions. Not sticky: the wizard already owns the one sticky bar of the screen. */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
        <button
          type="button"
          onClick={() => dismiss()}
          className={`text-sm text-foreground/75 hover:text-foreground underline-offset-4 hover:underline self-center sm:self-start min-h-11 inline-flex items-center ${FOCUS_RING} ${COLOR_TRANSITION}`}
        >
          {tv?.skip ?? "Lo verifico más tarde"}
        </button>
        <Button
          type="button"
          onClick={handleVerify}
          disabled={!canVerify || isVerifying}
          className="rounded-full px-7 min-h-12 w-full sm:w-auto font-semibold transition-opacity duration-150"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" aria-hidden />
              {tv?.verify ?? "Verificar"}
            </>
          ) : (
            tv?.verify ?? "Verificar"
          )}
        </Button>
      </div>

      {/* Disclaimer */}
      <p className="text-xs leading-relaxed text-foreground/75">
        {tv?.disclaimer ?? "Información orientativa basada en el Real Decreto 875/2014. La autorización final depende de la Capitanía Marítima."}{" "}
        <a
          href="https://www.boe.es/eli/es/rd/2014/10/10/875"
          target="_blank"
          rel="noopener noreferrer"
          className={`underline underline-offset-2 hover:text-foreground inline-flex items-center gap-1 py-1.5 -my-1.5 ${FOCUS_RING} ${COLOR_TRANSITION}`}
        >
          {tv?.disclaimerLink ?? "Ver norma"}
          {isStandalonePwa && (
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden />
          )}
        </a>
      </p>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────
   Summary view
   ────────────────────────────────────────────────────────── */

function SummaryView({
  country,
  countryName,
  flag,
  status,
  licenseCode,
  onChange,
  onSwitchToUnlicensed,
}: {
  country: string;
  countryName: string;
  flag: string;
  status: LicenseVerificationStatus;
  licenseCode: string;
  onChange: () => void;
  onSwitchToUnlicensed?: () => void;
}) {
  const t = useTranslations();
  const tv = t.bookingWizard?.licenseVerifier;
  const { language } = useLanguage();
  const online = useOnlineStatus();

  const theme = {
    valid: {
      Icon: CheckCircle2,
      iconColor: "text-[hsl(142_76%_30%)]",
      bgColor: "bg-[hsl(142_55%_96%)]",
      borderColor: "border-[hsl(142_45%_82%)]",
      short: tv?.pill?.valid ?? "Válida",
      tone: "positive" as const,
    },
    probably_valid: {
      Icon: ShieldCheck,
      iconColor: "text-[hsl(38_92%_36%)]",
      bgColor: "bg-[hsl(38_92%_96%)]",
      borderColor: "border-[hsl(38_70%_82%)]",
      short: tv?.pill?.probablyValid ?? "Probablemente válida",
      tone: "neutral" as const,
    },
    needs_icc: {
      Icon: Info,
      iconColor: "text-[hsl(38_92%_36%)]",
      bgColor: "bg-[hsl(38_92%_96%)]",
      borderColor: "border-[hsl(38_70%_82%)]",
      short: tv?.pill?.needsIcc ?? "Necesita ICC",
      tone: "neutral" as const,
    },
    insufficient: {
      Icon: AlertTriangle,
      iconColor: "text-[hsl(0_75%_42%)]",
      bgColor: "bg-[hsl(0_65%_96%)]",
      borderColor: "border-[hsl(0_50%_85%)]",
      short: tv?.pill?.insufficient ?? "Insuficiente",
      tone: "negative" as const,
    },
    not_recognized: {
      Icon: AlertTriangle,
      iconColor: "text-[hsl(0_75%_42%)]",
      bgColor: "bg-[hsl(0_65%_96%)]",
      borderColor: "border-[hsl(0_50%_85%)]",
      short: tv?.pill?.notRecognized ?? "No reconocida",
      tone: "negative" as const,
    },
    inland_only: {
      Icon: Info,
      iconColor: "text-[hsl(38_92%_36%)]",
      bgColor: "bg-[hsl(38_92%_96%)]",
      borderColor: "border-[hsl(38_70%_82%)]",
      short: tv?.pill?.inlandOnly ?? "Solo aguas interiores",
      tone: "informational" as const,
    },
    unknown: {
      Icon: Info,
      iconColor: "text-foreground/70",
      bgColor: "bg-card",
      borderColor: "border-border",
      short: tv?.pill?.unknown ?? "Sin verificar",
      tone: "neutral" as const,
    },
  } as const;

  const s = theme[status];
  const Icon = s.Icon;

  const lic = country && licenseCode ? findLicense(country, licenseCode) : undefined;
  const nativeLabel = lic?.label ?? "";

  const fleetBlock = (() => {
    if (status === "valid" || status === "probably_valid") {
      return tv?.meetsFleet ?? "Válida para nuestra flota con licencia.";
    }
    if (status === "insufficient") {
      return tv?.insufficientForFleet ?? "Insuficiente para nuestra flota. Necesitas PER o superior.";
    }
    if (status === "inland_only") {
      return tv?.resultDesc?.inlandOnly ?? "Tu licencia autoriza ríos y lagos, no navegación marítima, así que no sirve para nuestros barcos. Con la Licencia de Navegación (curso de 1 día, sin examen) podrás llevarlos, o puedes salir con patrón en la excursión privada.";
    }
    return null;
  })();

  function handleWhatsApp() {
    const msg = (tv?.whatsappTemplate ?? "Hola, tengo licencia náutica de {country} y quiero confirmar si sirve para alquilar.").replace(
      "{country}",
      countryName || getCountryDisplayName(country, language),
    );
    openWhatsApp(msg);
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="license-status-summary"
      className={`rounded-3xl border ${s.borderColor} ${s.bgColor} p-5 space-y-3 ${FADE_IN_TOP_BOUNCY}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${s.iconColor}`} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground/80 truncate flex items-center gap-1.5">
            <CountryFlag
              iso2={country}
              emoji={flag}
              emojiClassName="text-base leading-none"
              svgClassName="inline-block w-[1rem] h-[0.65rem] overflow-hidden rounded-[2px] align-middle [&>svg]:w-full [&>svg]:h-full shrink-0"
            />
            <span className="truncate">{countryName}{nativeLabel ? ` · ${nativeLabel}` : ""}</span>
          </p>
          <p className={`text-[length:calc(14px_-_var(--fs-cut))] font-semibold leading-tight mt-0.5 ${s.iconColor}`}>
            {s.short}
          </p>
          {fleetBlock && (
            <p className="text-[length:calc(13px_-_var(--fs-cut))] leading-relaxed text-foreground/75 mt-1.5">
              {fleetBlock}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onChange}
          className={`text-[length:calc(12px_-_var(--fs-cut))] font-medium text-foreground/65 hover:text-foreground underline-offset-2 hover:underline shrink-0 inline-flex items-center min-h-11 px-2 -my-2 ${FOCUS_RING} ${COLOR_TRANSITION}`}
        >
          {tv?.change ?? "Cambiar"}
        </button>
      </div>

      {status === "inland_only" && onSwitchToUnlicensed && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={onSwitchToUnlicensed}
            className={`flex items-center justify-center gap-2 w-full h-11 rounded-full bg-cta hover:bg-cta/90 text-primary-foreground text-sm font-semibold active:scale-[0.98] transform-gpu transition-transform ${FOCUS_RING} ${COLOR_TRANSITION}`}
          >
            {tv?.ctaSwitchToUnlicensed ?? "Ver barcos sin licencia"}
          </button>
        </div>
      )}

      {s.tone === "negative" && (
        <div className="space-y-2">
          {!online && (
            <p
              role="status"
              aria-live="polite"
              className={`flex items-start gap-1.5 text-[length:calc(12px_-_var(--fs-cut))] leading-snug text-foreground/70 ${FADE_IN_TOP}`}
            >
              <WifiOff className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden />
              <span>{tv?.offlineHint ?? "Sin conexión. WhatsApp se abrirá igualmente y enviará el mensaje cuando vuelvas online."}</span>
            </p>
          )}
          <button
            type="button"
            onClick={handleWhatsApp}
            className={`flex items-center justify-center gap-2 w-full h-11 rounded-full bg-[#25D366] hover:bg-[#1FB759] text-white text-sm font-semibold active:scale-[0.98] transform-gpu transition-transform ${FOCUS_RING} ${COLOR_TRANSITION}`}
          >
            <SiWhatsapp className="w-4 h-4" />
            {tv?.ctaWhatsApp ?? "Contactar por WhatsApp"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Shared helpers
   ────────────────────────────────────────────────────────── */

function FieldSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">
        {label}
      </p>
      {children}
    </div>
  );
}

function SegmentButton({
  selected,
  onClick,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={[
        "h-11 rounded-full text-sm font-semibold active:scale-[0.97] transform-gpu",
        selected
          ? "bg-cta text-primary-foreground dark:text-background"
          : "bg-transparent text-foreground/70 hover:text-foreground",
        FOCUS_RING,
        COLOR_TRANSITION,
        "transition-transform",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

/* ──────────────────────────────────────────────────────────
   Country pickers — mobile (Sheet) + desktop (inline)
   ────────────────────────────────────────────────────────── */

interface CountryPickerSharedProps {
  search: string;
  onSearch: (v: string) => void;
  searchPlaceholder: string;
  emptyText: string;
  countries: typeof LICENSE_COUNTRIES;
  selected: string;
  language: string;
  onSelect: (iso2: string) => void;
  /** Called when the user presses Escape inside the picker. */
  onCancel?: () => void;
}

// Keyboard navigation shared by the Sheet (mobile) and inline (desktop)
// pickers. The search input receives the keydown; we translate Arrow/Home/End
// into activeIndex moves, Enter into a selection, and Escape into onCancel.
// The Radix Sheet already swallows Escape at the dialog level, but we still
// call onCancel(); having a deterministic close on both surfaces keeps a11y
// consistent and means the inline desktop dropdown closes too.
function useListboxKeyboardNav({
  count,
  onCommit,
  onCancel,
}: {
  count: number;
  onCommit: (index: number) => void;
  onCancel?: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset when the filtered list changes — a previous activeIndex would
  // otherwise point at a now-removed (or off-by-one) row.
  useEffect(() => {
    setActiveIndex(0);
  }, [count]);

  const handleKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape" && onCancel) {
        e.preventDefault();
        onCancel();
        return;
      }
      if (count === 0) return;
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((i) => (i + 1) % count);
          return;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((i) => (i - 1 + count) % count);
          return;
        case "Home":
          e.preventDefault();
          setActiveIndex(0);
          return;
        case "End":
          e.preventDefault();
          setActiveIndex(count - 1);
          return;
        case "Enter":
          if (activeIndex >= 0 && activeIndex < count) {
            e.preventDefault();
            onCommit(activeIndex);
          }
          return;
      }
    },
    [count, activeIndex, onCommit, onCancel],
  );

  return { activeIndex, handleKeyDown };
}

function CountrySheet({
  open,
  onOpenChange,
  sheetTitle,
  ...props
}: CountryPickerSharedProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sheetTitle: string;
}) {
  const { activeIndex, handleKeyDown } = useListboxKeyboardNav({
    count: props.countries.length,
    onCommit: (i) => props.onSelect(props.countries[i].iso2),
    onCancel: () => onOpenChange(false),
  });
  const listboxId = "license-verifier-country-listbox-mobile";
  const rowIdPrefix = "lv-country-row-m";
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="p-0 h-[85vh] rounded-t-2xl flex flex-col"
        aria-describedby={undefined}
      >
        <div className="px-4 pt-5 pb-3 border-b border-border bg-background sticky top-0 z-10">
          <SheetTitle className="text-[length:calc(15px_-_var(--fs-cut))] font-semibold mb-3 pr-8">
            {sheetTitle}
          </SheetTitle>
          <SearchInput
            value={props.search}
            onChange={props.onSearch}
            onKeyDown={handleKeyDown}
            placeholder={props.searchPlaceholder}
            autoFocus
            activeDescendantId={
              props.countries.length > 0 ? `${rowIdPrefix}-${activeIndex}` : undefined
            }
          />
        </div>
        <CountryList
          {...props}
          virtualized
          activeIndex={activeIndex}
          listboxId={listboxId}
          rowIdPrefix={rowIdPrefix}
          // height fills the remaining sheet space
        />
      </SheetContent>
    </Sheet>
  );
}

function CountryListInline(props: CountryPickerSharedProps) {
  const { activeIndex, handleKeyDown } = useListboxKeyboardNav({
    count: props.countries.length,
    onCommit: (i) => props.onSelect(props.countries[i].iso2),
    onCancel: props.onCancel,
  });
  const listboxId = "license-verifier-country-listbox-desktop";
  const rowIdPrefix = "lv-country-row-d";
  return (
    <div className={`mt-2 rounded-2xl border border-input bg-background overflow-hidden ${FADE_IN_TOP}`}>
      <div className="px-3 h-11 border-b border-input/70 bg-card/40 flex items-center gap-2">
        <Search className="w-3.5 h-3.5 text-foreground/55 shrink-0" aria-hidden />
        <SearchInput
          value={props.search}
          onChange={props.onSearch}
          onKeyDown={handleKeyDown}
          placeholder={props.searchPlaceholder}
          variant="inline"
          autoFocus
          activeDescendantId={
            props.countries.length > 0 ? `${rowIdPrefix}-${activeIndex}` : undefined
          }
        />
      </div>
      <CountryList
        {...props}
        virtualized={false}
        activeIndex={activeIndex}
        listboxId={listboxId}
        rowIdPrefix={rowIdPrefix}
      />
    </div>
  );
}

function SearchInput({
  value,
  onChange,
  onKeyDown,
  placeholder,
  autoFocus,
  variant = "boxed",
  activeDescendantId,
}: {
  value: string;
  onChange: (v: string) => void;
  onKeyDown?: (e: ReactKeyboardEvent<HTMLInputElement>) => void;
  placeholder: string;
  autoFocus?: boolean;
  variant?: "boxed" | "inline";
  activeDescendantId?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      const id = requestAnimationFrame(() => ref.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [autoFocus]);

  // iOS zoom prevention requires explicit 16px (text-base). text-sm = 14px
  // would trigger Safari's auto-zoom on focus.
  const cls =
    variant === "boxed"
      ? `flex items-center gap-2 w-full h-12 px-4 rounded-full border border-input bg-background ${FOCUS_RING}`
      : "flex-1 bg-transparent";

  if (variant === "boxed") {
    return (
      <div className={cls}>
        <Search className="w-4 h-4 text-foreground/55 shrink-0" aria-hidden />
        <input
          ref={ref}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-base placeholder:text-foreground/55 focus:outline-none"
          aria-label={placeholder}
          aria-autocomplete="list"
          aria-activedescendant={activeDescendantId}
        />
      </div>
    );
  }
  return (
    <input
      ref={ref}
      type="search"
      inputMode="search"
      enterKeyHint="search"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      className="flex-1 bg-transparent text-base placeholder:text-foreground/55 focus:outline-none h-11"
      aria-label={placeholder}
      aria-autocomplete="list"
      aria-activedescendant={activeDescendantId}
    />
  );
}

function CountryList({
  countries,
  selected,
  language,
  onSelect,
  emptyText,
  virtualized,
  activeIndex,
  listboxId,
  rowIdPrefix,
}: CountryPickerSharedProps & {
  virtualized: boolean;
  activeIndex: number;
  listboxId?: string;
  rowIdPrefix?: string;
}) {
  const parentRef = useRef<HTMLUListElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: countries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 52,
    overscan: 6,
    enabled: virtualized,
  });

  // Keep the active row in view as the user navigates with arrow keys.
  // Virtualized list: ask the virtualizer to scroll to index (it handles
  // partial visibility). Non-virtualized: scroll the rendered DOM node into
  // view with block:"nearest" so we don't yank the viewport when the row
  // is already visible.
  useEffect(() => {
    if (countries.length === 0) return;
    if (virtualized) {
      rowVirtualizer.scrollToIndex(activeIndex, { align: "auto" });
    } else if (rowIdPrefix) {
      const node = document.getElementById(`${rowIdPrefix}-${activeIndex}`);
      node?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, virtualized, rowVirtualizer, countries.length, rowIdPrefix]);

  if (countries.length === 0) {
    return <p className="px-3 py-6 text-center text-sm text-foreground/65">{emptyText}</p>;
  }

  if (!virtualized) {
    return (
      <ul id={listboxId} role="listbox" className="max-h-60 overflow-y-auto py-1">
        {countries.map((c, i) => (
          <CountryRow
            key={c.iso2}
            iso2={c.iso2}
            flag={c.flag}
            isSelected={c.iso2 === selected}
            isActive={i === activeIndex}
            rowId={rowIdPrefix ? `${rowIdPrefix}-${i}` : undefined}
            label={getCountryDisplayName(c.iso2, language)}
            onSelect={onSelect}
          />
        ))}
      </ul>
    );
  }

  return (
    <ul
      ref={parentRef}
      id={listboxId}
      role="listbox"
      className="flex-1 overflow-y-auto overscroll-contain"
      style={{ contain: "strict" }}
    >
      <li
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
        aria-hidden
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const c = countries[virtualRow.index];
          return (
            <div
              key={c.iso2}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <CountryRow
                iso2={c.iso2}
                flag={c.flag}
                isSelected={c.iso2 === selected}
                isActive={virtualRow.index === activeIndex}
                rowId={rowIdPrefix ? `${rowIdPrefix}-${virtualRow.index}` : undefined}
                label={getCountryDisplayName(c.iso2, language)}
                onSelect={onSelect}
              />
            </div>
          );
        })}
      </li>
    </ul>
  );
}

function CountryRow({
  iso2,
  flag,
  isSelected,
  isActive,
  rowId,
  label,
  onSelect,
}: {
  iso2: string;
  flag: string;
  isSelected: boolean;
  isActive: boolean;
  rowId?: string;
  label: string;
  onSelect: (iso2: string) => void;
}) {
  return (
    <button
      id={rowId}
      type="button"
      role="option"
      aria-selected={isSelected}
      data-active={isActive || undefined}
      tabIndex={-1}
      onClick={() => onSelect(iso2)}
      onMouseDown={(e) => e.preventDefault()}
      className={[
        "flex w-full items-center gap-2.5 px-4 py-3 text-left text-[length:calc(15px_-_var(--fs-cut))] min-h-11 rounded-full active:scale-[0.99] transform-gpu",
        isSelected
          ? "bg-cta/10 text-foreground font-medium"
          : isActive
            ? "bg-card/80 text-foreground"
            : "text-foreground/90 hover:bg-card/60",
        FOCUS_RING,
        COLOR_TRANSITION,
        "transition-transform",
      ].join(" ")}
    >
      <CountryFlag iso2={iso2} emoji={flag} />
      <span className="truncate">{label}</span>
    </button>
  );
}
