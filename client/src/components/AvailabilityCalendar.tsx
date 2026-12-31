import { useState, useCallback, useEffect, useMemo, useRef, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useLanguage, type Language } from "@/hooks/use-language";
import { useMonthSlide } from "@/hooks/useMonthSlide";
import { useBoatAvailability } from "@/hooks/useBoatAvailability";
import { cn } from "@/lib/utils";
import {
  isOperationalSeason,
  getSeason,
  isWeekend,
  WEEKEND_SURCHARGE_FACTOR,
  type Season,
} from "@shared/pricing";
import { BOAT_DATA } from "@shared/boatData";
import { SEASON_START_MONTH, SEASON_END_MONTH } from "@shared/constants";

// Calendar day-status palette — deliberately its OWN tokens, not the shared
// success/popular/destructive CSS vars (those are used site-wide for things
// like "Most popular" boat badges and generic form errors; reusing them here
// would ripple unrelated color changes across the site). A soft Mediterranean
// traffic light chosen with the owner: sage green (free, #5B9E7E) -> honey
// amber (few slots, #E0A458) -> terracotta (full, #C15F4A). The key move is
// lifting "few slots" from terracotta up to a YELLOW amber: the previous
// terracotta/brick-red pairing sat ~25° apart on the warm side of the wheel
// and read as one blur — amber vs terracotta differ in hue AND lightness, so
// the three states separate at a glance. Backgrounds carry a touch more color
// than the old ~7% tints so the state reads without squinting.
//
// Green/amber/red is the hardest trio for red-green colour blindness, so colour
// is never the only signal: "few slots" gets a dot and "full" strikes the day
// number through (see the cell render) — a robust cue with no visible noise.
export const AVAILABLE_TONE =
  "bg-[hsl(150_38%_90%)] text-[hsl(152_45%_27%)] border-[hsl(150_32%_62%)] dark:bg-[hsl(150_30%_17%)] dark:text-[hsl(150_42%_76%)] dark:border-[hsl(150_28%_34%)]";
export const PARTIAL_TONE =
  "bg-[hsl(38_78%_88%)] text-[hsl(28_65%_32%)] border-[hsl(35_65%_58%)] dark:bg-[hsl(34_45%_20%)] dark:text-[hsl(38_78%_74%)] dark:border-[hsl(35_50%_40%)]";
export const BOOKED_TONE =
  "bg-[hsl(11_58%_90%)] text-[hsl(8_55%_38%)] border-[hsl(11_45%_63%)] dark:bg-[hsl(10_40%_19%)] dark:text-[hsl(12_58%_74%)] dark:border-[hsl(11_40%_38%)]";

export interface AvailabilityCalendarProps {
  /** If set, shows this boat's availability. Otherwise shows fleet-wide status. */
  boatId?: string;
  /** Currently selected date (controlled) */
  selectedDate?: Date;
  /** Callback when user clicks an available day */
  onDateSelect?: (date: Date) => void;
  /** Legacy callback for slot selection (used in BoatDetailPage) */
  onSlotSelect?: (date: string, time: string) => void;
  /** Override language (defaults to useLanguage hook) */
  language?: string;
}

// ---------------------------------------------------------------------------
// Localized month / day names
// ---------------------------------------------------------------------------

const MONTH_NAMES: Record<string, string[]> = {
  es: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
  ca: [
    "Gener",
    "Febrer",
    "Marc",
    "Abril",
    "Maig",
    "Juny",
    "Juliol",
    "Agost",
    "Setembre",
    "Octubre",
    "Novembre",
    "Desembre",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  fr: [
    "Janvier",
    "Fevrier",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Aout",
    "Septembre",
    "Octobre",
    "Novembre",
    "Decembre",
  ],
  de: [
    "Januar",
    "Februar",
    "Marz",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ],
  nl: [
    "Januari",
    "Februari",
    "Maart",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Augustus",
    "September",
    "Oktober",
    "November",
    "December",
  ],
  it: [
    "Gennaio",
    "Febbraio",
    "Marzo",
    "Aprile",
    "Maggio",
    "Giugno",
    "Luglio",
    "Agosto",
    "Settembre",
    "Ottobre",
    "Novembre",
    "Dicembre",
  ],
  ru: [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentyabr",
    "Oktyabr",
    "Noyabr",
    "Dekabr",
  ],
};

const DAY_HEADERS: Record<string, string[]> = {
  es: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"],
  ca: ["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  fr: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"],
  de: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  nl: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
  it: ["Lu", "Ma", "Me", "Gi", "Ve", "Sa", "Do"],
  ru: ["Pn", "Vt", "Sr", "Ch", "Pt", "Sb", "Vs"],
};

const FROM_LABEL: Record<string, string> = {
  es: "desde",
  ca: "des de",
  en: "from",
  fr: "des",
  de: "ab",
  nl: "vanaf",
  it: "da",
  ru: "ot",
};

const LEGEND_LABELS: Record<
  string,
  { available: string; partial: string; booked: string; offSeason: string; past: string }
> = {
  es: {
    available: "Disponible",
    partial: "Quedan pocas horas",
    booked: "Completo",
    offSeason: "Fuera de temporada",
    past: "Pasado",
  },
  ca: {
    available: "Disponible",
    partial: "Queden poques hores",
    booked: "Complet",
    offSeason: "Fora de temporada",
    past: "Passat",
  },
  en: {
    available: "Available",
    partial: "Few slots left",
    booked: "Fully booked",
    offSeason: "Off season",
    past: "Past",
  },
  fr: {
    available: "Disponible",
    partial: "Peu de creneaux",
    booked: "Complet",
    offSeason: "Hors saison",
    past: "Passe",
  },
  de: {
    available: "Verfugbar",
    partial: "Wenige Platze",
    booked: "Ausgebucht",
    offSeason: "Nebensaison",
    past: "Vergangen",
  },
  nl: {
    available: "Beschikbaar",
    partial: "Bijna vol",
    booked: "Volgeboekt",
    offSeason: "Buiten seizoen",
    past: "Verleden",
  },
  it: {
    available: "Disponibile",
    partial: "Pochi posti",
    booked: "Completo",
    offSeason: "Fuori stagione",
    past: "Passato",
  },
  ru: {
    available: "Dostupno",
    partial: "Malo mest",
    booked: "Zanyato",
    offSeason: "Ne sezon",
    past: "Proshloe",
  },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function toMonthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/** Get the cheapest 1h price across all boats for a given season, applying weekend surcharge if needed */
function getCheapestPrice(season: Season, weekend: boolean): number {
  let min = Infinity;
  for (const boat of Object.values(BOAT_DATA)) {
    const seasonPricing = boat.pricing[season];
    if (!seasonPricing) continue;
    // Use the shortest available duration (1h) as the "desde" price
    const price1h = seasonPricing.prices["1h"];
    if (price1h !== undefined && price1h > 0 && price1h < min) {
      min = price1h;
    }
  }
  if (min === Infinity) return 0;
  return weekend ? Math.round(min * WEEKEND_SURCHARGE_FACTOR) : min;
}

/** Get the cheapest 1h price for a specific boat on a given season */
function getBoatCheapestPrice(boatId: string, season: Season, weekend: boolean): number {
  const boat = BOAT_DATA[boatId];
  if (!boat) return 0;
  const seasonPricing = boat.pricing[season];
  if (!seasonPricing) return 0;
  const price1h = seasonPricing.prices["1h"];
  if (price1h === undefined || price1h <= 0) return 0;
  return weekend ? Math.round(price1h * WEEKEND_SURCHARGE_FACTOR) : price1h;
}

/** Get today at midnight in local time */
function getTodayMidnight(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/** Build grid cells for a month. Returns array of 42 (6 weeks * 7 days). null = empty cell. */
function buildMonthGrid(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month - 1, 1);
  // getDay() is 0=Sun. We want Monday=0, so: (getDay() + 6) % 7
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length < 42) cells.push(null);
  return cells;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AvailabilityCalendar({
  boatId,
  selectedDate,
  onDateSelect,
  onSlotSelect,
  language: languageProp,
}: AvailabilityCalendarProps) {
  const { language: hookLang } = useLanguage();
  const lang = (languageProp || hookLang || "es") as Language;

  // Current displayed month
  const [displayMonth, setDisplayMonth] = useState<Date>(() => {
    if (selectedDate) return new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  });

  // Internal selected date (uncontrolled fallback)
  const [internalSelected, setInternalSelected] = useState<Date | undefined>(selectedDate);
  const effectiveSelected = selectedDate ?? internalSelected;

  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth() + 1; // 1-indexed
  const monthKey = toMonthKey(displayMonth);

  // ---------------------------------------------------------------------------
  // Data fetching -- only fetch when a specific boat is selected
  // ---------------------------------------------------------------------------
  const { days: availabilityDays, isLoading } = useBoatAvailability(boatId, monthKey);
  // The month slides in with its days at once; they take colour, and can be picked, when their status arrives.
  const loading = !!boatId && isLoading;

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------
  const canGoPrev = useMemo(() => {
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    return displayMonth > currentMonthStart;
  }, [displayMonth]);

  const canGoNext = useMemo(() => {
    // Up to October of this season, or of the next one once this one is over
    const now = new Date();
    const seasonYear = now.getFullYear() + (now.getMonth() + 1 > SEASON_END_MONTH ? 1 : 0);
    const maxMonth = new Date(seasonYear, SEASON_END_MONTH - 1, 1);
    return displayMonth < maxMonth;
  }, [displayMonth]);

  const shiftMonth = useCallback(
    (dir: -1 | 1) =>
      setDisplayMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + dir, 1)),
    []
  );
  const { box, leave } = useMonthSlide(
    displayMonth,
    dir => (dir < 0 ? canGoPrev : canGoNext),
    shiftMonth
  );

  const goToPrevMonth = useCallback(() => {
    if (!canGoPrev) return;
    leave();
    shiftMonth(-1);
  }, [canGoPrev, leave, shiftMonth]);

  const goToNextMonth = useCallback(() => {
    if (!canGoNext) return;
    leave();
    shiftMonth(1);
  }, [canGoNext, leave, shiftMonth]);

  // ---------------------------------------------------------------------------
  // Grid data
  // ---------------------------------------------------------------------------
  const gridCells = useMemo(() => buildMonthGrid(year, month), [year, month]);
  const today = useMemo(getTodayMidnight, []);

  const isInSeason = month >= SEASON_START_MONTH && month <= SEASON_END_MONTH;

  // Compute day info (status + price) for each day
  type DayInfo = {
    day: number;
    dateKey: string;
    date: Date;
    isPast: boolean;
    isOffSeason: boolean;
    status: "available" | "partial" | "booked" | "off_season" | "past";
    price: number | null; // "desde" price in euros, null if unavailable
    isSelected: boolean;
    isToday: boolean;
  };

  const dayInfoMap = useMemo(() => {
    const map = new Map<number, DayInfo>();
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month - 1, d);
      const dateKey = toDateKey(year, month, d);
      const isPast = date < today;
      const isOff = !isInSeason;

      let status: DayInfo["status"] = "available";
      let price: number | null = null;

      if (isOff) {
        status = "off_season";
      } else if (isPast) {
        status = "past";
      } else {
        // Compute price client-side from season data
        try {
          const season = getSeason(date);
          const weekend = isWeekend(date);
          price = boatId
            ? getBoatCheapestPrice(boatId, season, weekend)
            : getCheapestPrice(season, weekend);
        } catch {
          // getSeason throws if out of season
          price = null;
        }

        // If we have API data for this boat, use the real status
        if (availabilityDays?.[dateKey]) {
          const dayData = availabilityDays[dateKey];
          if (dayData.status === "booked") status = "booked";
          else if (dayData.status === "partial") status = "partial";
          else if (dayData.status === "available") status = "available";
          else if (dayData.status === "off_season") status = "off_season";
          else if (dayData.status === "past") status = "past";
        }
        // Without API data and no boat selected, assume "available" for in-season future dates
      }

      const isSelected = effectiveSelected
        ? effectiveSelected.getFullYear() === year &&
          effectiveSelected.getMonth() === month - 1 &&
          effectiveSelected.getDate() === d
        : false;

      const isToday =
        today.getFullYear() === year && today.getMonth() === month - 1 && today.getDate() === d;

      map.set(d, {
        day: d,
        dateKey,
        date,
        isPast,
        isOffSeason: isOff,
        status,
        price,
        isSelected,
        isToday,
      });
    }
    return map;
  }, [year, month, today, isInSeason, boatId, availabilityDays, effectiveSelected]);

  // ---------------------------------------------------------------------------
  // Slot panel for selected day (legacy BoatDetailPage compat)
  // ---------------------------------------------------------------------------
  const selectedDaySlots = useMemo(() => {
    if (!effectiveSelected || !availabilityDays) return [];
    const key = toDateKey(
      effectiveSelected.getFullYear(),
      effectiveSelected.getMonth() + 1,
      effectiveSelected.getDate()
    );
    return availabilityDays[key]?.slots || [];
  }, [effectiveSelected, availabilityDays]);

  // ---------------------------------------------------------------------------
  // Click handler
  // ---------------------------------------------------------------------------
  const handleDayClick = useCallback(
    (info: DayInfo) => {
      if (loading || info.isPast || info.isOffSeason || info.status === "booked") return;
      setInternalSelected(info.date);
      onDateSelect?.(info.date);
    },
    [onDateSelect, loading]
  );

  // ---------------------------------------------------------------------------
  // Keyboard navigation (WAI-ARIA grid pattern with roving tabindex)
  // ---------------------------------------------------------------------------
  const dayRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const keyboardNavRef = useRef(false);

  // The day that holds tabIndex=0. Preference: selected → today → first clickable.
  const initialRoveDay = useMemo<number | null>(() => {
    const selectedInMonth =
      effectiveSelected &&
      effectiveSelected.getFullYear() === year &&
      effectiveSelected.getMonth() === month - 1;
    if (selectedInMonth) return effectiveSelected.getDate();
    const todayInMonth = today.getFullYear() === year && today.getMonth() === month - 1;
    if (todayInMonth) return today.getDate();
    // First clickable day in the visible month
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month - 1, d);
      if (date >= today && isInSeason) return d;
    }
    return null;
  }, [effectiveSelected, today, year, month, isInSeason]);

  const [roveDay, setRoveDay] = useState<number | null>(initialRoveDay);

  // Reset roveDay when the month changes externally (not by keyboard nav).
  useEffect(() => {
    if (!keyboardNavRef.current) {
      setRoveDay(initialRoveDay);
    }
  }, [initialRoveDay]);

  // After keyboard nav, focus the new cell.
  useEffect(() => {
    if (keyboardNavRef.current && roveDay !== null) {
      dayRefs.current.get(roveDay)?.focus();
      keyboardNavRef.current = false;
    }
  }, [roveDay, year, month]);

  const handleGridKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (roveDay == null) return;
      const daysInMonth = new Date(year, month, 0).getDate();
      let next: number | "prev-month" | "next-month" = roveDay;
      switch (e.key) {
        case "ArrowRight":
          next = roveDay + 1;
          break;
        case "ArrowLeft":
          next = roveDay - 1;
          break;
        case "ArrowDown":
          next = roveDay + 7;
          break;
        case "ArrowUp":
          next = roveDay - 7;
          break;
        case "Home":
          next = 1;
          break;
        case "End":
          next = daysInMonth;
          break;
        case "PageDown":
          next = "next-month";
          break;
        case "PageUp":
          next = "prev-month";
          break;
        case "Enter":
        case " ": {
          const info = dayInfoMap.get(roveDay);
          if (info) handleDayClick(info);
          e.preventDefault();
          return;
        }
        default:
          return;
      }
      e.preventDefault();
      keyboardNavRef.current = true;

      // Within-month moves
      if (typeof next === "number" && next >= 1 && next <= daysInMonth) {
        setRoveDay(next);
        return;
      }
      // Cross-month moves (arrow keys that overflow + Page keys)
      const goingPrev = next === "prev-month" || (typeof next === "number" && next < 1);
      const goingNext = next === "next-month" || (typeof next === "number" && next > daysInMonth);
      if (goingPrev) {
        if (!canGoPrev) {
          keyboardNavRef.current = false;
          return;
        }
        const prevMonthDays = new Date(year, month - 1, 0).getDate();
        const newDay =
          typeof next === "number" ? prevMonthDays + next : Math.min(roveDay, prevMonthDays);
        goToPrevMonth();
        setRoveDay(newDay);
      } else if (goingNext) {
        if (!canGoNext) {
          keyboardNavRef.current = false;
          return;
        }
        const nextMonthDays = new Date(year, month + 1, 0).getDate();
        const newDay =
          typeof next === "number" ? next - daysInMonth : Math.min(roveDay, nextMonthDays);
        goToNextMonth();
        setRoveDay(newDay);
      }
    },
    [
      roveDay,
      year,
      month,
      dayInfoMap,
      handleDayClick,
      canGoPrev,
      canGoNext,
      goToPrevMonth,
      goToNextMonth,
    ]
  );

  // ---------------------------------------------------------------------------
  // Rendering helpers
  // ---------------------------------------------------------------------------
  const monthNames = MONTH_NAMES[lang] || MONTH_NAMES.es;
  const dayHeaders = DAY_HEADERS[lang] || DAY_HEADERS.es;
  const fromLabel = FROM_LABEL[lang] || FROM_LABEL.es;
  const legend = LEGEND_LABELS[lang] || LEGEND_LABELS.es;

  function getDayCellClasses(info: DayInfo): string {
    const base =
      "relative flex flex-col items-center justify-center rounded-lg transition-colors min-h-[3rem] sm:min-h-[3.5rem] text-sm";

    if (info.isSelected) {
      return cn(base, "ring-2 ring-primary ring-offset-1 bg-primary/10 font-semibold");
    }

    switch (info.status) {
      case "available":
        // Tinted bg + border at rest; shadow only on hover per the Earned Depth Rule.
        return cn(
          base,
          AVAILABLE_TONE,
          "border hover:bg-[hsl(150_38%_84%)] hover:border-[hsl(150_34%_52%)] dark:hover:bg-[hsl(150_30%_22%)] cursor-pointer hover:shadow-sm"
        );
      case "partial":
        return cn(
          base,
          PARTIAL_TONE,
          "border hover:bg-[hsl(38_78%_82%)] hover:border-[hsl(35_66%_50%)] dark:hover:bg-[hsl(34_45%_25%)] cursor-pointer hover:shadow-sm"
        );
      case "booked":
        return cn(base, BOOKED_TONE, "border cursor-not-allowed");
      case "off_season":
        return cn(base, "bg-muted text-muted-foreground/60 cursor-not-allowed");
      case "past":
        return cn(base, "bg-muted/50 text-muted-foreground/40 cursor-not-allowed");
      default:
        return cn(base, "text-foreground");
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  const selectDayLabel: Record<string, string> = {
    es: "Selecciona un día para ver los horarios disponibles",
    ca: "Selecciona un dia per veure els horaris disponibles",
    en: "Select a day to see available time slots",
    fr: "Sélectionnez un jour pour voir les créneaux disponibles",
    de: "Wählen Sie einen Tag, um verfügbare Zeitfenster zu sehen",
    nl: "Selecteer een dag om beschikbare tijdsloten te zien",
    it: "Seleziona un giorno per vedere gli orari disponibili",
    ru: "Выберите день, чтобы увидеть доступные временные слоты",
  };

  const showSlotPanel = boatId && onSlotSelect;

  return (
    <div
      className={cn(
        "w-full select-none",
        showSlotPanel
          ? "max-w-md lg:max-w-none mx-auto lg:grid lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-8"
          : "max-w-md mx-auto"
      )}
    >
      {/* Left column: calendar + legend */}
      <div>
        {/* Header: month navigation */}
        <div className="flex items-center justify-between mb-4 px-1">
          <button
            type="button"
            onClick={goToPrevMonth}
            disabled={!canGoPrev}
            className={cn(
              "p-2 rounded-lg transition-colors",
              canGoPrev
                ? "hover:bg-muted text-foreground"
                : "text-muted-foreground/40 cursor-not-allowed"
            )}
            aria-label={lang === "es" ? "Mes anterior" : "Previous month"}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <h3 className="text-base font-semibold font-heading capitalize">
            {monthNames[month - 1]} {year}
          </h3>

          <button
            type="button"
            onClick={goToNextMonth}
            disabled={!canGoNext}
            className={cn(
              "p-2 rounded-lg transition-colors",
              canGoNext
                ? "hover:bg-muted text-foreground"
                : "text-muted-foreground/40 cursor-not-allowed"
            )}
            aria-label={lang === "es" ? "Mes siguiente" : "Next month"}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Day-of-week headers */}
        <div className="grid grid-cols-7 gap-1 mb-1 px-1">
          {dayHeaders.map(dh => (
            <div key={dh} className="text-center text-xs font-medium text-muted-foreground py-1">
              {dh}
            </div>
          ))}
        </div>

        {/* Calendar grid — roving tabindex: only roveDay is in the tab order;
          arrow keys move focus among cells. */}
        <div ref={box} className="relative touch-pan-y">
          <div
            className="grid grid-cols-7 gap-1 px-1"
            role="grid"
            aria-label={`${monthNames[month - 1]} ${year}`}
            onKeyDown={handleGridKeyDown}
          >
            {Array.from({ length: Math.ceil(gridCells.length / 7) }, (_, week) => (
              <div
                key={`week-${week}`}
                role={gridCells.slice(week * 7, week * 7 + 7).some(Boolean) ? "row" : undefined}
                className="contents"
              >
                {gridCells.slice(week * 7, week * 7 + 7).map((day, d) => {
                  const i = week * 7 + d;
                  if (day === null) {
                    return <div key={`empty-${i}`} className="min-h-[3rem] sm:min-h-[3.5rem]" />;
                  }

                  const info = dayInfoMap.get(day);
                  if (!info)
                    return <div key={`none-${i}`} className="min-h-[3rem] sm:min-h-[3.5rem]" />;

                  const clickable =
                    !loading && !info.isPast && !info.isOffSeason && info.status !== "booked";
                  const isRoved = day === roveDay;
                  const ariaLabel = `${day} ${monthNames[month - 1]}${info.price ? `, ${fromLabel} ${info.price}€` : ""}${info.status === "booked" ? `, ${legend.booked}` : ""}`;

                  return (
                    <button
                      key={`day-${day}`}
                      ref={el => {
                        if (el) dayRefs.current.set(day, el);
                        else dayRefs.current.delete(day);
                      }}
                      type="button"
                      role="gridcell"
                      aria-label={ariaLabel}
                      aria-selected={info.isSelected}
                      aria-disabled={!clickable}
                      disabled={!clickable && !loading}
                      tabIndex={isRoved ? 0 : -1}
                      className={
                        loading && !info.isPast && !info.isOffSeason
                          ? "flex min-h-[3rem] items-center justify-center rounded-lg bg-muted/40 text-sm text-muted-foreground sm:min-h-[3.5rem]"
                          : getDayCellClasses(info)
                      }
                      onClick={() => handleDayClick(info)}
                    >
                      {/* Day number — when today coincides with the selected day, drop the
                    underline so the selection ring carries the signal alone. A
                    strike-through on "full" days is the colour-blind-safe cue that
                    the day is taken, replacing an ambiguous "--". */}
                      <span
                        className={cn(
                          "leading-none",
                          info.isToday &&
                            !info.isSelected &&
                            "font-bold underline underline-offset-2",
                          info.status === "booked" &&
                            "line-through decoration-2 decoration-[hsl(8_55%_45%)]/70 dark:decoration-[hsl(12_58%_74%)]/70"
                        )}
                      >
                        {day}
                      </span>

                      {/* Price badge removed — prices shown in pricing section instead */}

                      {/* "Few slots" gets a dot — the second, colour-independent signal
                    that this day sits between free and full. */}
                      {info.status === "partial" && (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-block w-1 h-1 rounded-full bg-[hsl(28_60%_40%)] dark:bg-[hsl(38_72%_70%)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Loading indicator overlay */}
        {loading && (
          <div className="flex items-center justify-center py-2">
            <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Legend — swatches use the same tokens as the cells so the legend stays
          true if the design system shifts a color. */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 px-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className={cn("inline-block w-3 h-3 rounded-sm border", AVAILABLE_TONE)} />
            {legend.available}
          </div>
          <div className="flex items-center gap-1.5">
            <span className={cn("inline-block w-3 h-3 rounded-sm border", PARTIAL_TONE)} />
            {legend.partial}
          </div>
          <div className="flex items-center gap-1.5">
            <span className={cn("inline-block w-3 h-3 rounded-sm border", BOOKED_TONE)} />
            {legend.booked}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-muted border border-muted-foreground/20" />
            {legend.offSeason}
          </div>
        </div>
      </div>

      {/* Right column: slot panel */}
      {showSlotPanel && (
        <div className="mt-4 lg:mt-0 px-1 lg:px-0">
          {effectiveSelected && selectedDaySlots.length > 0 ? (
            <>
              <p className="text-sm font-medium mb-2">
                {LEGEND_LABELS[lang]?.available || "Available"} -{" "}
                {effectiveSelected.toLocaleDateString(lang)}:
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-1.5">
                {selectedDaySlots.map(slot => {
                  const dateStr = toDateKey(
                    effectiveSelected.getFullYear(),
                    effectiveSelected.getMonth() + 1,
                    effectiveSelected.getDate()
                  );
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => slot.available && onSlotSelect(dateStr, slot.time)}
                      className={cn(
                        "py-1.5 px-2 rounded-md text-sm text-center transition-colors",
                        slot.available
                          ? "bg-primary/5 text-primary dark:text-chart-1 border border-primary/20 hover:bg-primary hover:text-white"
                          : "bg-red-50 text-red-400 border border-red-200 cursor-not-allowed"
                      )}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground hidden lg:block">
              {selectDayLabel[lang] || selectDayLabel.en}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
