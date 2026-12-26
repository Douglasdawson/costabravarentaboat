import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PillButton } from "@/components/ui/pill-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { useBookingModal } from "@/hooks/useBookingModal";
import { accountFetch } from "@/hooks/useSiteAccount";
import { cn } from "@/lib/utils";
import { CARD, CARD_TITLE, CopyButton, Scene, SCENE_TITLE } from "./kit";

type RentalStatus = "completed" | "upcoming" | "pending" | "cancelled";

interface RentalsResponse {
  rentals: {
    id: number;
    boat: string;
    date: string;
    startTime: string;
    durationHours: number;
    total: number;
    status: RentalStatus;
  }[];
  balance: { earned: number; redeemed: number; available: number };
  redemptions: { code: string; percent: number; createdAt: string; used: boolean }[];
}

const PHOTO =
  "/images/boats/pacific-craft/alquiler-barco-pacific-craft-625-rent-a-boat-costa-brava-blanes-cala-costa-brava.webp";
const RENTALS_KEY = ["account", "rentals"] as const;

export default function RentalsPanel() {
  const account = useTranslations().account;
  const t = account.rentals;
  const retry = useTranslations().blogPage?.retry;
  const { language } = useLanguage();
  const { openBookingModal } = useBookingModal();
  const qc = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: RENTALS_KEY,
    queryFn: () => accountFetch<RentalsResponse>("alquileres"),
    retry: false,
  });
  const [chosen, setChosen] = useState<number | null>(null);

  const redeem = useMutation({
    mutationFn: (percent: number) =>
      accountFetch<{ code: string; percent: number }>("canje", { percent }),
    onSuccess: async () => {
      setChosen(null);
      await qc.invalidateQueries({ queryKey: RENTALS_KEY });
      // On a phone the new code lands below the fold.
      requestAnimationFrame(() =>
        document.getElementById("codes")?.scrollIntoView({ block: "nearest" })
      );
    },
  });

  if (isLoading) {
    return (
      <div className="grid grow gap-3 sm:gap-4 lg:grid-cols-[1.4fr_1fr]" aria-busy="true">
        <Skeleton className="min-h-72 rounded-[24px]" />
        <Skeleton className="min-h-40 rounded-[24px]" />
      </div>
    );
  }
  if (isError || !data) {
    return (
      <Scene
        phonePhoto
        className="grow"
        photo={PHOTO}
        actions={
          <PillButton onClick={() => refetch()} className="max-sm:max-w-none sm:w-full">
            {retry}
          </PillButton>
        }
      >
        <p role="alert" className={SCENE_TITLE}>
          {t.loadError}
        </p>
      </Scene>
    );
  }

  const { balance, rentals, redemptions } = data;
  const bare = rentals.length === 0 && redemptions.length === 0;
  const percent = Math.min(chosen ?? balance.available, balance.available);
  const money = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  });
  const day = new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div
      className={cn(
        "gap-3 sm:gap-4",
        // Nothing to list yet: one wide card and a short note under it, not half a screen of empty grey.
        bare ? "flex grow flex-col" : "grid grow lg:grid-cols-[1.4fr_1fr]"
      )}
    >
      <Scene
        className={bare ? "grow" : undefined}
        photo={PHOTO}
        photoClassName="object-[60%_50%]"
        actions={
          balance.available > 0 ? (
            <>
              {balance.available > 1 && (
                <>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <label htmlFor="redeem-percent">{t.redeemAmount}</label>
                    <output
                      htmlFor="redeem-percent"
                      className="font-heading text-xl font-semibold tabular-nums"
                    >
                      {percent}&nbsp;%
                    </output>
                  </div>
                  <input
                    id="redeem-percent"
                    type="range"
                    min={1}
                    max={balance.available}
                    value={percent}
                    onChange={e => setChosen(Number(e.target.value))}
                    className="mb-1 h-[44px] w-full cursor-pointer accent-[hsl(var(--cta))]"
                  />
                </>
              )}
              <PillButton
                disabled={redeem.isPending}
                onClick={() => redeem.mutate(percent)}
                className="max-sm:max-w-none sm:w-full"
              >
                {t.redeemCta.replace("{percent}", String(percent))}
              </PillButton>
              <p className="mt-3 text-pretty text-[13px] leading-snug">{t.redeemHelp}</p>
              <p aria-live="polite" className="text-sm font-medium text-destructive empty:hidden">
                {redeem.isError ? account.errGeneric : null}
              </p>
            </>
          ) : (
            <PillButton onClick={() => openBookingModal()} className="max-sm:max-w-none sm:w-full">
              {t.emptyCta}
            </PillButton>
          )
        }
      >
        <h2 className="text-[15px] font-medium">{t.balanceTitle}</h2>
        <p className="mt-1 font-heading text-[4rem] font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-[5.5rem] bajo:!text-[3.5rem]">
          {balance.available}&nbsp;%
        </p>
        <p className="mt-3 max-w-[38ch] text-pretty text-sm leading-snug sm:text-[15px] sm:leading-relaxed">
          {balance.earned === 0 ? t.balanceEmpty : t.balanceRule}
        </p>
      </Scene>

      <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
        {redemptions.length > 0 && (
          <section
            id="codes"
            aria-labelledby="codes-title"
            className={cn(
              CARD,
              "scroll-my-4 bg-cta text-cta-foreground dark:bg-muted dark:text-foreground"
            )}
          >
            <h2 id="codes-title" className={CARD_TITLE}>
              {t.codesTitle}
            </h2>
            <ul className="mt-2 max-h-[176px] divide-y divide-white/20 overflow-y-auto">
              {redemptions.map(r => (
                <li
                  key={r.code}
                  className="flex min-h-[60px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2"
                >
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "select-all font-mono text-lg font-bold leading-tight tracking-[0.04em]",
                        r.used && "opacity-70"
                      )}
                    >
                      {r.code}
                    </p>
                    <p className="text-[13px] opacity-80">
                      {r.percent}&nbsp;% · {r.used ? t.codeUsed : t.codeAvailable}
                    </p>
                  </div>
                  {!r.used && <CopyButton text={r.code} label={t.copy} done={t.copied} />}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section
          aria-labelledby="history-title"
          className={cn(CARD, "flex min-h-0 grow flex-col bg-muted text-foreground")}
        >
          <h2 id="history-title" className={CARD_TITLE}>
            {t.historyTitle}
          </h2>
          {rentals.length === 0 ? (
            <div className="mt-3">
              <p className="font-medium">{t.emptyTitle}</p>
              <p className="mt-1 max-w-[44ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                {t.emptyBody}
              </p>
            </div>
          ) : (
            // Side by side, the list scrolls inside its card so the screen stays whole; stacked, it runs with the page.
            <div className="relative mt-2 grow lg:min-h-[180px]">
              <ul
                tabIndex={0}
                aria-labelledby="history-title"
                className="divide-y divide-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta lg:absolute lg:inset-0 lg:overflow-y-auto lg:pr-2"
              >
                {rentals.map(r => (
                  <li key={r.id} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium">{r.boat}</p>
                      <p className="text-sm text-muted-foreground">
                        {r.date ? day.format(new Date(`${r.date}T00:00:00Z`)) : ""} · {r.startTime}{" "}
                        · {t.hours.replace("{n}", String(r.durationHours))}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-medium tabular-nums">
                        {r.total > 0 ? money.format(r.total) : ""}
                      </p>
                      <p
                        className={cn(
                          "text-sm",
                          r.status === "cancelled" ? "text-destructive" : "text-muted-foreground"
                        )}
                      >
                        {t.status[r.status]}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
