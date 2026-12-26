import { useState } from "react";
import { Link } from "wouter";
import { PillButton } from "@/components/ui/pill-button";
import { Scene, SCENE_TITLE } from "./kit";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { AccountApiError, accountFetch } from "@/hooks/useSiteAccount";

type Destination = "escuela" | "club";

/** Card that hands the customer over to a sister panel (school or Boat Club) already signed in. */
export default function SisterPanel({ destination }: { destination: Destination }) {
  const t = useTranslations().account.sister;
  const { localizedPath } = useLanguage();
  const [state, setState] = useState<"idle" | "opening" | "none" | "unavailable" | "error">("idle");
  const isSchool = destination === "escuela";

  async function open() {
    setState("opening");
    try {
      const r = await accountFetch<{ found: boolean; url?: string }>("salto", {
        destino: destination,
      });
      if (r.found && r.url) {
        window.location.assign(r.url);
        return;
      }
      setState("none");
    } catch (err) {
      setState(err instanceof AccountApiError && err.status === 503 ? "unavailable" : "error");
    }
  }

  const message = {
    none: isSchool ? t.schoolNone : t.clubNone,
    unavailable: t.unavailable,
    error: t.error,
  } as const;

  return (
    <Scene
      phonePhoto
      className="grow"
      photo={
        isSchool
          ? "/images/sesion/barco-puerto-de-blanes.webp"
          : "/images/sesion/atardecer-barco-castillo-blanes.webp"
      }
      photoClassName={isSchool ? "object-[82%_50%]" : undefined}
      actions={
        <>
          <PillButton
            disabled={state === "opening"}
            onClick={open}
            className="max-sm:max-w-none sm:w-full"
          >
            {state === "opening" ? t.opening : isSchool ? t.schoolCta : t.clubCta}
          </PillButton>
          <div aria-live="polite" className="text-sm leading-snug">
            {state !== "idle" && state !== "opening" && (
              <p className="mt-3 text-pretty">{message[state]}</p>
            )}
            {state === "none" && (
              <Link
                href={localizedPath(isSchool ? "navigationLicense" : "boatClub")}
                className="inline-flex min-h-[44px] items-center font-medium underline underline-offset-4"
              >
                {isSchool ? t.schoolMore : t.clubMore}
              </Link>
            )}
          </div>
        </>
      }
    >
      <h2 className={SCENE_TITLE}>{isSchool ? t.schoolTitle : t.clubTitle}</h2>
      <p className="mt-3 max-w-[34ch] text-pretty leading-snug sm:leading-relaxed">
        {isSchool ? t.schoolBody : t.clubBody}
      </p>
    </Scene>
  );
}
