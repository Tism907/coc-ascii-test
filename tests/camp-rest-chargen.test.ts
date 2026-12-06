import { describe, expect, it } from "vitest";
import {
  acceleratingRecoveryFactor,
  canCampRest,
  hoursUntilDawn,
  minutesUntilDawn,
  restForHours,
  restTillDawn,
  sleepUntilDawn,
  waitForHours,
} from "../src/camp-rest";
import {
  applyChargen,
  bodyForGender,
  freshChargenDraft,
  type ChargenDraft,
} from "../src/chargen";
import { depositCamp } from "../src/camp-site";
import { createGame, formatClock } from "../src/game";
import { COC_START, maxHp } from "../src/defaults";
import { PH_START_DAY, PH_START_HOUR } from "../src/placeholders";
import { SeededRng } from "../src/rng";

function campGame(fatigue = 40, hp?: number) {
  const { state } = createGame({
    openingLog: false,
    rng: new SeededRng(1),
    stats: { fatigue, ...(hp != null ? { hp } : {}) },
  });
  state.flags["chargen.done"] = true;
  depositCamp(state);
  return state;
}

describe("camp rest / sleep", () => {
  it("acceleratingRecoveryFactor matches CoCX triangle bonus", () => {
    expect(acceleratingRecoveryFactor(1)).toBe(1);
    expect(acceleratingRecoveryFactor(2)).toBe(2 + 0.5);
    expect(acceleratingRecoveryFactor(3)).toBe(3 + 0.5 + 1);
  });

  it("minutesUntilDawn from 18:00 is 12 hours", () => {
    expect(minutesUntilDawn(18 * 60)).toBe(12 * 60);
    expect(hoursUntilDawn(18 * 60)).toBe(12);
  });

  it("rest recovers HP/fatigue and advances clock (camp only)", () => {
    const state = campGame(40, 20);
    expect(canCampRest(state)).toBe(true);
    expect(restForHours(state, 2)).toBe(true);
    // hp: 10 * (2+0.5) = 25 → 20+25=45; fatigue −8
    expect(state.stats.hp).toBe(45);
    expect(state.stats.fatigue).toBe(32);
    expect(state.minuteOfDay).toBe(20 * 60);
    expect(state.log.at(-1)?.text).toMatch(/rest for 2 hours/);
  });

  it("HistorySlacker boosts rest recovery by 20%", () => {
    const state = campGame(40, 20);
    state.flags["perk.HistorySlacker"] = true;
    restForHours(state, 1);
    // base hp 10, fat 4 → *1.2 = 12 / 4 (floor)
    expect(state.stats.hp).toBe(32);
    expect(state.stats.fatigue).toBe(36);
  });

  it("sleep names what changed since the last sleep", () => {
    const state = campGame(50, 10);
    state.sinceSleep.fights = 2;
    state.sinceSleep.wins = 1;
    state.sinceSleep.losses = 1;
    state.sinceSleep.cor = state.stats.cor - 3;
    state.stats.cor += 0;
    expect(sleepUntilDawn(state)).toBe(true);
    const text = state.log.map((l) => l.text).join("\n");
    expect(text).toContain("Since you last slept:");
    expect(text).toContain("Fights 2");
    expect(text).toContain("Corruption +3");
    expect(state.sinceSleep.fights).toBe(0);
    expect(state.sinceSleep.cor).toBe(state.stats.cor);
  });

  it("sleepUntilDawn lands on 06:00 next day from 18:00", () => {
    const state = campGame(50, 10);
    expect(sleepUntilDawn(state)).toBe(true);
    expect(state.day).toBe(PH_START_DAY + 1);
    expect(state.minuteOfDay).toBe(6 * 60);
    expect(formatClock(state.day, state.minuteOfDay)).toMatch(/06:00/);
    expect(state.stats.fatigue).toBe(0); // 50 - floor(20*12) clamped
    expect(state.stats.hp).toBe(state.stats.hpMax);
  });

  it("wait passes time without healing", () => {
    const state = campGame(40, 20);
    expect(waitForHours(state, 1)).toBe(true);
    expect(state.stats.hp).toBe(20);
    expect(state.stats.fatigue).toBe(40);
    expect(state.minuteOfDay).toBe((PH_START_HOUR + 1) * 60);
  });

  it("restTillDawn from evening advances to dawn", () => {
    const state = campGame(10, 10);
    expect(restTillDawn(state)).toBe(true);
    expect(state.minuteOfDay).toBe(6 * 60);
    expect(state.day).toBe(PH_START_DAY + 1);
  });

  it("refuses rest off camp", async () => {
    const { syncDistrict } = await import("../src/world");
    const state = campGame();
    expect(canCampRest(state)).toBe(true);
    state.player = { x: 64, y: 8 };
    syncDistrict(state);
    expect(canCampRest(state)).toBe(false);
    expect(restForHours(state, 1)).toBe(false);
    expect(sleepUntilDawn(state)).toBe(false);
  });

  it("clamps fatigue at 0 and HP at max", () => {
    const state = campGame(3, maxHp(COC_START.tou) - 2);
    restForHours(state, 8);
    expect(state.stats.fatigue).toBe(0);
    expect(state.stats.hp).toBe(state.stats.hpMax);
  });
});

describe("chargen", () => {
  it("bodyForGender seeds male/female/herm anatomy", () => {
    const m = bodyForGender("male");
    expect(m.cocks.length).toBe(1);
    expect(m.vaginas.length).toBe(0);
    const f = bodyForGender("female");
    expect(f.cocks.length).toBe(0);
    expect(f.vaginas.length).toBe(1);
    expect(f.breasts[0]!.rating).toBeGreaterThan(0);
    const h = bodyForGender("herm");
    expect(h.cocks.length).toBe(1);
    expect(h.vaginas.length).toBe(1);
  });

  it("applyChargen writes name, body, endowment, history", () => {
    const { state } = createGame({ openingLog: false, rng: new SeededRng(2) });
    const draft: ChargenDraft = {
      ...freshChargenDraft(),
      step: "done",
      name: "Isolde",
      gender: "female",
      endowment: "toughness",
      history: "Slacker",
    };
    applyChargen(state, draft);
    expect(state.flags["chargen.done"]).toBe(true);
    expect(state.flags["player.name"]).toBe("Isolde");
    expect(state.body.fields.coc_name).toBe("Isolde");
    expect(state.body.vaginas.length).toBe(1);
    expect(state.flags["perk.HistorySlacker"]).toBe(true);
    expect(state.flags["perk.EndowmentToughness"]).toBe(true);
    // woman: +3 spe +2 inte; toughness endowment +5 tou
    expect(state.stats.tou).toBe(15 + 5);
    expect(state.stats.spe).toBe(15 + 3);
    expect(state.stats.inte).toBe(15 + 2);
    expect(state.stats.hp).toBe(maxHp(state.stats.tou));
  });

  it("Fortune history grants gems", () => {
    const { state } = createGame({ openingLog: false, rng: new SeededRng(3) });
    applyChargen(state, {
      step: "done",
      name: "Rich",
      gender: "male",
      endowment: "strength",
      history: "Fortune",
    });
    expect(state.stats.gems).toBe(250);
    expect(state.stats.str).toBe(15 + 3 + 5);
  });
});
