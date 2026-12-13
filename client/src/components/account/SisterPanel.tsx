import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { AccountApiError, accountFetch } from "@/hooks/useSiteAccount";

type Destination = "escuela" | "club";

/** Card-less section that hands the customer over to a sister panel (school or Boat Club) already signed in. */
export default function SisterPanel({ destination }: { destination: Destination }) {
  const t = useTranslations().account.sister;
  const { localizedPath } = useLanguage();
  const [state, setState] = useState<"idle" | "opening" | "none" | "unavailable" | "error">("idle");
  const isSchool = destination === "escuela";

  async function open() {
    setState("opening");
    try {
      const r = await accountFetch<{ found: boolean; url?: string }>("salto", { destino: destination });
      if (r.found && r.url) {
        window.location.assign(r.url);
        return;
      }
      setState("none");
    } catch (err) {
      setState(err instanceof AccountApiError && err.status === 503 ? "unavailable" : "error");
    }
  }

  const message = { none: isSchool ? t.schoolNone : t.clubNone, unavailable: t.unavailable, error: t.error } as const;

  return (
    <section className="max-w-xl rounded-2xl border border-border p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold">{isSchool ? t.schoolTitle : t.clubTitle}</h2>
      <p className="mt-3 text-foreground/80">{isSchool ? t.schoolBody : t.clubBody}</p>
      <Button className="mt-6" disabled={state === "opening"} onClick={open}>
        {state === "opening" ? t.opening : isSchool ? t.schoolCta : t.clubCta}
      </Button>
      <div aria-live="polite">
        {state !== "idle" && state !== "opening" && (
          <p className="mt-4 text-sm text-foreground/80">{message[state]}</p>
        )}
        {state === "none" && (
          <Link
            href={localizedPath(isSchool ? "navigationLicense" : "boatClub")}
            className="mt-2 inline-block text-sm font-medium text-foreground underline underline-offset-2"
          >
            {isSchool ? t.schoolMore : t.clubMore}
          </Link>
        )}
      </div>
    </section>
  );
}
