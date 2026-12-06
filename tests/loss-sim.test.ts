import { describe, expect, it } from "vitest";
import { battleAction, startBattle } from "../src/battle";
import { createGame } from "../src/game";
import {
  FLAG_COMMITMENT,
  FLAG_EXPOSURE,
  LOSS_BEAT_CAP,
  applyLossAct,
  applyLossChoice,
  audienceCorGate,
  lossChoices,
  lossFeedText,
  openImpLossSim,
} from "../src/loss-sim";
import { PH_BATTLE_LOSS_LUST_CAP } from "../src/placeholders";

const YIELD = "Fine. Fine! Just get it over with, and don't you dare think I want it.";
const RESIST = "Get your filthy claws off me, you little bastard. I am NOT doing this for you.";
const PRESENTED_VOICE = "Don't look at me like that. I'm only moving so it'll hurt less, that's all this is.";
const MOUTH_VOICE = `"Mmf, I hate you," she gets out around him, her glare wet and furious as he slides back in.`;
const PRONE_OUT = "Her cheek grinds into the dirt and her fingers claw at the ground while his weight pins her hips up. Every muscle in her legs strains to get away.";
const PRONE_IN = "Her back dips without her deciding to, and her ass tips higher into his grip. Her thighs slide apart to give him room.";
const PRESENTED = "She spreads her knees wide and arches back against him, her slick cunt open and pushing toward his cock as if it's searching for him.";
const MOUTH = "Her lips seal tight around his shaft and her tongue flattens along the underside. Her throat works him deeper on its own while her hands stay fisted in the dirt.";
const FORCED = "The imp grabs a fistful of her hair, yanks her up onto his cock and fucks her mouth at his own pace. Her squirming changes nothing about where he puts her.";

function fresh() {
  return createGame({ seed: 1, openingLog: false });
}

describe("imp loss sim", () => {
  it("opens prone, driven by the imp, with a refusal menu", () => {
    const { state } = fresh();
    openImpLossSim(state);
    const sim = state.lossSim!;
    expect(sim.position).toBe("prone");
    expect(sim.driver).toBe("imp");
    expect(sim.commitment).toBe(0);
    expect(lossChoices(sim).map((c) => c.id)).toEqual(["takeIt", "present", "mouth", "resist"]);
    expect(state.stats.cor).toBe(fresh().state.stats.cor);
  });

  it("pairs resist with the uncommitted prone body and does not step commitment", () => {
    const { state } = fresh();
    openImpLossSim(state);
    applyLossAct(state, "resist");
    const beat = state.lossSim!.feed[0]!;
    expect(beat.voice).toBe(RESIST);
    expect(beat.body).toBe(PRONE_OUT);
    expect(state.lossSim!.position).toBe("prone");
    expect(state.lossSim!.commitment).toBe(0);
    expect(state.flags[FLAG_COMMITMENT]).toBe(0);
    expect(state.flags[FLAG_EXPOSURE]).toBe(1);
    expect(lossChoices(state.lossSim!).find((c) => c.id === "resist")?.label).toBe("Resist (2)");
  });

  it("takeIt yields, then steps commitment, then uses the committed prone body", () => {
    const { state } = fresh();
    openImpLossSim(state);
    applyLossAct(state, "takeIt");
    const beat = state.lossSim!.feed[0]!;
    expect(beat.voice).toBe(YIELD);
    expect(beat.body).toBe(PRONE_IN);
    expect(state.lossSim!.commitment).toBe(1);
    expect(state.flags[FLAG_COMMITMENT]).toBe(1);
    expect(state.flags[FLAG_EXPOSURE]).toBe(1);
  });

  it("present and mouth move, step commitment, and keep both mouth strings", () => {
    const { state } = fresh();
    openImpLossSim(state);
    applyLossAct(state, "present");
    expect(state.lossSim!.position).toBe("presented");
    expect(state.lossSim!.feed[0]!.voice).toBe(PRESENTED_VOICE);
    expect(state.lossSim!.feed[0]!.body).toBe(PRESENTED);

    const mouth = fresh();
    openImpLossSim(mouth.state);
    applyLossAct(mouth.state, "mouth");
    expect(mouth.state.lossSim!.position).toBe("mouth");
    expect(mouth.state.lossSim!.feed[0]!.voice).toBe(MOUTH_VOICE);
    expect(mouth.state.lossSim!.feed[0]!.body).toBe(MOUTH);
    expect(lossFeedText(mouth.state.lossSim!)).toContain(MOUTH_VOICE);
    expect(lossFeedText(mouth.state.lossSim!)).toContain(MOUTH);
  });

  it("a second resist costs more and closes the menu into forced beats", () => {
    const { state } = fresh();
    openImpLossSim(state);
    applyLossAct(state, "resist");
    expect(state.lossSim!.resistBudget).toBe(2);
    expect(state.lossSim!.ended).toBe(false);
    applyLossAct(state, "resist");
    const sim = state.lossSim!;
    expect(sim.ended).toBe(true);
    expect(sim.turn).toBe(LOSS_BEAT_CAP);
    expect(sim.commitment).toBe(0);
    expect(lossChoices(sim).map((c) => c.id)).toEqual(["end"]);
    expect(applyLossAct(state, "takeIt")).toBe(false);
    expect(sim.feed.some((b) => b.body === FORCED)).toBe(true);
    expect(sim.feed.filter((b) => b.voice === RESIST)).toHaveLength(1);
    expect(sim.position).toBe("prone");
    expect(state.flags[FLAG_EXPOSURE]).toBe(LOSS_BEAT_CAP);
    expect(state.flags[FLAG_COMMITMENT]).toBe(0);
  });

  it("skips a repeated line inside the encounter without merging voice and body", () => {
    const { state } = fresh();
    openImpLossSim(state);
    applyLossAct(state, "takeIt");
    applyLossAct(state, "takeIt");
    expect(state.lossSim!.feed[1]!.voice).toBeNull();
    expect(state.lossSim!.feed[1]!.body).toBeNull();
    expect(state.lossSim!.feed[1]!.voiceKey).toBeNull();
    const text = lossFeedText(state.lossSim!);
    expect(text.split(YIELD).length - 1).toBe(1);
    expect(text.split(PRONE_IN).length - 1).toBe(1);
  });

  it("accumulates audience flags across encounters and shifts a later cor gate", () => {
    const { state } = fresh();
    state.flags[FLAG_COMMITMENT] = 2;
    state.flags[FLAG_EXPOSURE] = 4;
    openImpLossSim(state);
    expect(state.lossSim!.commitment).toBe(0);
    applyLossAct(state, "takeIt");
    expect(state.lossSim!.feed[0]!.body).toBe(PRONE_IN);
    expect(state.flags[FLAG_COMMITMENT]).toBe(3);
    expect(state.flags[FLAG_EXPOSURE]).toBe(5);
    expect(audienceCorGate(66, 2)).toBe(64);
    expect(audienceCorGate(66, Number(state.flags[FLAG_COMMITMENT]))).toBe(63);
    expect(state.stats.cor).toBe(fresh().state.stats.cor);
  });

  it("ends back in camp and caps lust", () => {
    const { state } = fresh();
    state.stats.lust = state.stats.lustMax;
    openImpLossSim(state);
    for (let i = 0; i < LOSS_BEAT_CAP; i++) applyLossChoice(state, 0);
    expect(state.lossSim!.ended).toBe(true);
    expect(state.lossSim!.commitment).toBe(LOSS_BEAT_CAP);
    applyLossChoice(state, 0);
    expect(state.lossSim).toBeNull();
    expect(state.scene).toBeNull();
    expect(state.stats.lust).toBe(PH_BATTLE_LOSS_LUST_CAP);
  });

  it("a feral loss stays on the scene runner", () => {
    const { state, rng, clock } = fresh();
    const feral = {
      id: "test-feral",
      kind: "feral",
      voice: "third" as const,
      pos: { x: state.player.x + 1, y: state.player.y },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    state.imps.push(feral);
    expect(startBattle(state, feral)).toBe(true);
    for (let i = 0; i < 40 && state.battle; i++) {
      state.stats.hp = 1;
      state.stats.lust = 0;
      state.battle.enemyHp = 9999;
      state.battle.enemyHpMax = 9999;
      battleAction(state, rng, "attack", clock.now());
    }
    expect(state.battle).toBeNull();
    expect(state.lossSim).toBeNull();
    expect(state.scene).not.toBeNull();
  });

  it("max fatigue loses the fight after the entry turn, and the first attack still lands", () => {
    const { state, rng, clock } = fresh();
    state.stats.fatigue = state.stats.fatigueMax;
    state.stats.hp = 500;
    state.stats.hpMax = 500;
    const imp = {
      id: "test-imp",
      kind: "imp",
      pos: { x: state.player.x + 1, y: state.player.y },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    state.imps.push(imp);
    expect(startBattle(state, imp)).toBe(true);
    state.battle!.enemyHp = 9999;
    const first = battleAction(state, rng, "attack", clock.now());
    expect(first.acted).toBe(true);
    expect(first.ended).toBeNull();
    expect(state.battle).not.toBeNull();
    const second = battleAction(state, rng, "attack", clock.now());
    expect(second.ended).toBe("loss");
    expect(state.lossSim).not.toBeNull();
    expect(state.log.some((l) => l.text.includes("too exhausted"))).toBe(true);
  });
});
