import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslations } from "@/lib/translations";
import { trackEvent } from "@/utils/analytics";

interface LiveInterestIndicatorProps {
  boatId: string;
}

function getOrCreateToken(): string {
  const key = "cbrb_interest_token";
  let token = sessionStorage.getItem(key);
  if (!token) {
    token = crypto.randomUUID();
    sessionStorage.setItem(key, token);
  }
  return token;
}

export function LiveInterestIndicator({ boatId }: LiveInterestIndicatorProps) {
  const [count, setCount] = useState(0);
  const t = useTranslations();
  const trackedRef = useRef(false);
  const tokenRef = useRef<string>("");
  const pingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /** One call does both: it says "still here" and brings back how many are looking. */
  const ping = useCallback(async () => {
    try {
      const res = await fetch(`/api/boats/${boatId}/interest/ping`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: tokenRef.current }),
      });
      if (res.ok) {
        const data = await res.json();
        setCount(data.count ?? 0);
      }
    } catch {
      // Silent fail — non-critical
    }
  }, [boatId]);

  useEffect(() => {
    tokenRef.current = getOrCreateToken();
    trackedRef.current = false;

    const start = () => {
      if (pingIntervalRef.current) return; // already polling
      ping();
      // The server forgets a viewer after 2 minutes.
      pingIntervalRef.current = setInterval(ping, 60_000);
    };

    const stop = () => {
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
        pingIntervalRef.current = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    // Only start if the tab is currently visible. Tabs opened in background
    // (e.g. cmd-click) stay paused until they get focus.
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [boatId, ping]);

  // Track event once per session per boat
  useEffect(() => {
    if (count >= 2 && !trackedRef.current) {
      trackedRef.current = true;
      trackEvent("live_interest_shown", { boat_id: boatId, count });
    }
  }, [count, boatId]);

  if (count < 2) return null;

  const text = (
    t.liveInterest?.viewing ?? "{count} personas mirando este barco ahora mismo"
  ).replace("{count}", String(count));

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-in fade-in duration-300 bg-popular/10 border border-popular/30 rounded-lg px-3 py-2"
    >
      <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        <span className="w-1.5 h-1.5 rounded-full bg-popular animate-pulse" aria-hidden="true" />
        {text}
      </div>
    </div>
  );
}
