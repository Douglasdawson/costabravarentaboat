import { cn } from "@/lib/utils";

interface BookingProgressBarProps {
  currentStep: number;
  stepLabels: string[];
  /** Word between the numbers: "1 de 6". */
  of: string;
  onGoToStep: (step: number) => void;
  /** Step that was skipped (the boat, when it came chosen): it cannot be gone back to from here. */
  lockedStep?: number;
}

/** "1 de 6 · Cuándo" over one bar per step. The finished ones take you back to that step. */
export default function BookingProgressBar({
  currentStep,
  stepLabels,
  of,
  onGoToStep,
  lockedStep,
}: BookingProgressBarProps) {
  return (
    <nav aria-label={stepLabels[currentStep - 1]} className="w-full">
      <p className="truncate text-sm" aria-hidden="true">
        <span className="font-semibold tabular-nums text-foreground">
          {currentStep} {of} {stepLabels.length}
        </span>
        <span className="text-muted-foreground"> · {stepLabels[currentStep - 1]}</span>
      </p>
      <ol className="flex gap-1.5">
        {stepLabels.map((label, i) => {
          const step = i + 1;
          const done = step < currentStep && step !== lockedStep;
          const bar = (
            <span className="block h-[5px] w-full overflow-hidden rounded-full bg-foreground/[0.14]">
              <span
                className={cn(
                  "block h-full origin-left rounded-full bg-cta transition-transform duration-500 ease-out motion-reduce:transition-none",
                  step <= currentStep ? "scale-x-100" : "scale-x-0"
                )}
              />
            </span>
          );
          return (
            <li
              key={step}
              className="flex-1"
              aria-current={step === currentStep ? "step" : undefined}
            >
              {done ? (
                <button
                  type="button"
                  onClick={() => onGoToStep(step)}
                  aria-label={`${step}. ${label}`}
                  title={label}
                  className="flex h-6 w-full items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta"
                >
                  {bar}
                </button>
              ) : (
                <span className="flex h-6 items-center">
                  <span className="sr-only">
                    {step}. {label}
                  </span>
                  {bar}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
