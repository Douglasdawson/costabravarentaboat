import { Link } from "wouter";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { PillButton } from "@/components/ui/pill-button";
import { ON_NAVY_SOFT, Sheet } from "@/components/page";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { escolaNauticaHandoff } from "@shared/escolaNauticaLinks";

/**
 * Home (v2): the titulín pitch as ONE navy band: title, one sentence, one action, one line about
 * the school. The chips, the course rail (still exported below for /licencia-navegacion), the
 * WhatsApp button and the dated licence-free note are gone. Sells what we arrange TODAY (the one-day course at an
 * authorised school near Blanes, combined with the first rental). Escola Nàutica
 * Blanes only appears through escolaNauticaHandoff(), whose copy is future tense
 * with a waiting list and is policed by shared/escolaNauticaLinks.test.ts:
 * never write the school's status, dates or prices here by hand.
 */
interface CourseStep {
  title: string;
  description: string;
}

/**
 * One step of the course rail, driven by the scroll progress of the whole list (0..1), never by a timed
 * reveal: nothing can stay hidden, the text is only dimmed until the thread reaches it. The thread fills
 * down to each node, the node disc springs in (small overshoot), the number swaps to dark on the light disc.
 */
function CourseStepItem({
  step,
  index,
  total,
  progress,
}: {
  step: CourseStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const span = 0.9 / Math.max(total - 1, 1);
  const a = index * span; // progress at which this node starts to light
  const b = a + 0.06;
  const next = (index + 1) * span; // where the thread reaches the next node

  const disc = useSpring(useTransform(progress, [a, b], [0, 1]), {
    stiffness: 320,
    damping: 17,
    mass: 0.7,
  });
  const numLight = useTransform(progress, [a, b], [1, 0]);
  const numDark = useTransform(progress, [a, b], [0, 1]);
  const textOpacity = useTransform(progress, [a, a + 0.1], [0.4, 1]);
  const textY = useTransform(progress, [a, a + 0.1], [8, 0]);
  const thread = useTransform(progress, [b, next], [0, 1]);

  return (
    <li className="relative pb-10 pl-16 last:pb-0">
      {index < total - 1 && (
        <>
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-[19px] top-12 w-px bg-primary-foreground/20"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: thread }}
            className="absolute bottom-1 left-[19px] top-12 w-px origin-top bg-primary-foreground"
          />
        </>
      )}
      <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/40 font-heading text-base font-semibold">
        <motion.span
          aria-hidden="true"
          style={{ scale: disc }}
          className="absolute -inset-px rounded-full bg-primary-foreground"
        />
        <motion.span style={{ opacity: numLight }} className="relative text-primary-foreground/70">
          {index + 1}
        </motion.span>
        <motion.span
          aria-hidden="true"
          style={{ opacity: numDark }}
          className="absolute text-primary dark:text-chart-1"
        >
          {index + 1}
        </motion.span>
      </span>
      <motion.div style={{ opacity: textOpacity, y: textY }}>
        <h3 className="font-heading text-xl font-semibold leading-tight lg:text-2xl">
          {step.title}
        </h3>
        <p className="mt-2 max-w-md text-base leading-relaxed text-primary-foreground/85 text-pretty">
          {step.description}
        </p>
      </motion.div>
    </li>
  );
}

export function CourseRail({ steps }: { steps: CourseStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const lit = useMotionValue(1); // reduced motion: everything already lit, static
  const progress = reduce ? lit : smooth;

  return (
    <ol ref={ref}>
      {steps.map((step, i) => (
        <CourseStepItem
          key={step.title}
          step={step}
          index={i}
          total={steps.length}
          progress={progress}
        />
      ))}
    </ol>
  );
}

export default function TitulinSection() {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const s = t.titulinSection;
  const school = escolaNauticaHandoff(language, "home");

  return (
    <Sheet
      tone="navy"
      next="background"
      id="titulin"
      aria-labelledby="titulin-title"
      containerClassName="max-w-3xl text-center"
      contained
    >
      <h2
        id="titulin-title"
        className="font-heading text-h2 font-semibold leading-[1.08] tracking-tight text-balance lg:text-[length:calc(clamp(2.25rem,3.2vw,3rem)_-_var(--fs-cut))]"
      >
        {s.title}
      </h2>
      <p
        className={`mx-auto mt-5 max-w-xl text-base text-pretty sm:text-lg lg:max-w-3xl ${ON_NAVY_SOFT}`}
      >
        {s.subtitle}
      </p>

      <div className="mt-9 flex justify-center">
        <PillButton
          tone="light"
          as={Link}
          href={localizedPath("navigationLicense")}
          data-testid="button-titulin-page"
        >
          {s.ctaPrimary}
        </PillButton>
      </div>

      {/* The school stays one quiet line: its copy is future tense and policed by
          escolaNauticaLinks.test.ts; never hand-write status, dates or prices here. */}
      {school && (
        <p className={`mt-8 text-sm ${ON_NAVY_SOFT}`}>
          {school.title}.{" "}
          <a
            href={school.url}
            target="_blank"
            rel="noopener"
            className="inline-block py-3 -my-3 font-medium text-primary-foreground underline underline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground dark:text-foreground"
            data-testid="link-titulin-school"
          >
            {school.cta}
          </a>
        </p>
      )}
    </Sheet>
  );
}
