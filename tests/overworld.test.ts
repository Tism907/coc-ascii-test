import { describe, expect, it } from "vitest";
import "../src/battle"; // register contact → battle + encounter scenes
import {
  beginMapEncounter,
  createGame,
  maybeCampSleepInvasion,
  searchHere,
  tryMove,
} from "../src/game";
import { DISTRICTS } from "../src/overworld-gen";
import {
  districtAt,
  encounterChanceAt,
  getOverworld,
  isAtCamp,
  OVERWORLD_HEIGHT,
  OVERWORLD_WIDTH,
  pickEncounter,
  syncDistrict,
} from "../src/world";
import { SeededRng } from "../src/rng";
import { library } from "../src/scenes/library";

describe("overworld scale spike", () => {
  it("builds a contiguous 128×64 world with camp nest", () => {
    const o = getOverworld();
    expect(o.width).toBe(OVERWORLD_WIDTH);
    expect(o.height).toBe(OVERWORLD_HEIGHT);
    expect(o.tiles.length).toBe(OVERWORLD_HEIGHT);
    expect(o.tiles[0]!.length).toBe(OVERWORLD_WIDTH);
    expect(o.actors.length).toBeGreaterThanOrEqual(2);
    expect(districtAt(o.spawn.x, o.spawn.y)).toBe("camp");
  });

  it("createGame starts on overworld at camp", () => {
    const { state } = createGame({ openingLog: false, rng: new SeededRng(1) });
    expect(state.flags["world.map"]).toBe("overworld");
    expect(state.width).toBe(OVERWORLD_WIDTH);
    expect(isAtCamp(state)).toBe(true);
    expect(encounterChanceAt(state)).toBe(0);
  });

  it("districts: forest north, lake east, desert south, wilds mid", () => {
    expect(districtAt(64, 5)).toBe("forest_outer");
    expect(districtAt(110, 32)).toBe("lake");
    expect(districtAt(64, 55)).toBe("desert_outer");
    expect(districtAt(30, 30)).toBe("wilds");
  });

  it("forced Search off-camp can start a battle", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(42) });
    state.player = { x: 64, y: 10 };
    syncDistrict(state);
    expect(isAtCamp(state)).toBe(false);
    expect(encounterChanceAt(state)).toBeGreaterThan(0);
    const before = state.imps.length;
    const started = searchHere(state, rng);
    expect(started).toBe(true);
    expect(state.battle).not.toBeNull();
    expect(state.imps.length).toBeGreaterThanOrEqual(before);
    expect(state.imps.some((i) => i.ephemeral)).toBe(true);
  });

  it("walk steps sync district and may engage", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(7) });
    // Place on walkable forest floor-ish: clear a path north of camp.
    state.player = { x: 64, y: 22 };
    for (let y = 12; y <= 22; y++) state.tiles[y]![64] = "floor";
    syncDistrict(state);
    let engaged = false;
    for (let i = 0; i < 80 && !state.battle; i++) {
      const r = tryMove(state, rng, "N");
      if ("engaged" in r && r.engaged) engaged = true;
      if (state.battle) break;
    }
    expect(["forest_outer", "camp", "wilds"]).toContain(districtAt(state.player.x, state.player.y));
    // With seed 7 + forest chance, a fight should fire within ~80 steps.
    expect(engaged || state.battle != null).toBe(true);
  });

  it("deterministic walk encounter: always-hit rng starts combat off-camp", () => {
    const { state } = createGame({ openingLog: false });
    state.player = { x: 64, y: 12 };
    for (let y = 10; y <= 14; y++) state.tiles[y]![64] = "floor";
    syncDistrict(state);
    expect(districtAt(state.player.x, state.player.y)).toBe("forest_outer");
    const alwaysHit = {
      next: () => 0,
      int: () => 0,
      intInclusive: (min: number) => min,
      pick: <T,>(items: T[]) => items[0]!,
    };
    const r = tryMove(state, alwaysHit, "N");
    expect(r.ok).toBe(true);
    expect("engaged" in r && r.engaged).toBe(true);
    expect(state.battle).not.toBeNull();
  });

  it("far wilds raise encounter pressure via pickEncounter pool", () => {
    const { state } = createGame({ openingLog: false });
    state.player = { x: 20, y: 30 };
    syncDistrict(state);
    const enc = pickEncounter(state, 0.99);
    expect(enc).toBeTruthy();
    expect(encounterChanceAt(state)).toBeGreaterThanOrEqual(9);
  });

  it("district tables include ImpLord / Warlord / Overlord / Pack / Gang scene encounters", () => {
    const scenes = new Set(
      Object.values(DISTRICTS).flatMap((d) => d.encounters.map((e) => e.scene).filter(Boolean)),
    );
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
  });

  it("forest Search can open imp_lord_encounter then ImpLord battle", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(1) });
    state.player = { x: 64, y: 10 };
    syncDistrict(state);
    expect(districtAt(state.player.x, state.player.y)).toBe("forest_outer");
    const lord = DISTRICTS.forest_outer.encounters.find((e) => e.id === "imp_lord")!;
    expect(beginMapEncounter(state, rng, lord)).toBe(true);
    // Encounter scene runs [do combat ImpLord] and drops into battle.
    expect(state.battle).not.toBeNull();
    expect(state.battle!.enemyKind).toBe("ImpLord");
    expect(state.scene).toBeNull();
  });

  it("camp Search opens ImpGang night-raid scene path", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(3) });
    expect(isAtCamp(state)).toBe(true);
    expect(searchHere(state, rng)).toBe(true);
    // Gangabanga either starts ImpGang combat or shows the lust-loss choice menu.
    expect(state.battle != null || state.scene?.id === "imp_gangabanga_explosions").toBe(true);
  });

  it("forced sleep invasion opens ImpGang scene", () => {
    const { state } = createGame({ openingLog: false });
    const always = {
      next: () => 0,
      int: () => 0,
      intInclusive: (min: number) => min,
      pick: <T,>(items: T[]) => items[0]!,
    };
    expect(maybeCampSleepInvasion(state, always)).toBe(true);
    expect(state.battle != null || state.scene != null).toBe(true);
  });
});
