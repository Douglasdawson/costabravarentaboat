// Runnable check for the customer-account auth rules (pre-hijack, session revocation).
// Needs a dev server and its Postgres, both LOCAL:
//   DATABASE_URL=postgresql://macbookpro@localhost:5432/<db> BASE_URL=http://localhost:5180 node scripts/check-site-accounts.mjs
import crypto from "node:crypto";
import assert from "node:assert/strict";
import pg from "pg";

const BASE = process.env.BASE_URL ?? "http://localhost:5180";
const DB = process.env.DATABASE_URL ?? "";
if (!/^http:\/\/localhost[:/]/.test(BASE) || !/@localhost[:/]/.test(DB)) {
  console.error("Refusing to run: BASE_URL and DATABASE_URL must both be localhost.");
  process.exit(2);
}
const pool = new pg.Pool({ connectionString: DB });
const sha = (t) => crypto.createHash("sha256").update(t).digest("hex");
const tag = crypto.randomBytes(4).toString("hex");

function client() {
  let cookie = "";
  return async (path, body) => {
    const res = await fetch(`${BASE}/api/account/${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: { "Content-Type": "application/json", Origin: BASE, ...(cookie ? { Cookie: cookie } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const set = res.headers.get("set-cookie");
    if (set) cookie = set.split(";")[0];
    return { status: res.status, body: await res.json().catch(() => ({})) };
  };
}
const signup = (email, password) => ({
  email, password, firstName: "T", lastName: "T", phonePrefix: "+34", phone: "611223344",
  howHeard: "other", acceptTerms: true,
});
async function plantToken(email) {
  const token = crypto.randomBytes(24).toString("base64url");
  await pool.query(
    "update site_accounts set link_token_hash=$1, link_token_expires_at=now()+interval '1 hour' where email=$2",
    [sha(token), email],
  );
  return token;
}

const emails = [];
try {
  // 1. Pre-hijack: attacker registers the victim's address, the real owner verifies elsewhere.
  const victim = `victim-${tag}@example.com`; emails.push(victim);
  const attacker = client();
  assert.equal((await attacker("register", signup(victim, "attackerPass1"))).status, 201);
  assert.ok((await attacker("me")).body.account, "attacker has a session before verification");
  const token = await plantToken(victim);
  const owner = client(); // no cookie: a different browser
  const v = await owner("verify", { token });
  assert.equal(v.status, 200);
  assert.equal(v.body.account.emailVerified, true);
  assert.equal((await attacker("me")).body.account, null, "attacker session revoked");
  assert.equal((await client()("login", { email: victim, password: "attackerPass1" })).status, 401, "attacker password dead");
  assert.ok((await owner("me")).body.account, "owner keeps a working session");
  assert.equal((await owner("verify", { token })).status, 400, "token is single use");
  assert.equal((await client()("register", signup(victim, "other-pass-1"))).status, 409, "verified address cannot be re-registered");
  console.log("ok  pre-hijack blocked");

  // 2. Same browser that registered verifies: password survives.
  const mine = `mine-${tag}@example.com`; emails.push(mine);
  const me = client();
  await me("register", signup(mine, "myOwnPass12"));
  const t2 = await plantToken(mine);
  assert.equal((await me("verify", { token: t2 })).status, 200);
  assert.equal((await client()("login", { email: mine, password: "myOwnPass12" })).status, 200, "own password kept");
  console.log("ok  same-browser verification keeps the password");

  // 3. Unverified address can be re-registered; the earlier registrant loses the session and password.
  const twice = `twice-${tag}@example.com`; emails.push(twice);
  const first = client(); const second = client();
  await first("register", signup(twice, "firstPass123"));
  assert.equal((await second("register", signup(twice, "secondPass12"))).status, 201);
  assert.equal((await first("me")).body.account, null, "first registrant revoked");
  assert.ok((await second("me")).body.account);
  assert.equal((await client()("login", { email: twice, password: "firstPass123" })).status, 401);
  console.log("ok  unverified sign-up is replaceable");
} finally {
  await pool.query("delete from site_accounts where email = any($1)", [emails]);
  await pool.end();
}
console.log("all checks passed");
