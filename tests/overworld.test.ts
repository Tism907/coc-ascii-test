import { describe, expect, it } from "vitest";
import "../src/battle";
import {
  beginMapEncounter,
  createGame,
  maybeCampSleepInvasion,
  searchHere,
  tileAt,
  tryMove,
} from "../src/game";
import { canCampRest } from "../src/camp-rest";
import { depositCamp } from "../src/camp-site";
import { SeededRng } from "../src/rng";
import { library } from "../src/scenes/library";
import {
  FOOTPRINTS,
  LINKS,
  PORTAL_TILE,
  SPAWN_TILE,
  WORLD_H,
  WORLD_W,
  ZONES,
  ZONE_LIST,
  rectsOverlap,
  surfaceTiles,
  zoneAt,
} from "../src/world-data";
import { encounterChanceAt, isAtCamp, pickEncounter, resettleStaleOverworld, syncZone } from "../src/world";
import { worldTile } from "../src/world-tiles";

function standIn(id: keyof typeof ZONES): { x: number; y: number } {
  const z = ZONES[id];
  for (let r = 0; r < 48; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const x = z.cx + dx;
        const y = z.cy + dy;
        if (zoneAt(x, y)?.id !== id) continue;
        const tile = worldTile(x, y);
        if (tile === "floor" || tile === "grass") return { x, y };
      }
    }
  }
  return { x: z.cx, y: z.cy };
}

function walkableCrossing(from: keyof typeof ZONES, to: keyof typeof ZONES) {
  const a = ZONES[from];
  const b = ZONES[to];
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  const steps = Math.ceil(Math.hypot(dx, dy) || 1);
  const dirs = [
    { x: 0, y: -1, dir: "N" as const },
    { x: 1, y: 0, dir: "E" as const },
    { x: 0, y: 1, dir: "S" as const },
    { x: -1, y: 0, dir: "W" as const },
  ];
  for (let i = 0; i <= steps; i++) {
    const x = Math.round(a.cx + (dx * i) / steps);
    const y = Math.round(a.cy + (dy * i) / steps);
    for (const step of dirs) {
      const nx = x + step.x;
      const ny = y + step.y;
      if (zoneAt(x, y)?.id !== from || zoneAt(nx, ny)?.id !== to) continue;
      const tile = worldTile(nx, ny);
      if (tile === "floor" || tile === "grass" || tile === "water") return { x, y, dir: step.dir };
    }
  }
  return null;
}

function insideCircle(zone: (typeof ZONES)[keyof typeof ZONES], x: number, y: number): boolean {
  const dx = x - zone.cx;
  const dy = y - zone.cy;
  return dx * dx + dy * dy <= zone.r * zone.r;
}

describe("v3 surface land", () => {
  it("is the 15,200×6,160 box with 29 surface zones and the v2 tile total", () => {
    expect(WORLD_W).toBe(15200);
    expect(WORLD_H).toBe(6160);
    expect(ZONE_LIST).toHaveLength(29);
    expect(surfaceTiles()).toBe(45_808_000);
    expect(ZONES.LM.w).toBe(1600);
    expect(ZONES.LM.h).toBe(840);
    expect(ZONES.BI.levelInferred).toBe(true);
    expect(ZONES.DS.levelInferred).toBe(true);
  });

  it("overlaps the 17 outskirts and keeps long lines as corridors", () => {
    const transitions = LINKS.filter((l) => l.kind === "open" || l.kind === "level");
    const longs = LINKS.filter((l) => l.kind === "long" || l.kind === "boat");
    expect(transitions).toHaveLength(17);
    expect(longs.length).toBeGreaterThan(0);
    for (const link of transitions) {
      const a = ZONES[link.from];
      const b = ZONES[link.to];
      const d = Math.hypot(a.cx - b.cx, a.cy - b.cy);
      expect(d, `${link.from}->${link.to}`).toBeLessThan(a.r + b.r);
    }
    for (const link of longs) {
      const a = ZONES[link.from];
      const b = ZONES[link.to];
      const d = Math.hypot(a.cx - b.cx, a.cy - b.cy);
      expect(d, `${link.from}->${link.to}`).toBeGreaterThan(a.r + b.r);
    }
    const portalForest = Math.hypot(ZONES.P.cx - ZONES.FO.cx, ZONES.P.cy - ZONES.FO.cy);
    expect(portalForest).toBeGreaterThan(ZONES.P.r + ZONES.FO.r);
    expect(zoneAt(SPAWN_TILE.x, SPAWN_TILE.y)?.id).toBe("P");
    expect(insideCircle(ZONES.P, SPAWN_TILE.x, SPAWN_TILE.y)).toBe(true);
  });

  it("fits v3 footprints inside their zones, and Low Mountains fill is 18.8%", () => {
    const tiles = FOOTPRINTS.filter((f) => !f.nestedIn).reduce((s, f) => s + f.w * f.h, 0);
    expect(tiles).toBe(2_345_200);
    for (const f of FOOTPRINTS) {
      const z = ZONES[f.zone];
      expect(insideCircle(z, f.x, f.y), f.id).toBe(true);
      expect(insideCircle(z, f.x + f.w - 1, f.y), f.id).toBe(true);
      expect(insideCircle(z, f.x, f.y + f.h - 1), f.id).toBe(true);
      expect(insideCircle(z, f.x + f.w - 1, f.y + f.h - 1), f.id).toBe(true);
    }
    const visible = FOOTPRINTS.filter((f) => !f.nestedIn);
    for (let i = 0; i < visible.length; i++) {
      for (let j = i + 1; j < visible.length; j++) {
        expect(rectsOverlap(visible[i]!, visible[j]!), `${visible[i]!.id}/${visible[j]!.id}`).toBe(false);
      }
    }
    const lm = FOOTPRINTS.filter((f) => f.zone === "LM").reduce((s, f) => s + f.w * f.h, 0);
    expect(lm / (ZONES.LM.w * ZONES.LM.h)).toBeCloseTo(0.1884, 3);
    expect(FOOTPRINTS.find((f) => f.id === "whitney")!.sizeProvisional).toBe(false);
    expect(FOOTPRINTS.find((f) => f.id === "hexindao")!.sizeProvisional).toBe(false);
    expect(FOOTPRINTS.find((f) => f.id === "hexindao")!.provisional).toBe(true);
    expect(FOOTPRINTS.find((f) => f.id === "amily")!.provisional).toBe(true);
    expect(FOOTPRINTS.find((f) => f.id === "goblin-city")!.sizeProvisional).toBe(true);
    const rope = LINKS.find((l) => l.from === "CV" && l.to === "DC")!;
    expect(rope.gear).toBe("rope and a light");
    expect(rope.gearProvisional).toBe(true);
  });

  it("starts beside the portal, with no camp and no encounters", () => {
    const { state } = createGame({ openingLog: false, rng: new SeededRng(1) });
    expect(state.flags["world.map"]).toBe("overworld");
    expect(state.width).toBe(WORLD_W);
    expect(state.height).toBe(WORLD_H);
    expect(state.player).toEqual(SPAWN_TILE);
    expect(state.camp).toBeNull();
    expect(worldTile(PORTAL_TILE.x, PORTAL_TILE.y)).toBe("portal");
    expect(tileAt(state, PORTAL_TILE.x, PORTAL_TILE.y)).toBe("portal");
    expect(isAtCamp(state)).toBe(false);
    expect(encounterChanceAt(state)).toBe(0);
    expect(state.flags["discovered.P"]).toBe(true);
    expect(state.flags["discovered.FO"]).toBeUndefined();
  });

  it("walks the forest outskirts and stops at inner forest until level 3", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(1) });
    const intoInner = walkableCrossing("FO", "FI")!;
    expect(intoInner).toBeTruthy();
    state.player = { x: intoInner.x, y: intoInner.y };
    state.stats.level = 1;
    const blocked = tryMove(state, rng, intoInner.dir);
    expect(blocked.ok).toBe(false);
    expect(state.player).toEqual({ x: intoInner.x, y: intoInner.y });
    expect(state.minuteOfDay).toBe(18 * 60);
    expect(state.log.some((l) => /level 3/i.test(l.text))).toBe(true);

    state.stats.level = 3;
    const opened = tryMove(state, rng, intoInner.dir);
    expect(opened.ok).toBe(true);
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("FI");
    expect(state.flags["discovered.FI"]).toBe(true);
  });

  it("lets a level-10 player into the inner desert without the proposal waterskin", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(1) });
    const step = walkableCrossing("DO", "DI")!;
    state.player = { x: step.x, y: step.y };
    state.stats.level = 10;
    expect(tryMove(state, rng, step.dir).ok).toBe(true);
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("DI");
  });

  it("blocks a long line until its gear flag is set, and the ship opens the deep sea", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(1) });
    const pass = walkableCrossing("HL", "TU")!;
    expect(pass).toBeTruthy();
    state.player = { x: pass.x, y: pass.y };
    state.stats.level = 35;
    const gated = tryMove(state, rng, pass.dir);
    expect(gated.ok).toBe(false);
    expect(state.player).toEqual({ x: pass.x, y: pass.y });
    expect(state.log.some((l) => l.text === "This pass is gated.")).toBe(true);

    state.flags["gear.HL-TU"] = true;
    expect(tryMove(state, rng, pass.dir).ok).toBe(true);
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("TU");

    const sea = walkableCrossing("OC", "DS")!;
    state.player = { x: sea.x, y: sea.y };
    state.stats.level = 45;
    expect(tryMove(state, rng, sea.dir).ok).toBe(false);
    state.flags["ship"] = true;
    expect(tryMove(state, rng, sea.dir).ok).toBe(true);
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("DS");
  });

  it("forest Search can still open an imp scene", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(1) });
    state.player = standIn("FO");
    syncZone(state);
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("FO");
    expect(encounterChanceAt(state)).toBeGreaterThan(0);
    const scenes = new Set(
      ZONE_LIST.flatMap((z) => z.encounters.map((e) => e.scene).filter(Boolean)),
    );
    scenes.add("imp_gangabanga_explosions");
    for (const id of [
      "imp_lord_encounter",
      "imp_warlord_encounter",
      "imp_overlord_encounter",
      "imp_pack_encounter",
      "imp_gangabanga_explosions",
    ]) {
      expect(scenes.has(id)).toBe(true);
      expect(library.scenes.has(id)).toBe(true);
    }
    const lord = ZONES.FO.encounters.find((e) => e.id === "imp_lord")!;
    expect(beginMapEncounter(state, rng, lord)).toBe(true);
    expect(state.battle).not.toBeNull();
    expect(state.battle!.enemyKind).toBe("ImpLord");
  });

  it("deposits the camp on the land and moves it without a recall", () => {
    const { state } = createGame({ openingLog: false });
    expect(canCampRest(state)).toBe(false);
    expect(depositCamp(state)).toBe(true);
    const tent = state.camp!.tent;
    const fire = state.camp!.fire;
    expect(tileAt(state, tent.x, tent.y)).toBe("tent");
    expect(tileAt(state, fire.x, fire.y)).toBe("fire");
    expect(canCampRest(state)).toBe(true);

    const away = standIn("FO");
    state.player = away;
    syncZone(state);
    expect(canCampRest(state)).toBe(false);
    expect(tileAt(state, tent.x, tent.y)).toBe("tent");

    expect(depositCamp(state)).toBe(true);
    expect(tileAt(state, tent.x, tent.y)).not.toBe("tent");
    expect(tileAt(state, state.camp!.tent.x, state.camp!.tent.y)).toBe("tent");
    expect(canCampRest(state)).toBe(true);
  });

  it("camp Search still opens the Imp Gang scene", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(3) });
    expect(depositCamp(state)).toBe(true);
    expect(searchHere(state, rng)).toBe(true);
    expect(state.battle != null || state.scene?.id === "imp_gangabanga_explosions").toBe(true);
  });

  it("forced sleep invasion opens the Imp Gang scene", () => {
    const { state } = createGame({ openingLog: false });
    const always = {
      next: () => 0,
      int: () => 0,
      intInclusive: (min: number) => min,
      pick: <T,>(items: T[]) => items[0]!,
    };
    expect(depositCamp(state)).toBe(true);
    expect(maybeCampSleepInvasion(state, always)).toBe(true);
    expect(state.battle != null || state.scene != null).toBe(true);
  });

  it("an old 128-map save is put back at the portal", () => {
    const { state } = createGame({ openingLog: false });
    state.width = 128;
    state.height = 64;
    state.player = { x: 64, y: 32 };
    state.tiles = [["rock"]];
    state.camp = {
      stand: { x: 64, y: 32 },
      tent: { x: 63, y: 32 },
      fire: { x: 65, y: 32 },
      underTent: "floor",
      underFire: "floor",
    };
    expect(resettleStaleOverworld(state)).toBe(true);
    expect(state.player).toEqual(SPAWN_TILE);
    expect(state.width).toBe(WORLD_W);
    expect(state.height).toBe(WORLD_H);
    expect(state.tiles).toEqual([]);
    expect(state.camp).toBeNull();
    expect(zoneAt(state.player.x, state.player.y)?.id).toBe("P");
    expect(worldTile(state.player.x, state.player.y)).not.toBe("rock");

    const kept = createGame({ openingLog: false }).state;
    const spot = standIn("FO");
    kept.player = spot;
    expect(resettleStaleOverworld(kept)).toBe(false);
    expect(kept.player).toEqual(spot);
  });

  it("a walk in the outer forest can start a fight", () => {
    const { state } = createGame({ openingLog: false });
    const spot = standIn("FO");
    state.player = spot;
    for (let y = spot.y - 2; y <= spot.y + 2; y++) {
      for (let x = spot.x - 2; x <= spot.x + 2; x++) {
        if (worldTile(x, y) === "floor" || worldTile(x, y) === "grass") state.player = { x, y };
      }
    }
    syncZone(state);
    const alwaysHit = {
      next: () => 0,
      int: () => 0,
      intInclusive: (min: number) => min,
      pick: <T,>(items: T[]) => items[0]!,
    };
    let moved = false;
    for (const dir of ["N", "S", "E", "W"] as const) {
      const before = { ...state.player };
      const r = tryMove(state, alwaysHit, dir);
      if (r.ok && (state.player.x !== before.x || state.player.y !== before.y || state.battle)) {
        moved = true;
        if (state.battle) break;
        state.player = before;
        state.battle = null;
      }
    }
    expect(moved).toBe(true);
    state.player = standIn("FO");
    syncZone(state);
    const enc = pickEncounter(state, 0.99);
    expect(enc).toBeTruthy();
  });
});
