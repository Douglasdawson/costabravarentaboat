import { useQuery, useQueryClient } from "@tanstack/react-query";

export interface SiteAccountInfo {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  emailVerified: boolean;
}

export class AccountApiError extends Error {
  constructor(public status: number, public code?: string) {
    super(`account api ${status}`);
  }
}

/** JSON call to /api/account/*. Throws AccountApiError carrying the status and server `code`. */
export async function accountFetch<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api/account/${path}`, {
    method: body === undefined ? "GET" : "POST",
    credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new AccountApiError(res.status, (data as { code?: string }).code);
  return data as T;
}

export const ACCOUNT_QUERY_KEY = ["account", "me"] as const;

// The session cookie is httpOnly, so JS cannot tell whether one exists. A localStorage hint lets
// anonymous visitors (almost everyone) skip the /me request on every page view.
const HINT = "cbrb_account";
const hasHint = () => {
  try {
    return localStorage.getItem(HINT) === "1";
  } catch {
    return false;
  }
};
const setHint = (on: boolean) => {
  try {
    if (on) localStorage.setItem(HINT, "1");
    else localStorage.removeItem(HINT);
  } catch {
    /* private mode: no hint, the panel page still checks the session itself */
  }
};

/** Current site account (null when signed out). The query runs on every public page, so keep it cheap. */
export function useSiteAccount() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ACCOUNT_QUERY_KEY,
    queryFn: async () => {
      const r = await accountFetch<{ account: SiteAccountInfo | null }>("me");
      if (!r.account) setHint(false);
      return r;
    },
    enabled: hasHint(),
    staleTime: 60_000,
    retry: false,
  });
  return {
    account: data?.account ?? null,
    isLoading,
    setAccount: (account: SiteAccountInfo | null) => {
      setHint(!!account);
      qc.setQueryData(ACCOUNT_QUERY_KEY, { account });
    },
    refresh: () => qc.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEY }),
    async logout() {
      await accountFetch("logout", {});
      setHint(false);
      qc.setQueryData(ACCOUNT_QUERY_KEY, { account: null });
      qc.removeQueries({ queryKey: ["account", "rentals"] });
    },
  };
}
