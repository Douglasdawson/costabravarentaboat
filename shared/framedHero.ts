/**
 * Classes of the framed hero (client/src/components/page/hero.tsx, variant "framed"), shared with the pre-React paint of
 * the home (buildHomeHeroShell, server/seoInjector.ts): both must draw the same box or the swap jumps.
 */
export const FRAMED = {
  section:
    "bg-background px-[16px] pt-[calc(max(16px,env(safe-area-inset-top))+68px)] sm:pt-[88px] lg:pt-[92px] bajo:!pt-[76px]",
  card: "relative isolate mx-auto flex min-h-[calc(100svh-100px-var(--cookie-h,0px))] w-full max-w-[1392px] flex-col items-center overflow-hidden rounded-[24px] bg-cielo p-[12px] text-primary dark:text-foreground transition-[min-height] duration-500 ease-out-expo motion-reduce:transition-none partido:min-h-[max(560px,min(860px,calc(100svh-116px-var(--cookie-h,0px))))] partido:items-start partido:p-[clamp(32px,4.4vw,64px)] bajo:!min-h-[calc(100svh-88px)] bajo:!p-[clamp(12px,calc(100svh_-_364px),20px)]",
  media: "absolute inset-0 -z-10 partido:left-[36%]",
  zoom: "absolute inset-0 transition-transform [transition-duration:1200ms] ease-out motion-reduce:transition-none [&_img]:absolute [&_img]:inset-x-0 [&_img]:-top-[9%] [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-[50%_75%] partido:origin-left partido:[&_img]:top-0 partido:[&_img]:object-[50%_64%]",
  scrim:
    "absolute inset-x-0 bottom-0 h-[32svh] bg-gradient-to-t from-cielo from-35% to-transparent partido:inset-y-0 partido:-left-[2px] partido:right-auto partido:h-full partido:w-[62%] partido:bg-gradient-to-r partido:from-[1%] partido:via-cielo/85 partido:via-40%",
  copy: "velo-heroe relative flex w-full flex-col items-center pt-[clamp(6px,calc(4svh_-_12px),20px)] text-center partido:items-start partido:pt-0 partido:text-left",
  h1: "mb-[clamp(12px,calc(100svh_-_536px),20px)] font-heading font-semibold leading-[1.05] tracking-[-0.025em] text-balance partido:mb-[24px] bajo:!mb-[8px]",
  subtitle:
    "max-w-[26em] text-balance text-[length:calc(clamp(14px,4.2vw,20px)_-_1px)] leading-snug partido:max-w-[20em] partido:text-[length:clamp(18px,1.5vw,22px)] bajo:!text-[15px] bajo:max-[600px]:hidden",
} as const;

/** The home's own photo and scale on top of FRAMED. */
export const HOME_HERO = {
  /* Two columns: the box starts further left and its veil is short, so the diver is seen whole, right of the button. */
  media: "partido:left-[28%]",
  scrim: "partido:w-[25%] partido:via-cielo/75 partido:via-40%",
  img: "dark:brightness-[0.55] md:portrait:!object-[70%_75%] partido:[@media(min-height:501px)]:!object-[30%_100%] bajo:!object-[50%_72%]",
  /* The leading goes last: tailwind-merge drops one that comes before a font size. */
  h1: "text-[length:min(calc((100vw_-_56px)_/_var(--h1-em)),40px)] sm:text-[length:48px] sm:max-w-[14em] partido:!max-w-[13.5em] partido:!text-[length:clamp(34px,3.7vw,56px)] bajo:!text-[length:3.3vw] leading-[1.05]",
} as const;

/** Width in em of the phone headline's longest line (it never wraps): Cyrillic letters are wider. */
export const homeTitleEm = (titleShort = "") =>
  Math.max(
    ...titleShort.split("\n").map(l => l.length * (/[а-яё]/i.test(l) ? 0.6 : 0.52)),
    8
  ).toFixed(1);

/** "Boat Club" is a name: it never breaks across two lines. */
export const keepBoatClub = (text: string) => text.replace(/Boat Club/g, "Boat\u00a0Club");
