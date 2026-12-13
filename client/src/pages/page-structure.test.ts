import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guard against structural drift in the public content pages (see DESIGN.md section 7).
 * Heroes live in `components/page` (PageHero); pages must not hand-roll their own h1 or
 * redefine the kit primitives. Pages with their own deliberate design are allowlisted.
 */
const root = join(__dirname, "..");
const read = (dir: string) =>
  readdirSync(join(root, dir))
    .filter(f => f.endsWith(".tsx"))
    .map(f => ({ file: `${dir}/${f}`, src: readFileSync(join(root, dir, f), "utf8") }));

// Own design on purpose: campaign, article header, shop, booking/account flows, 404, matrix, club.
const OWN_DESIGN = new Set([
  "pages/adios-pedro.tsx",
  "pages/blog-detail.tsx",
  "pages/boat-club.tsx",
  "pages/tienda.tsx",
  "pages/destination-detail.tsx",
  "pages/CancelBookingPage.tsx",
  "pages/ClientDashboardPage.tsx",
  "pages/OnboardingPage.tsx",
  "pages/OccasionMatrixPage.tsx",
  "pages/not-found.tsx",
]);

describe("page structure", () => {
  const pages = read("pages");
  const components = [...read("components"), ...read("components/location")];

  it("pages outside the allowlist have no hand-rolled <h1> (use PageHero)", () => {
    const offenders = pages.filter(p => !OWN_DESIGN.has(p.file) && /<h1[\s>]/.test(p.src));
    expect(offenders.map(p => p.file)).toEqual([]);
  });

  it("the primitives are defined only in components/page", () => {
    const redefined = [...pages, ...components]
      .filter(f => !OWN_DESIGN.has(f.file))
      .filter(f => /^(export )?(function (Rise|Sheet|FaqSheet)\b|const H2 =)/m.test(f.src));
    expect(redefined.map(f => f.file)).toEqual([]);
  });

  it("files that render PageShell have no <main> of their own (the shell owns #main-content)", () => {
    const nested = [...pages, ...components].filter(
      f => /<PageShell[\s>]/.test(f.src) && /<main[\s>]/.test(f.src)
    );
    expect(nested.map(f => f.file)).toEqual([]);
  });

  it("the old kits are gone", () => {
    const stale = [...pages, ...components].filter(f =>
      /from ["'](@\/components\/(page-kit|content-kit|activity-kit)|\.\/location\/LocationKit)["']/.test(
        f.src
      )
    );
    expect(stale.map(f => f.file)).toEqual([]);
  });
});
