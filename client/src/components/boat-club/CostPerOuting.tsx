import { useId, useState } from "react";
import {
  BOAT_CLUB_DUO_INDEX,
  BOAT_CLUB_MONTHLY_EUR,
  boatClubCostPerOuting,
} from "@shared/boatClubPricing";
import { BOAT_DATA } from "@shared/boatData";
import { eur } from "@/components/boat-club/PlansComparison";

interface OutingCopy {
  title: string;
  intro: string;
  /** Label of the slider. */
  question: string;
  /** Name of the rental row; its "from" price follows. */
  rentalRow: string;
  /** "{n} salidas" */
  trips: string;
  /** "por socio", next to the Duo name (its fee covers two members). */
  perPartner: string;
  /** "... desde {price} ..." */
  rentalRef: string;
  fuelNote: string;
}

// Like for like: a member outing is one 4 h slot, so the reference is the 4 h rental (low season, the "from" price).
const RENTAL_REF_EUR = BOAT_DATA["pacific-craft-625"]?.pricing.BAJA.prices["4h"];
const MIN_TRIPS = 6;
const MAX_TRIPS = 30;
// Fixed scale (the dearest plan at the fewest trips), so moving the slider really shortens the bars.
const SCALE_EUR = Math.max(
  ...BOAT_CLUB_MONTHLY_EUR.map((m, i) =>
    boatClubCostPerOuting(m, MIN_TRIPS, i === BOAT_CLUB_DUO_INDEX ? 2 : 1)
  )
);

function Bar({
  name,
  detail,
  value,
  lang,
  tone,
}: {
  name: string;
  detail?: string;
  value: number;
  lang: string;
  tone: string;
}) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm leading-snug text-pretty text-foreground">
          {name}
          {detail && <span className="text-muted-foreground"> {detail}</span>}
        </span>
        <span className="shrink-0 font-heading text-lg font-semibold tabular-nums text-foreground">
          {eur(lang, value)}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-foreground/10"
      >
        <div
          className={`h-full origin-left rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none ${tone}`}
          style={{ transform: `scaleX(${Math.min(1, value / SCALE_EUR)})` }}
        />
      </div>
    </li>
  );
}

/**
 * What one outing costs on each plan for the trips the visitor expects to make, next to renting the same boat. Same
 * constants as the plan cards (shared/boatClubPricing.ts). Fees only: the joining fee and fuel are out, and it says so.
 */
export function CostPerOuting({
  planNames,
  copy,
  lang,
}: {
  planNames: string[];
  copy: OutingCopy;
  lang: string;
}) {
  const [trips, setTrips] = useState(17);
  const id = useId();
  const tripsLabel = copy.trips.replace("{n}", String(trips));

  return (
    <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className="font-heading text-xl font-semibold text-foreground text-balance">
          {copy.title}
        </h3>
        <p className="mt-2 text-muted-foreground text-pretty">{copy.intro}</p>
        <label htmlFor={id} className="mt-6 block text-sm font-medium text-foreground">
          {copy.question}
        </label>
        <output
          htmlFor={id}
          className="mt-1 block font-heading text-3xl font-semibold tabular-nums text-foreground"
        >
          {tripsLabel}
        </output>
        <input
          id={id}
          type="range"
          min={MIN_TRIPS}
          max={MAX_TRIPS}
          value={trips}
          aria-valuetext={tripsLabel}
          onChange={e => setTrips(Number(e.target.value))}
          className="mt-1 h-11 w-full cursor-pointer accent-primary dark:accent-foreground"
        />
        <div
          aria-hidden="true"
          className="flex justify-between text-xs tabular-nums text-muted-foreground"
        >
          <span>{MIN_TRIPS}</span>
          <span>{MAX_TRIPS}</span>
        </div>
      </div>
      <div>
        <ul role="list" className="flex list-none flex-col gap-4">
          {BOAT_CLUB_MONTHLY_EUR.map((monthly, i) => {
            const duo = i === BOAT_CLUB_DUO_INDEX;
            return (
              <Bar
                key={planNames[i]}
                name={planNames[i]}
                detail={duo ? copy.perPartner : undefined}
                value={boatClubCostPerOuting(monthly, trips, duo ? 2 : 1)}
                lang={lang}
                tone="bg-primary dark:bg-foreground"
              />
            );
          })}
          {RENTAL_REF_EUR && (
            <Bar name={copy.rentalRow} value={RENTAL_REF_EUR} lang={lang} tone="bg-foreground/40" />
          )}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground text-pretty">
          {RENTAL_REF_EUR ? `${copy.rentalRef.replace("{price}", eur(lang, RENTAL_REF_EUR))} ` : ""}
          {copy.fuelNote}
        </p>
      </div>
    </div>
  );
}
