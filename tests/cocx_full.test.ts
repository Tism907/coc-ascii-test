import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildLibrary } from "../src/scenes/library";
import { createGame } from "../src/game";
import { openScene } from "../src/scenes/runner";

// The whole CoCX scene tree ripped by tools/rip_cocx_all.py. Not in the playable bundle yet.
const dir = join(__dirname, "..", "content", "rippa", "cocx_full");
const files: Record<string, string> = {};
for (const f of readdirSync(dir)) {
  if (!f.endsWith(".md") || f.startsWith("_")) continue; // skip _index.md and other non-scene packs
  files[join(dir, f)] = readFileSync(join(dir, f), "utf8");
}
const full = buildLibrary(files);

describe("CoCX full rip", () => {
  it("parses every pack", () => {
    expect(full.errors.slice(0, 5)).toEqual([]);
    expect(full.scenes.size).toBeGreaterThan(10000);
  });

  it("has no choices pointing at missing scenes", () => {
    const missing: string[] = [];
    for (const s of full.scenes.values()) {
      for (const c of s.choices) if (!c.goto.startsWith("@") && !full.scenes.has(c.goto)) missing.push(`${s.id} -> ${c.goto}`);
      if (s.next && !s.next.startsWith("@") && !full.scenes.has(s.next)) missing.push(`${s.id} next ${s.next}`);
    }
    expect(missing.slice(0, 10)).toEqual([]);
  });

  it("opens a sample of scenes without throwing", () => {
    const ids = [...full.scenes.keys()];
    const step = Math.max(1, 1);
    const failed: string[] = [];
    for (let i = 0; i < ids.length; i += step) {
      const { state, rng } = createGame();
      try {
        openScene(state, rng, ids[i], full);
      } catch (e) {
        failed.push(`${ids[i]}: ${e instanceof Error ? e.message : e}`);
      }
    }
    expect(failed.slice(0, 10)).toEqual([]);
  });
});

import { HELPERS, PERKS, playerPerks } from "../src/scenes/cocx_data";
import { parseExpr } from "../src/scenes/expr";

describe("CoCX perks", () => {
  it("every perk a scene checks or grants is in PerkLib", () => {
    const used = new Set<string>();
    for (const text of Object.values(files)) {
      for (const m of text.matchAll(/perk\.([A-Z]\w*)/g)) used.add(m[1]);
      for (const m of text.matchAll(/createPerk\("([^"]+)"/g)) used.add(m[1]);
    }
    for (const h of Object.values(HELPERS)) for (const m of h.expr.matchAll(/perk\.([A-Za-z_]\w*)/g)) used.add(m[1]);
    const missing = [...used].filter((k) => !(k in PERKS));
    expect(used.size).toBeGreaterThan(300);
    expect(missing).toEqual([]);
  });

  it("createPerk grants the perk with its PerkLib name and values", () => {
    const { state, rng } = createGame();
    const lib = buildLibrary({
      "t.md": `---\nid: "t"\nnpc: "t"\nchoices: []\n---\nHi[do fx createPerk("HistoryWhore", 0.15, 0, 0, 0)]`,
    });
    openScene(state, rng, "t", lib);
    const perks = playerPerks(state);
    expect(perks.map((p) => p.name)).toEqual([PERKS.HistoryWhore.name]);
    expect(perks[0].desc.length).toBeGreaterThan(5);
    expect(state.flags["perkv.HistoryWhore.1"]).toBe(0.15);
  });
});

describe("CoCX value helpers", () => {
  it("every helper expression parses", () => {
    const bad: string[] = [];
    for (const [id, h] of Object.entries(HELPERS)) {
      try {
        parseExpr(h.expr);
      } catch (e) {
        bad.push(`${id}: ${e instanceof Error ? e.message : e}`);
      }
    }
    expect(Object.keys(HELPERS).length).toBeGreaterThan(300);
    expect(bad.slice(0, 5)).toEqual([]);
  });

  it("binds params and reads flags (Katherine isAt)", () => {
    const { state, rng } = createGame();
    state.flags.KATHERINE_LOCATION = 3;
    const lib = buildLibrary({
      "t.md": `---\nid: "t"\nnpc: "t"\nchoices: []\n---\n[if (fn("katherine.isAt", 3))]home[else]away[/if] [if (fn("katherine.isAt", 1))]bar[else]notbar[/if]`,
    });
    openScene(state, rng, "t", lib);
    expect(state.scene?.text).toContain("home notbar");
  });
});
