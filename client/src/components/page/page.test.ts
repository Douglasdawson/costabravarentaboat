import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import * as kit from "./index";

const EXPECTED = [
  // primitives
  "EASE",
  "H2",
  "H3",
  "SHEET",
  "NAVY",
  "NAVY_BG",
  "MUTED_BG",
  "PANEL_ON_NAVY",
  "ON_NAVY_SOFT",
  "TONE_BG",
  "sentences",
  "splitSentences",
  "Rise",
  "Sheet",
  "SheetWrap",
  // faq / cta / hero
  "Fold",
  "FaqItem",
  "FaqList",
  "FaqSheet",
  "CtaSheet",
  "PageHero",
  // blocks
  "CheckPanel",
  "SectionHead",
  "RuledPanel",
  "LeadFacts",
  "LeadText",
  "FactPanel",
  "DefList",
  "StepList",
  "Callout",
  "LinkList",
  "RelatedLinks",
  "PhotoBand",
  "PhotoSheet",
  "Feature",
  "PILL_LINK",
  "PILL_SECONDARY",
  "PILL_ON_NAVY",
  "HERO_SECONDARY",
  "NavyButton",
];

describe("components/page kit", () => {
  it("exports the expected names", () => {
    for (const name of EXPECTED) expect(kit, name).toHaveProperty(name);
  });

  it("splits sentences", () => {
    expect(kit.sentences("A. B. C.")).toHaveLength(3);
    expect(kit.splitSentences("A. B. C.")).toEqual(["A.", ["B.", "C."]]);
  });

  it("defines Rise only under page/ (adapters re-export it)", () => {
    const root = join(__dirname, "..");
    const offenders: string[] = [];
    const walk = (dir: string): void => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) {
          if (full !== __dirname) walk(full);
        } else if (/\.tsx?$/.test(entry) && !/\.test\./.test(entry)) {
          const src = readFileSync(full, "utf8");
          if (/export\s+function\s+Rise\b/.test(src))
            offenders.push(relative(root, full).split(sep).join("/"));
        }
      }
    };
    walk(root);
    expect(offenders).toEqual([]);
  });
});
