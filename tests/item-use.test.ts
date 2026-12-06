import { describe, expect, it } from "vitest";
import { battleAction, startBattle } from "../src/battle";
import { createGame } from "../src/game";
import { library } from "../src/scenes/library";
import { chooseScene, openScene } from "../src/scenes/runner";
import type { GameState } from "../src/types";

const LOOP_ITEMS = [
  "item_use_incubid",
  "item_use_p_draft",
  "item_use_sucmilk",
  "item_use_p_s_mlk",
  "item_use_sdelite",
  "item_use_l_draft",
  "item_use_reducto",
  "item_use_ovielix",
];

function give(state: GameState, key: string, n = 1): void {
  state.flags[`item.${key}`] = n;
}

describe("loop item scenes", () => {
  it("parses and runs each of the eight use scenes", () => {
    for (const id of LOOP_ITEMS) {
      expect(library.scenes.has(id), id).toBe(true);
      const { state, rng } = createGame({ seed: 2, openingLog: false });
      expect(openScene(state, rng, id)).toBe(true);
      expect(state.scene?.id).toBe(id);
      expect(state.scene?.text.length).toBeGreaterThan(20);
    }
  });

  it("an Incubi draft consumes one and raises corruption", () => {
    const { state, rng } = createGame({ seed: 4, openingLog: false });
    give(state, "INCUBID", 1);
    const cor = state.stats.cor;
    openScene(state, rng, "item_use_incubid");
    expect(state.flags["item.INCUBID"]).toBe(0);
    expect(state.stats.cor).toBeGreaterThan(cor);
    expect(state.scene?.text).toContain("draft");
  });

  it("a purified Incubi draft does not add corruption", () => {
    const { state, rng } = createGame({ seed: 4, openingLog: false });
    give(state, "P_DRAFT", 1);
    const cor = state.stats.cor;
    openScene(state, rng, "item_use_p_draft");
    expect(state.flags["item.P_DRAFT"]).toBe(0);
    expect(state.stats.cor).toBe(cor);
  });

  it("Reducto Never mind keeps the salve, and breasts spend one", () => {
    const { state, rng } = createGame({ seed: 5, openingLog: false });
    give(state, "REDUCTO", 1);
    state.body.breasts[0].rating = 4;
    state.body.breastRows[0] = 4;
    openScene(state, rng, "item_use_reducto");
    expect(state.flags["item.REDUCTO"]).toBe(1);
    const never = state.scene!.choices.findIndex((c) => c.label === "Never mind");
    expect(never).toBeGreaterThanOrEqual(0);
    chooseScene(state, rng, never);
    expect(state.scene?.text).toContain("You put the salve away");
    expect(state.flags["item.REDUCTO"]).toBe(1);

    openScene(state, rng, "item_use_reducto");
    const breasts = state.scene!.choices.findIndex((c) => c.label === "Breasts");
    expect(breasts).toBeGreaterThanOrEqual(0);
    chooseScene(state, rng, breasts);
    expect(state.flags["item.REDUCTO"]).toBe(0);
    expect(state.body.breasts[0].rating).toBe(3);
  });

  it("Ovi without a vagina keeps the bottle, and with one sets the egg pregnancy", () => {
    const refused = createGame({ seed: 6, openingLog: false });
    give(refused.state, "OVIELIX", 1);
    openScene(refused.state, refused.rng, "item_use_ovielix");
    expect(refused.state.scene?.text).toContain("makes you gag");
    expect(refused.state.flags["item.OVIELIX"]).toBe(1);
    expect(refused.state.flags["preg.type"]).toBeUndefined();

    const drank = createGame({ seed: 6, openingLog: false });
    give(drank.state, "OVIELIX", 1);
    drank.state.body.genital2 = { kind: "cunt", count: 1, virgin: true };
    drank.state.body.vaginas.push({ type: "HUMAN", virgin: true, wetness: 1, looseness: 0, clitLength: 0.25 });
    openScene(drank.state, drank.rng, "item_use_ovielix");
    expect(drank.state.flags["item.OVIELIX"]).toBe(0);
    const next = drank.state.scene!.choices.findIndex((c) => c.goto === "ovi_drink");
    expect(next).toBeGreaterThanOrEqual(0);
    chooseScene(drank.state, drank.rng, next);
    expect(drank.state.scene?.id).toBe("ovi_drink");
    expect(drank.state.flags["preg.type"]).toBe("PREGNANCY_OVIELIXIR_EGGS");
    expect(drank.state.scene?.text).toContain("laying eggs");
  });

  it("using an item in a fight opens the scene and leaves the fight up", () => {
    const { state, rng } = createGame({ seed: 7, openingLog: false });
    const imp = {
      id: "test-imp",
      kind: "imp" as const,
      pos: { x: state.player.x + 1, y: state.player.y },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    state.imps.push(imp);
    expect(startBattle(state, imp)).toBe(true);
    const turn = state.battle!.turn;
    battleAction(state, rng, "item", 0);
    expect(state.scene?.id).toBe("item_use_incubid");
    expect(state.battle).not.toBeNull();
    expect(state.battle!.turn).toBe(turn);
    expect(state.flags["item.INCUBID"]).toBe(0);
    const back = state.scene!.choices.findIndex((c) => c.goto === "@camp");
    expect(back).toBeGreaterThanOrEqual(0);
    chooseScene(state, rng, back);
    expect(state.scene).toBeNull();
    expect(state.battle).not.toBeNull();
    expect(state.battle!.enemyId).toBe("test-imp");
  });
});
