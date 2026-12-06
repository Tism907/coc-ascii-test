import { describe, expect, it } from "vitest";
import "../src/battle"; // register contact → battle + encounter scenes
import {
  answerEdge,
  beginMapEncounter,
  createGame,
  doRecallToCamp,
  maybeCampSleepInvasion,
  searchHere,
  tryMove,
} from "../src/game";
import { canCampRest } from "../src/camp-rest";
import { depositCamp } from "../src/camp-site";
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
import type { GameState } from "../src/types";

function edgeArea(state: GameState): string {
  return state.edgeAsk?.area ?? "";
}
import { library } from "../src/scenes/library";

describe("overworld scale spike", () => {
  it("builds a contiguous 128×64 world with camp nest", () => {
    const o = getOverworld();
    expect(o.width).toBe(OVERWORLD_WIDTH);
    expect(o.height).toBe(OVERWORLD_HEIGHT);
    expect(o.tiles.length).toBe(OVERWORLD_HEIGHT);
    expect(o.tiles[0]!.length).toBe(OVERWORLD_WIDTH);
    expect(o.actors.length).toBe(0);
    expect(districtAt(o.spawn.x, o.spawn.y)).toBe("camp");
  });

  it("createGame starts beside the portal, with no camp down", () => {
    const { state } = createGame({ openingLog: false, rng: new SeededRng(1) });
    const world = getOverworld();
    expect(state.flags["world.map"]).toBe("overworld");
    expect(state.width).toBe(OVERWORLD_WIDTH);
    expect(state.player).toEqual(world.spawn);
    expect(state.camp).toBeNull();
    expect(state.tiles.some((row) => row.includes("portal"))).toBe(true);
    expect(state.tiles.some((row) => row.includes("tent"))).toBe(false);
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

  it("the forest, lake, and desert edges ask, and No leaves her outside", () => {
    const { state, rng } = createGame({ openingLog: false, rng: new SeededRng(7) });
    const cross = (x: number, y: number, dir: "N" | "S" | "E", area: string) => {
      state.player = { x, y };
      state.edgeAsk = null;
      syncDistrict(state);
      const r = tryMove(state, rng, dir);
      expect(r.ok).toBe(true);
      expect(state.player).toEqual({ x, y });
      expect(edgeArea(state)).toBe(area);
      expect(state.battle).toBeNull();
      answerEdge(state, false);
      expect(state.edgeAsk).toBeNull();
      expect(state.flags["world.map"]).toBe("overworld");
      expect(state.player).toEqual({ x, y });
    };
    state.tiles[20]![64] = "floor";
    cross(64, 21, "N", "forest_outer");
    state.tiles[32]![100] = "floor";
    cross(99, 32, "E", "lake");
    state.tiles[46]![30] = "floor";
    cross(30, 45, "S", "desert_outer");

    state.player = { x: 64, y: 21 };
    tryMove(state, rng, "N");
    expect(answerEdge(state, true)).toBe(true);
    expect(state.flags["world.map"]).toBe("forest_outer");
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
    expect(depositCamp(state)).toBe(true);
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
    expect(depositCamp(state)).toBe(true);
    expect(maybeCampSleepInvasion(state, always)).toBe(true);
    expect(state.battle != null || state.scene != null).toBe(true);
  });

  it("depositing camp places the tent and the fire, and rest follows them", () => {
    const { state } = createGame({ openingLog: false });
    expect(canCampRest(state)).toBe(false);
    expect(depositCamp(state)).toBe(true);
    const tent = state.camp!.tent;
    const fire = state.camp!.fire;
    expect(state.tiles[tent.y]![tent.x]).toBe("tent");
    expect(state.tiles[fire.y]![fire.x]).toBe("fire");
    expect(canCampRest(state)).toBe(true);

    const stand = { ...state.camp!.stand };
    state.player = { x: 20, y: 30 };
    syncDistrict(state);
    expect(canCampRest(state)).toBe(false);
    expect(doRecallToCamp(state)).toBe(true);
    expect(state.player).toEqual(stand);
    expect(canCampRest(state)).toBe(true);

    state.player = { x: 40, y: 30 };
    for (let y = 28; y <= 32; y++) state.tiles[y]![40] = "floor";
    expect(depositCamp(state)).toBe(true);
    expect(state.tiles[tent.y]![tent.x]).not.toBe("tent");
    expect(state.tiles[fire.y]![fire.x]).not.toBe("fire");
    expect(state.tiles[state.camp!.tent.y]![state.camp!.tent.x]).toBe("tent");
    expect(canCampRest(state)).toBe(true);
  });
});
