// Server-to-server calls to NauticFlow, the CRM. Same key as the /salto single sign-on
// (CLUB_SSO_KEY here = CBRB_SSO_KEY there). Always POST: no email or code ever travels in a URL.

export function isCrmBridgeConfigured(): boolean {
  return !!process.env.CLUB_SSO_URL && !!process.env.CLUB_SSO_KEY;
}

/** Throws when the CRM is not configured or does not answer 200, so no caller mistakes a failure for "empty". */
export async function crmPost<T>(path: string, body: unknown = {}, key = process.env.CLUB_SSO_KEY): Promise<T> {
  const base = process.env.CLUB_SSO_URL;
  if (!base || !key) throw new Error("CRM bridge not configured");
  const res = await fetch(`${base.replace(/\/$/, "")}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new CrmHttpError(res.status, path);
  return (await res.json()) as T;
}

export class CrmHttpError extends Error {
  constructor(readonly status: number, path: string) {
    super(`CRM ${status} on ${path}`);
  }
}
