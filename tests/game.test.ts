import { describe, expect, it } from "vitest";
import { parseCamp } from "../src/camp-map";
import "../src/battle"; // registers imp contact -> battle
import { COC_LUST_MAX, COC_START, impBumpLust, maxHp } from "../src/defaults";
import {
  applyBumpBeat,
  createGame,
  feralImps,
  formatClock,
  impWanderCandidates,
  isEventPending,
  keyToDir,
  startBumpEvent,
  tryMove,
  wanderFeral,
  wanderImp,
} from "../src/game";
import { startBattle } from "../src/battle";
import { monsterRuntime } from "../src/scenes/cocx_data";
import {
  IMP_BUMP_BEATS,
  VARIANT_IDS,
  type VariantId,
} from "../src/log-lines";
import {
  PH_IMP_BUMP_COOLDOWN_STEPS,
  PH_START_DAY,
  PH_START_HOUR,
  PH_START_MINUTE,
} from "../src/placeholders";
import { SeededRng, type Rng } from "../src/rng";
import type { Dir, GameState, Vec } from "../src/types";

/** Open 11x7 floor boxed by rocks, with two inner spawns. */
function boxedFloor(player: Vec, imp: Vec, seed = 1, ferals: Vec[] = []) {
  const rows = [
    "###########",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "###########",
  ];
  const parsed = parseCamp(
    rows.map((row, y) => {
      const cells = [...row];
      if (y === player.y) cells[player.x] = "@";
      if (y === imp.y) cells[imp.x] = "i";
      return cells.join("");
    }),
  );
  return createGame({
    tiles: parsed.tiles,
    player: parsed.player,
    imp: parsed.imp,
    ferals,
    openingLog: false,
    rng: new SeededRng(seed),
  });
}

function clockOf(state: GameState): string {
  return formatClock(state.day, state.minuteOfDay);
}

function startClock(state: GameState): number {
  return state.day * 24 * 60 + state.minuteOfDay;
}

function preferPlayer(state: GameState): Rng {
  return {
    next: () => 0,
    int: (n) => {
      void n;
      return 0;
    },
    intInclusive: (min, _max) => min,
    pick: (items) => {
      const hit = items.find(
        (it) => isVec(it) && it.x === state.player.x && it.y === state.player.y,
      );
      return (hit ?? items[0]) as (typeof items)[0];
    },
  };
}

describe("WASD movement and clock", () => {
  it("starts at Day 1 18:00", () => {
    const { state } = createGame({ openingLog: false });
    expect(PH_START_DAY).toBe(1);
    expect(PH_START_HOUR).toBe(18);
    expect(PH_START_MINUTE).toBe(0);
    expect(clockOf(state)).toBe("Day 1 18:00");
  });

  it("maps only WASD (not arrows or other keys)", () => {
    expect(keyToDir("w")).toBe("N");
    expect(keyToDir("A")).toBe("W");
    expect(keyToDir("s")).toBe("S");
    expect(keyToDir("D")).toBe("E");
    expect(keyToDir("ArrowUp")).toBeNull();
    expect(keyToDir("e")).toBeNull();
    expect(keyToDir(" ")).toBeNull();
  });

  it("advances the clock 1 minute per successful WASD step", () => {
    const { state, rng } = boxedFloor({ x: 5, y: 3 }, { x: 8, y: 3 });
    const t0 = startClock(state);
    expect(clockOf(state)).toBe("Day 1 18:00");
    expect(tryMove(state, rng, "E").ok).toBe(true);
    expect(startClock(state)).toBe(t0 + 1);
    expect(clockOf(state)).toBe("Day 1 18:01");
    expect(tryMove(state, rng, "N").ok).toBe(true);
    expect(tryMove(state, rng, "W").ok).toBe(true);
    expect(tryMove(state, rng, "S").ok).toBe(true);
    expect(startClock(state)).toBe(t0 + 4);
    expect(clockOf(state)).toBe("Day 1 18:04");
  });

  it("blocks solid tiles (rock, water, tent, fire, chest, portal, tree) and does not spend a minute", () => {
    const rows = [
      "##########",
      "#.@......#",
      "#.A*=O~T.#",
      "#........#",
      "#.......i#",
      "##########",
    ];
    const parsed = parseCamp(rows);
    const { state, rng } = createGame({
      tiles: parsed.tiles,
      player: parsed.player,
      imp: parsed.imp,
      openingLog: false,
    });
    const t0 = startClock(state);
    const origin = { ...state.player };
    expect(tryMove(state, rng, "S")).toEqual({ ok: false, reason: "blocked" });
    expect(state.player).toEqual(origin);
    expect(startClock(state)).toBe(t0);

    const blockedKinds = ["fire", "chest", "portal", "water", "tree"];
    for (const kind of blockedKinds) {
      const before = startClock(state);
      const pos = { ...state.player };
      expect(tryMove(state, rng, "E").ok).toBe(true);
      expect(startClock(state)).toBe(before + 1);
      const mid = startClock(state);
      expect(tryMove(state, rng, "S")).toEqual({ ok: false, reason: "blocked" });
      expect(startClock(state)).toBe(mid);
      expect(state.player).not.toEqual(pos);
      void kind;
    }
  });

  it("blocks walls at the map edge without advancing time", () => {
    const { state, rng } = boxedFloor({ x: 1, y: 1 }, { x: 5, y: 3 });
    const t0 = startClock(state);
    expect(tryMove(state, rng, "N")).toEqual({ ok: false, reason: "blocked" });
    expect(tryMove(state, rng, "W")).toEqual({ ok: false, reason: "blocked" });
    expect(startClock(state)).toBe(t0);
    expect(state.player).toEqual({ x: 1, y: 1 });
  });
});

describe("imp wander", () => {
  it("picks uniformly from open cardinal neighbors and never pathfinds toward the player", () => {
    const { state } = boxedFloor({ x: 9, y: 5 }, { x: 3, y: 3 });
    const candidates = impWanderCandidates(state);
    expect(candidates).toEqual([
      { x: 3, y: 2 },
      { x: 3, y: 4 },
      { x: 2, y: 3 },
      { x: 4, y: 3 },
    ]);
    const toward: Vec = { x: 9, y: 5 };
    function closer(a: Vec, than: Vec): boolean {
      const da = Math.abs(a.x - toward.x) + Math.abs(a.y - toward.y);
      const db = Math.abs(than.x - toward.x) + Math.abs(than.y - toward.y);
      return da < db;
    }
    const towardCount = candidates.filter((c) => closer(c, state.imp)).length;
    const awayCount = candidates.filter((c) => closer(state.imp, c)).length;
    expect(towardCount).toBe(awayCount);

    const counts = new Map<string, number>();
    const trials = 4000;
    const rng = new SeededRng(42);
    for (let i = 0; i < trials; i++) {
      const pick = rng.pick(impWanderCandidates(state));
      const key = `${pick.x},${pick.y}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    expect(counts.size).toBe(4);
    const expected = trials / 4;
    for (const n of counts.values()) {
      expect(Math.abs(n - expected) / expected).toBeLessThan(0.1);
    }
  });

  it("treats an adjacent player as just another uniform candidate when cooldown is 0", () => {
    const { state } = boxedFloor({ x: 4, y: 3 }, { x: 3, y: 3 });
    const c = impWanderCandidates(state);
    expect(c).toContainEqual(state.player);
    expect(c).toHaveLength(4);
  });
});

describe("imp contact and the (dormant) bump scene", () => {
  it("contact with the imp starts a battle straight away: no bump beats, no lust", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    const rng = preferPlayer(state);
    const lust0 = state.stats.lust;

    const r = tryMove(state, rng, "W");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.engaged).toBe(true);
    expect(r.bumped).toBe(false);
    expect(state.battle?.enemyKind).toBe("imp");
    expect(state.pendingBeat).toBeNull();
    expect(isEventPending(state)).toBe(false);
    expect(state.log.map((l) => l.text)).not.toContain(IMP_BUMP_BEATS.base[0]);
    expect(state.stats.lust).toBe(lust0);
    expect(state.cumCoveredThighs).toBe(false);
  });

  it("picks one of Base / A / B / C at random per event and uses that set only", () => {
    const seen = new Set<VariantId>();
    for (let seed = 0; seed < 80; seed++) {
      const { state, rng } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 }, seed);
      startBumpEvent(state, rng);
      tryMove(state, rng, "N");
      tryMove(state, rng, "N");
      tryMove(state, rng, "N");
      const variant = state.lastVariant!;
      seen.add(variant);
      expect(VARIANT_IDS).toContain(variant);
      expect(state.log.map((l) => l.text)).toEqual([...IMP_BUMP_BEATS[variant]]);
    }
    expect(seen.size).toBe(4);
  });

  it("raises lust and turns the flag on exactly on beat 3, not before, and clamps at max", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    const startLust = state.stats.lust;
    const gain = impBumpLust(state.stats.lib, state.stats.cor);
    expect(startLust).toBe(COC_START.lust);
    expect(gain).toBe(12);

    expect(applyBumpBeat(state, "base", 0).lustGain).toBe(0);
    expect(state.stats.lust).toBe(startLust);
    expect(state.cumCoveredThighs).toBe(false);
    expect(state.stats.cor).toBe(0);

    expect(applyBumpBeat(state, "base", 1).lustGain).toBe(0);
    expect(state.stats.lust).toBe(startLust);
    expect(state.cumCoveredThighs).toBe(false);

    const beat3 = applyBumpBeat(state, "base", 2);
    expect(beat3.lustGain).toBe(gain);
    expect(state.stats.lust).toBe(startLust + gain);
    expect(state.cumCoveredThighs).toBe(true);
    expect(state.stats.cor).toBe(0);

    expect(applyBumpBeat(state, "base", 3).lustGain).toBe(0);
    expect(state.stats.lust).toBe(startLust + gain);
    expect(state.cumCoveredThighs).toBe(true);
    expect(state.stats.cor).toBe(0);

    const { state: s2 } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    s2.stats.lust = COC_LUST_MAX - 1;
    const clamped = applyBumpBeat(s2, "a", 2);
    expect(clamped.lustGain).toBe(impBumpLust(s2.stats.lib, s2.stats.cor));
    expect(s2.stats.lust).toBe(COC_LUST_MAX);
    expect(s2.stats.cor).toBe(0);
  });

  it("leaves the cum-covered flag on across later steps and a second event", () => {
    const { state, rng } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    expect(state.cumCoveredThighs).toBe(false);
    startBumpEvent(state, rng, "c");
    tryMove(state, rng, "N");
    tryMove(state, rng, "N");
    expect(state.cumCoveredThighs).toBe(true);
    tryMove(state, rng, "N");
    expect(state.bumpCooldown).toBe(PH_IMP_BUMP_COOLDOWN_STEPS);

    for (const dir of ["N", "E", "S", "W"] as Dir[]) {
      expect(tryMove(state, rng, dir).ok).toBe(true);
      expect(state.cumCoveredThighs).toBe(true);
    }

    startBumpEvent(state, rng, "a");
    tryMove(state, rng, "N");
    tryMove(state, rng, "N");
    expect(state.cumCoveredThighs).toBe(true);
    expect(state.log.filter((l) => l.kind === "lust")).toHaveLength(7);
    expect(state.stats.cor).toBe(0);
  });

  it("starts a battle when the player walks into the imp (no dormant bump scene)", () => {
    const { state, rng } = boxedFloor({ x: 4, y: 3 }, { x: 5, y: 3 });
    const lust = state.stats.lust;
    const result = tryMove(state, rng, "E");
    expect(result.ok && "engaged" in result && result.engaged).toBe(true);
    expect(state.battle).not.toBeNull();
    expect(state.player).toEqual({ x: 4, y: 3 });
    expect(state.imp).toEqual({ x: 5, y: 3 });
    expect(state.cumCoveredThighs).toBe(false);
    expect(state.stats.lust).toBe(lust);
    expect(state.stats.cor).toBe(0);
    expect(state.pendingBeat).toBeNull();
  });

  it("after a battle ends, the imp can't re-engage until the cooldown runs out", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    const rng = preferPlayer(state);
    tryMove(state, rng, "W");
    expect(state.battle).not.toBeNull();
    // Battle over (win/flee set the cooldown and send the imp off).
    state.battle = null;
    state.bumpCooldown = PH_IMP_BUMP_COOLDOWN_STEPS;

    state.imp = { x: state.player.x - 1, y: state.player.y };
    expect(impWanderCandidates(state).some((c) => c.x === state.player.x && c.y === state.player.y)).toBe(false);
    expect(wanderImp(state, rng).engaged).toBeFalsy();
    expect(state.battle).toBeNull();

    const parked = { x: 9, y: 1 };
    const walk: Dir[] = ["N", "E", "S", "W"];
    let steps = 0;
    while (state.bumpCooldown > 0) {
      state.imp = parked;
      expect(tryMove(state, rng, walk[steps % 4]!).ok).toBe(true);
      steps += 1;
    }
    expect(steps).toBe(PH_IMP_BUMP_COOLDOWN_STEPS);

    state.imp = { x: state.player.x - 1, y: state.player.y };
    expect(wanderImp(state, rng).engaged).toBe(true);
    expect((state.battle as { enemyKind: string } | null)?.enemyKind).toBe("imp");
    expect(state.pendingBeat).toBeNull();
  });
});

describe("sourced defaults", () => {
  it("uses Fenoxo newGameGo stats and derives max HP from Tou*2 + 50", () => {
    const { state } = createGame({ openingLog: false });
    expect(maxHp(COC_START.tou)).toBe(80);
    expect(maxHp(15)).toBe(80);
    expect(maxHp(20)).toBe(90);
    expect(state.stats).toMatchObject({
      str: 15,
      tou: 15,
      spe: 15,
      inte: 15,
      lib: 15,
      sens: 15,
      cor: 0,
      lust: 15,
      lustMax: 100,
      fatigue: 0,
      gems: 0,
      level: 1,
      xp: 0,
      hp: 80,
      hpMax: 80,
    });
    expect(state.stats.hp).toBe(maxHp(state.stats.tou));
    expect(state.stats.hpMax).toBe(maxHp(state.stats.tou));
  });
});

describe("imp bump lust formula", () => {
  it("is Math.ceil(lib/10 + cor/10) + 10", () => {
    expect(impBumpLust(15, 0)).toBe(12); // ceil(1.5) + 10
    expect(impBumpLust(37, 25)).toBe(17); // ceil(6.2) + 10
    expect(impBumpLust(20, 0)).toBe(12); // exact integer: ceil(2) + 10
    expect(impBumpLust(10, 0)).toBe(11);
    expect(impBumpLust(9, 0)).toBe(11);
    expect(impBumpLust(20, 20)).toBe(14);
  });

  it("applies that gain on beat 3 and leaves Cor unchanged (* NOT FINAL: cum on PC gives no corruption for now)", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 3, y: 3 });
    state.stats.lib = 37;
    state.stats.cor = 25;
    state.stats.lust = 15;
    const beforeCor = state.stats.cor;
    startBumpEvent(state, new SeededRng(1), "base");
    tryMove(state, new SeededRng(1), "N");
    const beat3 = tryMove(state, new SeededRng(1), "N");
    expect(beat3.ok && beat3.beat).toBe(3);
    expect(beat3.ok && beat3.lustGain).toBe(17);
    expect(state.stats.lust).toBe(32);
    expect(state.stats.cor).toBe(25);
    expect(state.stats.cor).toBe(beforeCor);
    tryMove(state, new SeededRng(1), "N");
    expect(state.stats.cor).toBe(25);
  });
});

function isVec(it: unknown): it is Vec {
  return typeof it === "object" && it !== null && "x" in it && "y" in it;
}

describe("feral imps and normal combat", () => {
  it("spawns two feral imps on the default camp, away from the player and each other", () => {
    const { state } = createGame({ openingLog: false });
    const ferals = feralImps(state);
    expect(ferals).toHaveLength(2);
    expect(state.imps).toHaveLength(3);
    expect(state.imps.filter((i) => i.kind === "imp")).toHaveLength(1);
    const positions = [state.player, state.imp, ...ferals.map((f) => f.pos)];
    const keys = positions.map((p) => `${p.x},${p.y}`);
    expect(new Set(keys).size).toBe(positions.length);
    for (const f of ferals) {
      expect(f.kind).toBe("feral");
      expect(/feral/.test(f.id)).toBe(true);
      expect(state.tiles[f.pos.y]![f.pos.x]).toBe("floor");
    }
  });

  it("maps feral kind to the shared CoCX FeralImps rip (not a unique one-off)", () => {
    const m = monsterRuntime("feral");
    expect(m.cls).toBe("FeralImps");
    expect(m.name).toBe("feral imp");
    expect(m.str).toBe(36);
    expect(m.tou).toBe(5);
    expect(m.spe).toBe(10);
    expect(m.inte).toBe(7);
    expect(m.level).toBe(1);
    // Proto HP: 50 + tou*2 + level*15 + bonusHP(100) = 175
    expect(m.hpMax).toBe(175);
    expect(m.dmgMin).toBe(6);
    expect(m.dmgMax).toBe(12);
    expect(monsterRuntime("FeralImps").hpMax).toBe(m.hpMax);
  });

  it("wanders ferals on the seeded rng without entering walls or stacking", () => {
    const { state, rng } = boxedFloor(
      { x: 5, y: 3 },
      { x: 8, y: 3 },
      11,
      [
        { x: 2, y: 2 },
        { x: 2, y: 5 },
      ],
    );
    for (let i = 0; i < 200; i++) {
      tryMove(state, rng, "N", 0);
      if (!state.player.y || state.player.y <= 1) tryMove(state, rng, "S", 0);
      if (state.battle) {
        // End a chance contact so wander can continue.
        state.battle = null;
      }
    }
    for (const actor of state.imps) {
      expect(state.tiles[actor.pos.y]![actor.pos.x]).toBe("floor");
      expect(actor.pos).not.toEqual(state.player);
    }
    const keys = state.imps.map((a) => `${a.pos.x},${a.pos.y}`);
    expect(new Set(keys).size).toBe(state.imps.length);
  });

  it("starts a normal battle when a feral contacts the player (no grapple)", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 8, y: 3 }, 1, [
      { x: 4, y: 3 },
    ]);
    const feral = feralImps(state)[0]!;
    const prefer = preferPlayer(state);
    const result = wanderFeral(state, prefer, feral, 0);
    expect(result.engaged).toBe(true);
    expect(state.grapple).toBeNull();
    expect(state.battle).not.toBeNull();
    expect(state.battle?.enemyKind).toBe("feral");
    expect(state.battle?.enemyId).toBe(feral.id);
    expect(state.battle?.enemyHpMax).toBe(monsterRuntime("feral").hpMax);
    expect(state.player).toEqual({ x: 5, y: 3 });
    expect(feral.pos).toEqual({ x: 4, y: 3 });
  });

  it("starts a normal battle when the player walks into a feral", () => {
    const { state, rng } = boxedFloor({ x: 5, y: 3 }, { x: 8, y: 3 }, 1, [
      { x: 6, y: 3 },
    ]);
    const held = { ...state.player };
    const result = tryMove(state, rng, "E", 0);
    expect(result.ok && result.engaged).toBe(true);
    expect(state.grapple).toBeNull();
    expect(state.battle?.enemyKind).toBe("feral");
    expect(state.player).toEqual(held);

    // Mid-battle WASD does not walk.
    const north = tryMove(state, rng, "N", 0);
    expect(north.ok).toBe(true);
    expect(state.player).toEqual(held);
    expect(state.battle).not.toBeNull();
  });

  it("startBattle for a feral loads CoCX FeralImps HP into the fight", () => {
    const { state } = boxedFloor({ x: 5, y: 3 }, { x: 8, y: 3 }, 1, [
      { x: 4, y: 3 },
    ]);
    const feral = feralImps(state)[0]!;
    expect(startBattle(state, feral)).toBe(true);
    const m = monsterRuntime("feral");
    expect(state.battle?.enemyHp).toBe(m.hpMax);
    expect(state.battle?.enemyHpMax).toBe(m.hpMax);
    expect(state.battle?.enemyLust).toBe(m.lustStart);
    expect(state.log.some((l) => /lvl 1, HP 175/.test(l.text))).toBe(true);
  });

  it("assigns third-person voice to feral #1 and POV to feral #2", () => {
    const { state } = createGame({ openingLog: false });
    const [one, two] = feralImps(state);
    expect(one?.voice).toBe("third");
    expect(two?.voice).toBe("pov");
  });
});
