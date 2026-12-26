import { Suspense, lazy, useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { PageHero, PageShell } from "@/components/page";
import { PillButton } from "@/components/ui/pill-button";
import { Pastilla } from "@/components/titulin/Pastilla";
import { SEO } from "@/components/SEO";
import RentalsPanel from "@/components/account/RentalsPanel";
import SisterPanel from "@/components/account/SisterPanel";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { FRAMED } from "@shared/framedHero";
import { useLanguage } from "@/hooks/use-language";
import { accountFetch, useSiteAccount, type SiteAccountInfo } from "@/hooks/useSiteAccount";

const AuthDialog = lazy(() => import("@/components/account/AuthDialog"));

const LOGOUT =
  "inline-flex min-h-[44px] shrink-0 items-center text-sm font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta";
const PANEL = "flex grow flex-col focus-visible:outline-none data-[state=inactive]:hidden";
const TABS = ["rentals", "school", "club"] as const;
const PHOTO = (
  <img
    src="/images/sesion/barco-puerto-de-blanes.webp"
    alt=""
    width={1920}
    height={1231}
    className="!object-[78%_50%]"
  />
);

/** Reads the one-time token the access email puts in the URL fragment, then clears it from the address bar. */
function useFragmentLogin(onAccount: (a: SiteAccountInfo) => void) {
  const [state, setState] = useState<"idle" | "verifying" | "failed">(() =>
    typeof window !== "undefined" && /^#t=/.test(window.location.hash) ? "verifying" : "idle"
  );
  useEffect(() => {
    const m = /^#t=([\w-]+)$/.exec(window.location.hash);
    if (!m) {
      if (state === "verifying") setState("failed");
      return;
    }
    history.replaceState(null, "", window.location.pathname + window.location.search);
    accountFetch<{ account: SiteAccountInfo }>("verify", { token: m[1] })
      .then(r => {
        onAccount(r.account);
        setState("idle");
      })
      .catch(() => setState("failed"));
    // Runs once: the token is single-use.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return state;
}

export default function ClientDashboardPage() {
  const t = useTranslations().account;
  const nav = useTranslations().nav;
  const { language } = useLanguage();
  const { account, isLoading, setAccount, logout } = useSiteAccount();
  const [tab, setTab] = useState<(typeof TABS)[number]>("rentals");
  const [authOpen, setAuthOpen] = useState(false);
  const [linkState, setLinkState] = useState<"idle" | "sent" | "error">("idle");
  const fragment = useFragmentLogin(setAccount);

  // A returning customer may have lost the localStorage hint but still hold the cookie: ask once.
  useEffect(() => {
    if (!account && !isLoading && fragment === "idle") {
      accountFetch<{ account: SiteAccountInfo | null }>("me")
        .then(r => r.account && setAccount(r.account))
        .catch(() => undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function resend() {
    if (!account) return;
    try {
      await accountFetch("link", { email: account.email, language });
      setLinkState("sent");
    } catch {
      setLinkState("error");
    }
  }

  let body: React.ReactNode;
  if (fragment === "verifying") {
    body = (
      <PageHero
        variant="photo"
        title={<span role="status">{t.verify.verifying}</span>}
        media={PHOTO}
      />
    );
  } else if (!account) {
    body = (
      <PageHero
        variant="photo"
        title={t.signedOutTitle}
        subtitle={
          fragment === "failed" ? <span role="alert">{t.verify.failed}</span> : t.signedOutBody
        }
        media={PHOTO}
        actions={<PillButton onClick={() => setAuthOpen(true)}>{t.signIn}</PillButton>}
      />
    );
  } else if (!account.emailVerified) {
    body = (
      <PageHero
        variant="photo"
        title={t.verify.title}
        subtitle={
          <span className="[overflow-wrap:anywhere]">
            {t.verify.body.replace("{email}", account.email)}
          </span>
        }
        media={PHOTO}
        actions={
          <>
            <PillButton onClick={resend} disabled={linkState === "sent"}>
              {t.verify.resend}
            </PillButton>
            <button type="button" onClick={() => logout()} className={LOGOUT}>
              {t.logout}
            </button>
            <p aria-live="polite" className="w-full text-sm empty:hidden">
              {linkState === "sent" ? t.verify.sent : linkState === "error" ? t.errGeneric : null}
            </p>
          </>
        }
      />
    );
  } else {
    body = (
      <Tabs.Root
        data-framed-hero=""
        value={tab}
        onValueChange={v => setTab(v as typeof tab)}
        className={cn(FRAMED.section, "pb-4")}
      >
        <div className="mx-auto flex min-h-[calc(100svh-100px-var(--cookie-h,0px))] max-w-[1392px] flex-col gap-3 sm:gap-4 lg:min-h-[max(560px,min(860px,calc(100svh-108px-var(--cookie-h,0px))))]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:flex-nowrap">
            <h1 className="min-w-0 truncate font-heading text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl">
              {t.greeting.replace("{name}", account.firstName)}
            </h1>
            <Tabs.List
              aria-label={nav.myAccount}
              className="relative grid w-full grid-cols-3 rounded-full bg-muted p-[4px] max-md:order-last md:ml-auto md:w-[380px] md:shrink-0 lg:w-[430px]"
            >
              <Pastilla
                indice={TABS.indexOf(tab)}
                total={3}
                margen={4}
                hueco={0}
                className="rounded-full"
              />
              {TABS.map(v => (
                <Tabs.Trigger
                  key={v}
                  value={v}
                  className="relative min-h-[44px] rounded-full px-2 text-[13px] font-medium leading-tight text-muted-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta data-[state=active]:text-foreground sm:text-sm"
                >
                  {t.tabs[v]}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <button type="button" onClick={() => logout()} className={LOGOUT}>
              {t.logout}
            </button>
          </div>
          <Tabs.Content value="rentals" className={PANEL}>
            <RentalsPanel />
          </Tabs.Content>
          <Tabs.Content value="school" className={PANEL}>
            <SisterPanel destination="escuela" />
          </Tabs.Content>
          <Tabs.Content value="club" className={PANEL}>
            <SisterPanel destination="club" />
          </Tabs.Content>
        </div>
      </Tabs.Root>
    );
  }

  return (
    <PageShell
      progress={false}
      seo={
        <SEO
          title={`${nav.myAccount} | Costa Brava Rent a Boat`}
          description={t.signedOutBody}
          robots="noindex, nofollow"
        />
      }
    >
      {body}
      {authOpen && (
        <Suspense fallback={null}>
          <AuthDialog open={authOpen} onOpenChange={setAuthOpen} initialMode="login" />
        </Suspense>
      )}
    </PageShell>
  );
}
