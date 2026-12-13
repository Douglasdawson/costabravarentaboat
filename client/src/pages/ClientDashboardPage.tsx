import { Suspense, lazy, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageShell } from "@/components/page";
import { SEO } from "@/components/SEO";
import RentalsPanel from "@/components/account/RentalsPanel";
import SisterPanel from "@/components/account/SisterPanel";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { accountFetch, useSiteAccount, type SiteAccountInfo } from "@/hooks/useSiteAccount";

const AuthDialog = lazy(() => import("@/components/account/AuthDialog"));

const tabClass =
  "min-h-11 shrink-0 rounded-none border-b-2 border-transparent bg-transparent px-0 pb-2 pt-2 text-base font-medium text-muted-foreground shadow-none data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none";

/** Reads the one-time token the access email puts in the URL fragment, then clears it from the address bar. */
function useFragmentLogin(onAccount: (a: SiteAccountInfo) => void) {
  const [state, setState] = useState<"idle" | "verifying" | "failed">(() =>
    typeof window !== "undefined" && /^#t=/.test(window.location.hash) ? "verifying" : "idle",
  );
  useEffect(() => {
    const m = /^#t=([\w-]+)$/.exec(window.location.hash);
    if (!m) {
      if (state === "verifying") setState("failed");
      return;
    }
    history.replaceState(null, "", window.location.pathname + window.location.search);
    accountFetch<{ account: SiteAccountInfo }>("verify", { token: m[1] })
      .then((r) => {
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
  const [authOpen, setAuthOpen] = useState(false);
  const [linkState, setLinkState] = useState<"idle" | "sent" | "error">("idle");
  const fragment = useFragmentLogin(setAccount);

  // A returning customer may have lost the localStorage hint but still hold the cookie: ask once.
  useEffect(() => {
    if (!account && !isLoading && fragment === "idle") {
      accountFetch<{ account: SiteAccountInfo | null }>("me")
        .then((r) => r.account && setAccount(r.account))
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
    body = <p className="text-foreground/80" role="status">{t.verify.verifying}</p>;
  } else if (!account) {
    body = (
      <div className="max-w-xl">
        {fragment === "failed" && <p className="mb-4 text-destructive" role="alert">{t.verify.failed}</p>}
        <h1 className="font-display text-3xl font-semibold md:text-4xl">{t.signedOutTitle}</h1>
        <p className="mt-3 text-foreground/80">{t.signedOutBody}</p>
        <Button className="mt-6" onClick={() => setAuthOpen(true)}>
          {t.signIn}
        </Button>
      </div>
    );
  } else {
    body = (
      <>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="font-display text-3xl font-semibold md:text-4xl">{t.greeting.replace("{name}", account.firstName)}</h1>
          <Button variant="outline" onClick={() => logout()}>
            {t.logout}
          </Button>
        </div>

        {!account.emailVerified ? (
          <section className="mt-10 max-w-xl rounded-2xl border border-border p-6 sm:p-8" aria-labelledby="verify-title">
            <h2 id="verify-title" className="font-display text-xl font-semibold">{t.verify.title}</h2>
            <p className="mt-3 text-foreground/80">{t.verify.body.replace("{email}", account.email)}</p>
            <Button className="mt-5" variant="outline" onClick={resend} disabled={linkState === "sent"}>
              {t.verify.resend}
            </Button>
            <p aria-live="polite" className="mt-3 text-sm text-foreground/80">
              {linkState === "sent" && t.verify.sent}
              {linkState === "error" && t.errGeneric}
            </p>
          </section>
        ) : (
          <Tabs defaultValue="rentals" className="mt-8">
            <TabsList className="h-auto w-full justify-start gap-7 overflow-x-auto rounded-none border-b border-border bg-transparent p-0">
              <TabsTrigger value="rentals" className={tabClass}>{t.tabs.rentals}</TabsTrigger>
              <TabsTrigger value="school" className={tabClass}>{t.tabs.school}</TabsTrigger>
              <TabsTrigger value="club" className={tabClass}>{t.tabs.club}</TabsTrigger>
            </TabsList>
            <TabsContent value="rentals" className="mt-8"><RentalsPanel /></TabsContent>
            <TabsContent value="school" className="mt-8"><SisterPanel destination="escuela" /></TabsContent>
            <TabsContent value="club" className="mt-8"><SisterPanel destination="club" /></TabsContent>
          </Tabs>
        )}
      </>
    );
  }

  return (
    <PageShell
      progress={false}
      seo={<SEO title={`${nav.myAccount} | Costa Brava Rent a Boat`} description={t.signedOutBody} robots="noindex, nofollow" />}
    >
      <div className="mx-auto min-h-[70vh] max-w-3xl px-4 pb-24 pt-28 sm:px-6 md:pt-36">{body}</div>
      {authOpen && (
        <Suspense fallback={null}>
          <AuthDialog open={authOpen} onOpenChange={setAuthOpen} initialMode="login" />
        </Suspense>
      )}
    </PageShell>
  );
}
