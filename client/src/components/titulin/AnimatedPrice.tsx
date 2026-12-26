import { useEffect, useRef, useState } from "react";
import { eur } from "./eur";

/**
 * A price that counts from the previous figure to the new one when the days switch changes (ease-out, 0.7 s). Whole
 * euros while it runs; at rest, and for screen readers, `text` as is. Still with reduced motion and on first paint.
 */
export function AnimatedPrice({
  value: target,
  text,
  lang,
}: {
  value: number;
  text: string;
  lang: string;
}) {
  const [shown, setShown] = useState(target);
  const [running, setRunning] = useState(false);
  const from = useRef(target);

  useEffect(() => {
    if (from.current === target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setShown(target);
      setRunning(false);
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    setRunning(true);
    const tick = (now: number) => {
      const k = Math.min((now - t0) / 700, 1);
      const v = start + (target - start) * (1 - Math.pow(1 - k, 3));
      from.current = v;
      setShown(Math.round(v));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        from.current = target;
        setRunning(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <>
      <span aria-hidden="true">{running ? eur(lang, shown) : text}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}
