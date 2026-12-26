interface Row {
  label: string;
  text: string;
}

interface ClubRulesProps {
  weekend: { title: string; all: string; some: string; rows: Row[]; note: string };
  signup: { title: string; rows: Row[]; note: string };
}

const TITLE = "font-heading text-xl font-semibold text-foreground text-balance";
// Decision of the owner (2026-12-07): 12 members in summer, 4 of them with weekends.
const PLACES = 12;
const WEEKEND_PLACES = 4;

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="mt-4 divide-y divide-border border-y border-border">
      {rows.map(r => (
        <div key={r.label} className="grid gap-x-5 gap-y-0.5 py-3 sm:grid-cols-[2fr_3fr]">
          <dt className="text-sm leading-snug text-pretty text-muted-foreground">{r.label}</dt>
          <dd className="text-sm font-medium leading-snug text-pretty text-foreground">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The two rules that decide the purchase, in plain sight: who gets weekends and who skips the joining fee. */
export function ClubRules({ weekend, signup }: ClubRulesProps) {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className={TITLE}>{weekend.title}</h3>
        <div aria-hidden="true" className="mt-4 grid grid-cols-12 gap-1.5">
          {Array.from({ length: PLACES }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full ${i < WEEKEND_PLACES ? "bg-primary dark:bg-foreground" : "bg-foreground/15"}`}
            />
          ))}
        </div>
        <p className="mt-2 flex flex-wrap justify-between gap-x-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{weekend.some}</span>
          <span>{weekend.all}</span>
        </p>
        <Rows rows={weekend.rows} />
        <p className="mt-3 text-xs leading-snug text-muted-foreground">{weekend.note}</p>
      </div>
      <div>
        <h3 className={TITLE}>{signup.title}</h3>
        <Rows rows={signup.rows} />
        <p className="mt-3 text-xs leading-snug text-pretty text-muted-foreground">{signup.note}</p>
      </div>
    </div>
  );
}
