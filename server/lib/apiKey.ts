import crypto from "crypto";

/** Constant-time check of a shared secret. An unset secret never matches. */
export function apiKeyMatches(provided: unknown, configured: string | undefined): boolean {
  if (!configured || typeof provided !== "string") return false;
  const a = crypto.createHash("sha256").update(provided).digest();
  const b = crypto.createHash("sha256").update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}
