import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { useBookingModal } from "@/hooks/useBookingModal";
import { accountFetch } from "@/hooks/useSiteAccount";

type RentalStatus = "completed" | "upcoming" | "pending" | "cancelled";

interface RentalsResponse {
  rentals: { id: number; boat: string; date: string; startTime: string; durationHours: number; total: number; status: RentalStatus }[];
  balance: { earned: number; redeemed: number; available: number };
  redemptions: { code: string; percent: number; createdAt: string; used: boolean }[];
}

const RENTALS_KEY = ["account", "rentals"] as const;

function CopyCode({ code }: { code: string }) {
  const t = useTranslations().account.rentals;
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: the code is selectable text right next to the button */
        }
      }}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-foreground hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      {copied ? t.copied : t.copy}
    </button>
  );
}

export default function RentalsPanel() {
  const account = useTranslations().account;
  const t = account.rentals;
  const { language } = useLanguage();
  const { openBookingModal } = useBookingModal();
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: RENTALS_KEY,
    queryFn: () => accountFetch<RentalsResponse>("alquileres"),
    retry: false,
  });
  const [chosen, setChosen] = useState<number | null>(null);

  const redeem = useMutation({
    mutationFn: (percent: number) => accountFetch<{ code: string; percent: number }>("canje", { percent }),
    onSuccess: () => {
      setChosen(null);
      qc.invalidateQueries({ queryKey: RENTALS_KEY });
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4" aria-busy="true">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    );
  }
  if (isError || !data) return <p className="text-foreground/80">{t.loadError}</p>;

  const { balance, rentals, redemptions } = data;
  const percent = Math.min(chosen ?? balance.available, balance.available);
  const money = new Intl.NumberFormat(language, { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
  const day = new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className="space-y-10">
      <section aria-labelledby="balance-title" className="grid gap-8 rounded-2xl border border-border p-6 sm:p-8 md:grid-cols-2">
        <div>
          <h2 id="balance-title" className="text-sm font-medium text-muted-foreground">
            {t.balanceTitle}
          </h2>
          <p className="mt-2 font-display text-6xl font-semibold tabular-nums text-foreground">{balance.available}&nbsp;%</p>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-foreground/80">
            {balance.earned === 0 ? t.balanceEmpty : t.balanceRule}
          </p>
        </div>

        {balance.available > 0 && (
          <div className="space-y-4 md:border-l md:border-border md:pl-8">
            <h3 className="text-base font-medium text-foreground">{t.redeemTitle}</h3>
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <label htmlFor="redeem-percent" className="text-foreground/80">
                  {t.redeemAmount}
                </label>
                <output htmlFor="redeem-percent" className="font-display text-xl font-semibold tabular-nums">
                  {percent}&nbsp;%
                </output>
              </div>
              {balance.available > 1 ? (
                <Slider
                  id="redeem-percent"
                  className="mt-4"
                  min={1}
                  max={balance.available}
                  step={1}
                  value={[percent]}
                  onValueChange={([v]) => setChosen(v)}
                  aria-label={t.redeemAmount}
                />
              ) : null}
            </div>
            <Button className="w-full" disabled={redeem.isPending} onClick={() => redeem.mutate(percent)}>
              {t.redeemCta.replace("{percent}", String(percent))}
            </Button>
            <p className="text-sm text-muted-foreground">{t.redeemHelp}</p>
            <div aria-live="polite" className="text-sm font-medium">
              {redeem.isError && <span className="text-destructive">{account.errGeneric}</span>}
            </div>
          </div>
        )}
      </section>

      {redemptions.length > 0 && (
        <section aria-labelledby="codes-title">
          <h2 id="codes-title" className="font-display text-xl font-semibold">
            {t.codesTitle}
          </h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {redemptions.map((r) => (
              <li key={r.code} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <p className="select-all font-mono text-base font-medium text-foreground">{r.code}</p>
                  <p className="text-sm text-muted-foreground">
                    {r.percent}&nbsp;% · {r.used ? t.codeUsed : t.codeAvailable}
                  </p>
                </div>
                {!r.used && <CopyCode code={r.code} />}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="history-title">
        <h2 id="history-title" className="font-display text-xl font-semibold">
          {t.historyTitle}
        </h2>
        {rentals.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-border p-6 sm:p-8">
            <p className="font-display text-lg font-semibold">{t.emptyTitle}</p>
            <p className="mt-2 max-w-[44ch] text-foreground/80">{t.emptyBody}</p>
            <Button className="mt-5" onClick={() => openBookingModal()}>
              {t.emptyCta}
            </Button>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {rentals.map((r) => (
              <li key={r.id} className="flex items-start justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{r.boat}</p>
                  <p className="text-sm text-muted-foreground">
                    {r.date ? day.format(new Date(`${r.date}T00:00:00Z`)) : ""} · {r.startTime} · {t.hours.replace("{n}", String(r.durationHours))}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-medium tabular-nums text-foreground">{r.total > 0 ? money.format(r.total) : ""}</p>
                  <p className={`text-sm ${r.status === "cancelled" ? "text-destructive" : "text-muted-foreground"}`}>{t.status[r.status]}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
