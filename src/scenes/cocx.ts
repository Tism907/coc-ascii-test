/**
 * CoCX support for scenes ripped by tools/rip_cocx.py.
 *
 * - extra player helpers the rip calls (hasCock(), gender(), maxOverLust(), ...)
 *   on top of body.ts's bodyHelper
 * - monster.* values and monster_* helpers, read from the last fight
 *   (battle.ts snapshots the foe into flags "monster.*" when a fight ends)
 * - `fx name(args)` side effects (sexReward, cuntChange, knockUp, createPerk, ...)
 *
 * CoC keeps perks, status effects and items on the player object; the proto
 * keeps them as flags: "perk.X", "status.X", "item.X" (count), "key.X".
 *
 * Numbers marked PLACEHOLDER are stand-ins until the real CoC formulas land.
 */
import type { GameState } from "../types";
import type { Value } from "./expr";
import { tickPregnancy } from "../pregnancy";
import { grantPerk, monsterRuntime, perkKey, type MonsterRuntime } from "./cocx_data";

/** Kind → runtime stats (backed by content/cocx_data/monsters.json). */
export const COCX_MONSTERS: Record<string, MonsterRuntime> = {
  imp: monsterRuntime("imp"),
  feral: monsterRuntime("feral"),
};

/** Record the foe for scenes that run after the fight (monster.hp, monster_cockArea(0), ...). */
export function snapshotMonster(state: GameState, kind: string, hp: number, lust: number): void {
  const m = monsterRuntime(kind);
  state.flags["monster.kind"] = kind;
  state.flags["monster.cls"] = m.cls;
  state.flags["monster.name"] = m.name;
  state.flags["monster.hp"] = hp;
  state.flags["monster.lust"] = lust;
  state.flags["monster.level"] = m.level;
}

function monsterData(state: GameState) {
  return monsterRuntime(String(state.flags["monster.kind"] ?? "imp"));
}

function num(v: Value, d = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function hasKind(state: GameState, kind: "cock" | "cunt"): boolean {
  return state.body.genital1.kind === kind || state.body.genital2.kind === kind;
}

/** Player / monster helpers beyond bodyHelper. Returns undefined when unknown. */
export function cocxHelper(state: GameState, name: string, args: Value[]): Value {
  const b = state.body;
  const f = b.fields;
  const s = state.stats;
  switch (name) {
    case "hasCock":
      return hasKind(state, "cock") && b.cocks.length > 0;
    case "hasVagina":
      return hasKind(state, "cunt");
    case "gender": // CoC: 0 none, 1 male, 2 female, 3 herm
      return (hasKind(state, "cock") ? 1 : 0) + (hasKind(state, "cunt") ? 2 : 0);
    case "isMale":
      return hasKind(state, "cock") && !hasKind(state, "cunt");
    case "isFemale":
      return hasKind(state, "cunt") && !hasKind(state, "cock");
    case "isHerm":
      return hasKind(state, "cock") && hasKind(state, "cunt");
    case "isGenderless":
      return !hasKind(state, "cock") && !hasKind(state, "cunt");
    case "cockTotal":
      return hasKind(state, "cock") ? b.cocks.length : 0;
    case "vaginaCount":
      return hasKind(state, "cunt") ? 1 : 0;
    case "balls":
      return num(f.coc_balls);
    case "hasBalls":
      return num(f.coc_balls) > 0;
    case "breastRows":
    case "bRows":
      return b.breasts?.length || b.breastRows.length;
    case "breastRating":
      return b.breasts[Math.floor(num(args[0]))]?.rating ?? b.breastRows[Math.floor(num(args[0]))] ?? 0;
    case "hasBreasts":
      return b.breastRows.some((r) => r > 0);
    case "totalNipples":
      return b.breastRows.length * 2;
    case "averageNipplesPerBreast":
    case "nipplesPerBreast":
      return 1;
    case "fuckableNipples":
    case "hasFuckableNipples":
      return Boolean(f.coc_fuckableNipples);
    case "lactationMultiplier":
    case "biggestLactation":
      return num(f.coc_lactation);
    case "isLactating":
      return num(f.coc_lactation) > 0;
    case "lactationQ":
      return num(f.coc_lactation) * 100; // PLACEHOLDER
    case "thickestCockThickness":
      return b.cocks.reduce((m, c) => Math.max(m, c.thickness), 0);
    case "smallestCockIndex": {
      let best = 0;
      b.cocks.forEach((c, i) => {
        if (c.length * c.thickness < b.cocks[best]!.length * b.cocks[best]!.thickness) best = i;
      });
      return best;
    }
    case "countCocksWithType":
      return b.cocks.filter((c) => c.type === String(args[0])).length;
    case "findCockWithType":
      return b.cocks.findIndex((c) => c.type === String(args[0]));
    case "isVirgin":
      return hasKind(state, "cunt") ? (b.genital1.kind === "cunt" ? b.genital1.virgin : b.genital2.virgin) : true;
    case "vaginalCapacity":
      return num(f.coc_vaginalCapacity, 30); // PLACEHOLDER (CoC: looseness/wetness/bonus)
    case "analCapacity":
      return num(f.coc_analCapacity, 20); // PLACEHOLDER
    case "vaginalWetness":
      return num(f.coc_vaginalWetness, 1);
    case "vaginalLooseness":
      return num(f.coc_vaginalLooseness, 0);
    case "analLooseness":
      return num(f.coc_analLooseness, 0);
    case "maxLust":
    case "maxOverLust":
      return s.lustMax;
    case "maxHP":
      return s.hpMax;
    case "isTaur":
    case "isNaga":
    case "isGoo":
    case "isGoblinoid":
    case "isAlraune":
    case "isLiliraune":
    case "canOvipositBee":
    case "hasSheath":
    case "hasMuzzle":
    case "hasBeard":
    case "hasPartialCoat":
      return Boolean(f[`coc_${name}`]);
    case "isBiped":
      return !f.coc_isTaur && !f.coc_isNaga;
    case "hasTail":
      return Boolean(f.coc_tail);
    case "isPregnant":
    case "hasVisiblePregnancy":
      return Boolean(state.flags["preg.type"]);
    case "canGetPregnant":
      return hasKind(state, "cunt") && !state.flags["preg.type"];
    case "enemiesKillCount":
      return num(state.flags.IMPS_KILLED) + num(state.flags.GOBLINS_KILLED);
    case "corruptionTolerance":
      return num(f.coc_corruptionTolerance, 0);
    case "keyItem":
      return state.flags[`key.${String(args[0])}`] ? 0 : -1; // CoC: index or -1
    case "statusv":
      return num(state.flags[`statusv.${String(args[0])}.${num(args[1], 1)}`]);
    case "perkv":
      return num(state.flags[`perkv.${String(args[0])}.${num(args[1], 1)}`]);
    case "isRace":
      return String(f.coc_race ?? "HUMAN") === String(args[0]);
    case "cockNoun":
      return String(args[0] ?? "").toLowerCase() === "human" ? "cock" : `${String(args[0] ?? "").toLowerCase()}-cock`;
    case "sqrt":
      return Math.sqrt(num(args[0]));
    case "floor":
      return Math.floor(num(args[0]));
    case "round":
      return Math.round(num(args[0]));
    case "growCock":
      return applyGrowCock(state, num(args[0]), num(args[1]));
    case "lastGrow":
      return lastGrowAmt;
    case "longestCockLength":
      return b.cocks.reduce((m, c) => Math.max(m, c.length), 0);
    case "min":
      return Math.min(...args.map((a) => num(a)));
    case "max":
      return Math.max(...args.map((a) => num(a)));
    // ---- monster (last foe)
    case "monster_cockArea":
    case "monster_biggestCockArea": {
      const m = monsterData(state);
      const i = Math.max(0, Math.floor(num(args[0])));
      const c = m.cocks[i] ?? m.cocks[0] ?? { length: m.cockLength, thickness: m.cockThickness };
      if (name === "monster_biggestCockArea") {
        return m.cocks.reduce((best, cock) => Math.max(best, cock.length * cock.thickness), c.length * c.thickness);
      }
      return c.length * c.thickness;
    }
    case "monster_cockLength": {
      const m = monsterData(state);
      const i = Math.max(0, Math.floor(num(args[0])));
      return (m.cocks[i] ?? m.cocks[0])?.length ?? m.cockLength;
    }
    case "monster_analCapacity":
      return monsterData(state).analCapacity;
    case "monster_vaginalCapacity":
      return 0;
    case "monster_hasCock":
      return true;
    case "monster_hasVagina":
      return false;
    case "monsterIs":
    case "monster_is":
      return monsterData(state).cls === String(args[0]);
    case "skinDesc":
      return String(b.skin?.desc || f.coc_skinDesc || "skin");
    case "sleepInCabin":
      // Proto: cabin present when camp flag set (CoCX camp.sleepInCabin()).
      return Boolean(state.flags["camp.cabin"] || f.coc_sleepInCabin);
    case "maxDemonBonesStored": {
      // CoCX CampMakeWinions.maxDemonBonesStored — base 100 + perk bumps.
      let n = 100;
      if (state.flags["perk.BoneSoul"]) n += 100;
      if (state.flags["perk.Equilibrium"]) n = Math.floor((n + 10) * 1.1);
      return n;
    }
    case "wearingLustyMaidensArmor": {
      const armor = String(f.coc_armorName ?? state.flags["equip.armor"] ?? "").toLowerCase();
      return /lusty\s*maiden|lmarmor|succubus/.test(armor);
    }
  }
  return undefined;
}

/** `monster.<x>` / `perk.X` / `status.X` / `item.X` lookups. Undefined = unknown. */
export function cocxGet(state: GameState, path: string[]): Value {
  const [head, ...rest] = path;
  if (path.length === 1 && head === "hasarmor") return !state.body.fields.coc_naked;
  if (head === "perk" || head === "status") return Boolean(state.flags[`${head}.${rest.join(".")}`]);
  if (head === "item") return Number(state.flags[`item.${rest.join(".")}`] ?? 0) > 0;
  if (head === "sceneHunter") {
    // CoCX SceneHunter toggles; default other=true so alternate win menus appear.
    if (rest[0] === "other") return state.flags["sceneHunter.other"] !== false;
    return Boolean(state.flags[`sceneHunter.${rest.join(".")}`]);
  }
  if (head === "monster") {
    if (rest[0] === "status") return Boolean(state.flags[`monster.status.${rest[1]}`]);
    if (state.battle && rest[0] === "hp") return state.battle.enemyHp;
    if (state.battle && rest[0] === "lust") return state.battle.enemyLust;
    const v = state.flags[`monster.${rest.join(".")}`];
    if (v !== undefined) return v;
    if (rest[0] === "name") return monsterData(state).name;
    if (rest[0] === "cls" || rest[0] === "class") return monsterData(state).cls;
    return 0;
  }
  if (head === "time") {
    // The proto's camp clock (state.day / state.minuteOfDay).
    if (rest[0] === "hours") return Math.floor(state.minuteOfDay / 60);
    if (rest[0] === "days") return state.day;
    if (rest[0] === "minutes") return state.minuteOfDay % 60;
  }
  if (head === "player") {
    const k = rest[0];
    const f = state.body.fields;
    if (k === "tallness") return Number(f.coc_tallness ?? 69);
    if (k === "ballSize") return Number(f.coc_ballSize ?? 1);
    if (k === "femininity") return Number(f.coc_femininity ?? 50);
    if (k === "hunger") return Number(f.stat_hunger ?? 50);
    if (k === "inHeat" || k === "inRut") return Boolean(f[`coc_${k}`]);
    if (k === "hairLength") return Number(f.coc_hairLength ?? 1);
    if (k === "clitLength") return Number(f.coc_clitLength ?? 0.5);
    if (k === "corruptionTolerance") return Number(f.coc_corruptionTolerance ?? 0);
    if (k === "teaseLevel") return Number(f.coc_teaseLevel ?? 0);
    if (k === "wis") return Number(f.stat_wis ?? 10);
    if (k === "shieldName") return String(f.coc_shieldName ?? "nothing");
    if (k === "weaponName") return String(f.coc_weaponName ?? "fists");
    if (k === "armorName") return String(f.coc_armorName ?? "clothes");
    if (k === "bodyColor") return String(f.coc_bodyColor ?? "light");
    if (k === "name") return String(f.coc_name ?? "Champion");
    if (k === "skinDesc") return String(state.body.skin?.desc || f.coc_skinDesc || "skin");
    // Any other CoC player property (tailType, lowerBody, armorDef, tongue.type ...): read
    // body field coc_<path> when the proto has one; otherwise unknown (reported as unresolved).
    const fk = `coc_${rest.join(".")}`;
    if (fk in f) return f[fk] as Value;
  }
  return undefined;
}

type Fx = (state: GameState, args: Value[]) => boolean | void;

/** One sip moves the body a little. A single use is not a full transformation. */
export function applyItemStep(state: GameState, key: string): string {
  const b = state.body;
  const cock = b.cocks[0];
  switch (key) {
    case "INCUBID":
      if (cock) cock.length = Math.round((cock.length + 0.5) * 10) / 10;
      state.stats.cor = Math.min(100, state.stats.cor + 1);
      return cock ? "It lengthens a little. Corruption +1." : "It warms you. Corruption +1.";
    case "P_DRAFT":
      if (cock && cock.length > 1) cock.length = Math.round((cock.length - 0.3) * 10) / 10;
      state.stats.cor = Math.max(0, state.stats.cor - 1);
      return "The heat eases a little.";
    case "SUCMILK":
      if (b.breasts.length) b.breasts[0]!.rating = Math.min(30, b.breasts[0]!.rating + 1);
      else b.breastRows[0] = Math.min(30, (b.breastRows[0] ?? 0) + 1);
      if (b.breasts.length) b.breastRows = b.breasts.map((r) => r.rating);
      return "Your chest swells by a cup.";
    case "P_S_MLK":
      if (b.breasts.length && b.breasts[0]!.rating > 0) b.breasts[0]!.rating -= 1;
      else if ((b.breastRows[0] ?? 0) > 0) b.breastRows[0] = (b.breastRows[0] ?? 0) - 1;
      if (b.breasts.length) b.breastRows = b.breasts.map((r) => r.rating);
      return "Your chest eases by a cup.";
    case "SDELITE":
      state.stats.lib = Math.min(100, state.stats.lib + 1);
      state.stats.sens = Math.min(100, state.stats.sens + 1);
      return "Libido +1. Sensitivity +1.";
    case "L_DRAFT":
      b.fields.coc_lactation = Number(b.fields.coc_lactation ?? 0) + 1;
      return "Your chest feels a little heavier.";
    case "REDUCTO":
      if (b.breasts.length && b.breasts[0]!.rating > 0) {
        b.breasts[0]!.rating -= 1;
        b.breastRows = b.breasts.map((r) => r.rating);
      } else if (cock && cock.length > 1) cock.length = Math.round((cock.length - 0.5) * 10) / 10;
      return "Something shrinks, just a little.";
    case "OVIELIX":
      state.flags["item.ovielixSips"] = Number(state.flags["item.ovielixSips"] || 0) + 1;
      return "Your belly feels a little heavier.";
    default:
      return "You feel a faint tingle, and nothing more.";
  }
}

function setVirgin(state: GameState, kind: "cock" | "cunt"): void {
  const b = state.body;
  if (b.genital1.kind === kind) b.genital1.virgin = false;
  if (b.genital2.kind === kind) b.genital2.virgin = false;
  if (kind === "cunt") for (const v of b.vaginas) v.virgin = false;
}

/** One scene render applies each growCock(index, delta) once; later reads return that amount. */
let growMemo = new Map<string, number>();
let lastGrowAmt = 0;
/** Same roll id is one inlined CoC local, so every read in the scene returns the first result. */
let rollMemo = new Map<string, number>();

export function resetSceneFxMemo(): void {
  growMemo = new Map();
  lastGrowAmt = 0;
  rollMemo = new Map();
}

export function memoRoll(id: string, roll: () => number): number {
  if (!id) return roll();
  const hit = rollMemo.get(id);
  if (hit !== undefined) return hit;
  const v = roll();
  rollMemo.set(id, v);
  return v;
}

function applyGrowCock(state: GameState, index: number, delta: number): number {
  const key = `${index}:${delta}`;
  const hit = growMemo.get(key);
  if (hit !== undefined) return hit;
  const cock = state.body.cocks[Math.max(0, Math.floor(index))];
  if (!cock || !delta) {
    growMemo.set(key, 0);
    lastGrowAmt = 0;
    return 0;
  }
  const grown = Math.round(delta * 10) / 10;
  cock.length = Math.max(0.5, Math.round((cock.length + grown) * 10) / 10);
  growMemo.set(key, grown);
  lastGrowAmt = grown;
  return grown;
}

/** Side effects. Return false when the effect is only partly modelled (reported as unresolved). */
export const COCX_FX: Record<string, Fx> = {
  sexReward: (st) => {
    // CoC: orgasm + fluid/libido bookkeeping. Proto: orgasm.
    st.stats.lust = 0;
    st.body.fields.coc_hoursSinceCum = 0;
  },
  orgasm: (st) => {
    st.stats.lust = 0;
    st.body.fields.coc_hoursSinceCum = 0;
  },
  cuntChange: (st, a) => {
    setVirgin(st, "cunt");
    const area = num(a[0]);
    const cap = num(st.body.fields.coc_vaginalCapacity, 30);
    if (area > cap) st.body.fields.coc_vaginalCapacity = Math.round(cap + (area - cap) / 2);
  },
  buttChange: (st, a) => {
    st.body.fields.coc_analVirgin = false;
    const area = num(a[0]);
    const cap = num(st.body.fields.coc_analCapacity, 20);
    if (area > cap) st.body.fields.coc_analCapacity = Math.round(cap + (area - cap) / 2);
  },
  loseVirginity: (st, a) => setVirgin(st, a[0] === "cock" ? "cock" : "cunt"),
  knockUp: (st, a) => {
    if (!st.flags["preg.type"] && (st.body.genital1.kind === "cunt" || st.body.genital2.kind === "cunt")) {
      st.flags["preg.type"] = String(a[0] ?? "IMP");
      st.flags["preg.incubation"] = String(a[1] ?? "");
    }
  },
  createPerk: (st, a) => {
    grantPerk(st, String(a[0]), a.slice(1).map((v) => num(v, NaN)));
  },
  removePerk: (st, a) => {
    delete st.flags[`perk.${perkKey(String(a[0]))}`];
  },
  createStatusEffect: (st, a) => {
    st.flags[`status.${String(a[0])}`] = true;
    a.slice(1, 5).forEach((v, i) => {
      if (Number.isFinite(Number(v))) st.flags[`statusv.${String(a[0])}.${i + 1}`] = Number(v);
    });
  },
  removeStatusEffect: (st, a) => {
    delete st.flags[`status.${String(a[0])}`];
  },
  addPerkValue: (st, a) => {
    const k = `perkv.${String(a[0])}.${num(a[1], 1)}`;
    st.flags[k] = num(st.flags[k]) + num(a[2]);
  },
  takeItem: (st, a) => {
    const k = `item.${String(a[0])}`;
    st.flags[k] = num(st.flags[k]) + 1;
  },
  destroyItems: (st, a) => {
    const k = `item.${String(a[0])}`;
    st.flags[k] = Math.max(0, num(st.flags[k]) - num(a[1], 1));
  },
  consumeItem: (st, a) => {
    const k = `item.${String(a[0])}`;
    st.flags[k] = Math.max(0, num(st.flags[k]) - num(a[1], 1));
  },
  refillHunger: (st, a) => {
    st.body.fields.stat_hunger = Math.min(100, num(st.body.fields.stat_hunger, 50) + num(a[0]));
  },
  takePhysDamage: (st, a) => {
    st.stats.hp = Math.max(0, st.stats.hp - num(a[0]));
  },
  HPChange: (st, a) => {
    st.stats.hp = Math.max(0, Math.min(st.stats.hpMax, st.stats.hp + num(a[0])));
  },
  takeLustDamage: (st, a) => {
    st.stats.lust = Math.min(st.stats.lustMax, st.stats.lust + num(a[0]));
  },
  boostLactation: (st, a) => {
    st.body.fields.coc_lactation = num(st.body.fields.coc_lactation) + num(a[0]);
  },
  milked: () => {},
  growTits: (st, a) => {
    const delta = Math.round(num(a[0]));
    if (st.body.breasts.length) {
      st.body.breasts[0].rating = Math.max(0, st.body.breasts[0].rating + delta);
      st.body.breastRows = st.body.breasts.map((r) => r.rating);
    } else if (st.body.breastRows.length) {
      st.body.breastRows[0] = Math.max(0, (st.body.breastRows[0] ?? 0) + delta);
    }
  },
  growCock: (st, a) => {
    applyGrowCock(st, num(a[0]), num(a[1]));
  },
  looseness: (st, a) => {
    const delta = num(a[1], 1);
    if (String(a[0]) === "ass") {
      st.body.ass.analLooseness = Math.max(0, st.body.ass.analLooseness + delta);
      st.body.fields.coc_analLooseness = st.body.ass.analLooseness;
      return;
    }
    if (st.body.vaginas[0]) {
      st.body.vaginas[0].looseness = Math.max(0, st.body.vaginas[0].looseness + delta);
    }
    st.body.fields.coc_vaginalLooseness = Math.max(0, num(st.body.fields.coc_vaginalLooseness) + delta);
  },
  todo: () => false,
  stepItem: (st, a) => {
    applyItemStep(st, String(a[0] ?? ""));
  },
  useItem: (st, a) => {
    const key = String(a[0] ?? "");
    st.flags["item.last"] = key;
    applyItemStep(st, key);
    const fk = `item.${key}`;
    st.flags[fk] = Math.max(0, num(st.flags[fk]) - num(a[1], 1));
  },
  // Flavour-only in the proto: recorded as resolved no-ops.
  purifyDemonBonus: () => {},
  QueenOfTheForestDemonBonus: () => {},
  slimeFeed: () => {},
  dumpEggs: () => {},
  addStatusValue: (st, a) => {
    const k = `statusv.${String(a[0])}.${num(a[1], 1)}`;
    st.flags[k] = num(st.flags[k]) + num(a[2]);
  },
  changeStatusValue: (st, a) => {
    st.flags[`statusv.${String(a[0])}.${num(a[1], 1)}`] = num(a[2]);
  },
  createKeyItem: (st, a) => {
    st.flags[`key.${String(a[0])}`] = true;
  },
  removeKeyItem: (st, a) => {
    delete st.flags[`key.${String(a[0])}`];
  },
  advanceMinutes: (st, a) => {
    const mins = Math.max(0, num(a[0]));
    const total = st.minuteOfDay + mins;
    st.day += Math.floor(total / 1440);
    st.minuteOfDay = total % 1440;
    tickPregnancy(st, mins);
  },
  fatigue: (st, a) => {
    st.body.fields.coc_fatigue = Math.max(0, num(st.body.fields.coc_fatigue) + num(a[0]));
  },
  addCurse: () => false,
};
