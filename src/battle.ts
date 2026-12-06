/**
 * Battle subscene (v6). Turn-based, standard CoC-style placeholder numbers
 * (see PH_BATTLE_* in placeholders.ts). The existing Actions panel is the
 * action menu, the bottom event log is the turn log, and the center area
 * shows the combatants. Win, loss and flee return to the overworld.
 *
 * A normal imp loss opens the position sim. Feral losses and every victory
 * still open the ripped CoCX outcome scene. Contact starts combat: walking into any foe, or a foe
 * wandering into you. Feral imps use the shared CoCX FeralImps rip stats —
 * no ASCII-only strafe grapple.
 */
import {
  setEncounterSceneHandler,
  setImpContactHandler,
  impAt,
  impBumpLust,
  isEventPending,
  isGrappled,
  pushLog,
  stepImpAway,
} from "./game";
import { getAppearance } from "./appearance";
import {
  PH_BATTLE_ATTACK_HIT_PCT,
  PH_BATTLE_ATTACK_RAND,
  PH_BATTLE_ATTACK_STR_MULT,
  PH_BATTLE_ENEMY_FATIGUE_MAX,
  PH_BATTLE_ENEMY_FATIGUE_PER_TURN,
  PH_BATTLE_FERAL_HIT_PCT,
  PH_BATTLE_FLEE_PCT,
  PH_BATTLE_FLEE_STUN_TURNS,
  PH_BATTLE_IMP_HIT_PCT,
  PH_BATTLE_IMP_SPELL_PCT,
  PH_BATTLE_LOSS_HP_FRAC,
  PH_BATTLE_LOSS_LUST_CAP,
  PH_BATTLE_TEASE_BASE,
  PH_BATTLE_TEASE_FATIGUE,
  PH_BATTLE_TEASE_HIT_PCT,
  PH_BATTLE_TEASE_RAND,
  PH_BATTLE_WIN_STUN_TURNS,
  PH_IMP_BUMP_COOLDOWN_STEPS,
} from "./placeholders";
import type { Rng } from "./rng";
import { play as playSound } from "./sounds";
import { openImpLossSim } from "./loss-sim";
import { openScene } from "./scenes/runner";
import { library } from "./scenes/library";
import { snapshotMonster } from "./scenes/cocx";
import { grantItem, rollFind } from "./finds";
import { noteBattle } from "./journal";
import { applyItemStep } from "./scenes/cocx";
import { itemInfo, monsterRuntime, outcomeSceneId } from "./scenes/cocx_data";
import type { BattleState, Dir, GameState, ImpActor, LogKind } from "./types";
import { CARDINALS, DIR_DELTA } from "./types";

/** Normalize kind for runtime (feral alias; class names pass through). */
function kindOf(kind: string): string {
  return kind;
}

function isFeralKind(kind: string): boolean {
  return kind === "feral" || kind === "FeralImps";
}

export type BattleAction = "attack" | "tease" | "item" | "flee";

export const BATTLE_ACTIONS: { id: BattleAction; label: string; key: string }[] = [
  { id: "attack", label: "Attack", key: "1" },
  { id: "tease", label: "Tease", key: "2" },
  { id: "item", label: "Item", key: "3" },
  { id: "flee", label: "Flee", key: "4" },
];

export function keyToBattleAction(key: string): BattleAction | null {
  const hit = BATTLE_ACTIONS.find((a) => a.key === key);
  return hit ? hit.id : null;
}

export function inBattle(state: GameState): boolean {
  return state.battle != null;
}

export function canStartBattle(state: GameState): boolean {
  return !state.battle && !state.lossSim && !isGrappled(state) && !isEventPending(state);
}

/** The foe the player is walking into, if combat can start (any kind, not stunned). */
export function bumpedRegularImp(state: GameState, dir: Dir): ImpActor | undefined {
  if (!canStartBattle(state)) return undefined;
  const d = DIR_DELTA[dir];
  const occ = impAt(state, state.player.x + d.x, state.player.y + d.y);
  return occ && occ.stunBeatsLeft <= 0 ? occ : undefined;
}

/** First imp (any kind) on a cardinal neighbor. Used by the F (fight) key. */
export function adjacentImp(state: GameState): ImpActor | undefined {
  for (const dir of CARDINALS) {
    const d = DIR_DELTA[dir];
    const occ = impAt(state, state.player.x + d.x, state.player.y + d.y);
    if (occ) return occ;
  }
  return undefined;
}

export function enemyNameOf(imp: ImpActor): string {
  const m = monsterRuntime(kindOf(imp.kind));
  return getAppearance(imp.id, imp.kind).name || m.name || imp.kind;
}

export function startBattle(state: GameState, imp: ImpActor): boolean {
  if (!canStartBattle(state)) return false;
  const m = monsterRuntime(kindOf(imp.kind));
  const battle: BattleState = {
    enemyId: imp.id,
    enemyKind: imp.kind,
    enemyName: enemyNameOf(imp) || m.name,
    turn: 1,
    enemyHp: m.hpMax,
    enemyHpMax: m.hpMax,
    enemyLust: m.lustStart,
    enemyLustMax: m.lustMax,
    enemyFatigue: 0,
    enemyFatigueMax: PH_BATTLE_ENEMY_FATIGUE_MAX,
  };
  state.battle = battle;
  logB(state, `=== BATTLE: You vs ${battle.enemyName} (lvl ${m.level}, HP ${m.hpMax}) ===`, "system");
  playSound("battle_start");
  return true;
}

function logB(state: GameState, text: string, kind: LogKind): void {
  pushLog(state, { text, kind });
}

function roll(rng: Rng, pct: number): boolean {
  return rng.int(100) < pct;
}

export interface BattleStep {
  /** False if the action was refused (no turn spent). */
  acted: boolean;
  ended: "win" | "loss" | "flee" | null;
}

/** Run one player action, then the enemy's reply. */
export function battleAction(
  state: GameState,
  rng: Rng,
  action: BattleAction,
  _nowMs: number,
): BattleStep {
  const b = state.battle;
  if (!b || isGrappled(state)) return { acted: false, ended: null };
  const t = `T${b.turn}`;
  const foe = b.enemyName;
  const s = state.stats;

  const foeStats = monsterRuntime(kindOf(b.enemyKind));

  if (action === "item") {
    const usable = firstUsableItem(state);
    if (!usable) {
      logB(state, `${t} You: Item - you have no usable items. (No turn spent.)`, "system");
      return { acted: false, ended: null };
    }
    const sceneId = `item_use_${usable.key.toLowerCase()}`;
    if (library.scenes.has(sceneId)) {
      // The scene consumes the item. @camp only clears the scene, so the fight stays.
      logB(state, `${t} You: Item -> ${usable.name}.`, "system");
      openScene(state, rng, sceneId);
      return { acted: false, ended: null };
    }
    const k = `item.${usable.key}`;
    state.flags[k] = Math.max(0, Number(state.flags[k] || 0) - 1);
    state.flags["item.last"] = usable.key;
    const stepped = applyItemStep(state, usable.key);
    logB(state, `${t} You: Item -> used ${usable.name}. ${stepped}`, "system");
  }

  if (action === "tease" && s.fatigue + PH_BATTLE_TEASE_FATIGUE > s.fatigueMax) {
    logB(state, `${t} You: Tease - too tired. (No turn spent.)`, "system");
    return { acted: false, ended: null };
  }

  // ---- player turn ----
  if (action === "attack") {
    if (roll(rng, PH_BATTLE_ATTACK_HIT_PCT)) {
      const dmg = Math.max(
        1,
        Math.floor(s.str * PH_BATTLE_ATTACK_STR_MULT) +
          rng.intInclusive(0, PH_BATTLE_ATTACK_RAND) -
          foeStats.armor,
      );
      b.enemyHp = Math.max(0, b.enemyHp - dmg);
      logB(state, `${t} You: Attack -> hit ${foe} for ${dmg} damage. (${foe} HP ${b.enemyHp}/${b.enemyHpMax})`, "combat");
      playSound("battle_hit");
    } else {
      logB(state, `${t} You: Attack -> miss.`, "combat");
    }
  } else if (action === "tease") {
    s.fatigue = Math.min(s.fatigueMax, s.fatigue + PH_BATTLE_TEASE_FATIGUE);
    if (roll(rng, PH_BATTLE_TEASE_HIT_PCT)) {
      const dmg =
        PH_BATTLE_TEASE_BASE + Math.ceil(s.lib / 10) + rng.intInclusive(0, PH_BATTLE_TEASE_RAND);
      b.enemyLust = Math.min(b.enemyLustMax, b.enemyLust + dmg);
      logB(state, `${t} You: Tease -> ${foe} lust +${dmg}. (${foe} lust ${b.enemyLust}/${b.enemyLustMax})`, "lust");
      playSound("battle_hit");
    } else {
      logB(state, `${t} You: Tease -> no effect.`, "lust");
    }
  } else if (action === "flee") {
    if (roll(rng, PH_BATTLE_FLEE_PCT)) {
      logB(state, `${t} You: Flee -> escaped.`, "system");
      playSound("battle_flee");
      endBattleFlee(state, rng);
      return { acted: true, ended: "flee" };
    }
    logB(state, `${t} You: Flee -> failed.`, "combat");
  }

  if (b.enemyHp <= 0) {
    logB(state, `${t} Result: [PLACEHOLDER] ${foe} is beaten and scurries off.`, "system");
    endBattleWin(state, rng);
    return { acted: true, ended: "win" };
  }
  if (b.enemyLust >= b.enemyLustMax) {
    logB(state, `${t} Result: [PLACEHOLDER] ${foe} is too worked up to keep fighting and scurries off.`, "system");
    endBattleWin(state, rng);
    return { acted: true, ended: "win" };
  }
  // The turn she entered is exempt, so a fight that starts at max fatigue is not a loss before she acts.
  // A later turn that ends with fatigue at max is a defeat, after the attack has already landed.
  if (b.turn > 1 && s.fatigue >= s.fatigueMax) {
    logB(state, `${t} Result: You are too exhausted to keep fighting.`, "system");
    endBattleLoss(state, rng, "fatigue");
    return { acted: true, ended: "loss" };
  }

  // ---- enemy turn ----
  const winded = b.enemyFatigue >= b.enemyFatigueMax;
  b.enemyFatigue = Math.min(b.enemyFatigueMax, b.enemyFatigue + PH_BATTLE_ENEMY_FATIGUE_PER_TURN);

  if (isFeralKind(b.enemyKind)) {
    // Shared CoCX FeralImps: claw only (no ASCII strafe-grapple interrupt).
    enemyClaw(state, rng, t, foe, winded, PH_BATTLE_FERAL_HIT_PCT, foeStats.dmgMin, foeStats.dmgMax);
  } else if (b.enemyKind === "imp" && roll(rng, PH_BATTLE_IMP_SPELL_PCT)) {
    if (roll(rng, PH_BATTLE_IMP_HIT_PCT)) {
      const gain = impBumpLust(s.lib, s.cor);
      s.lust = Math.min(s.lustMax, s.lust + gain);
      logB(state, `${t} ${foe}: Lust spell -> your lust +${gain}. (lust ${s.lust}/${s.lustMax})`, "lust");
    } else {
      logB(state, `${t} ${foe}: Lust spell -> fizzles.`, "lust");
    }
  } else {
    enemyClaw(state, rng, t, foe, winded, PH_BATTLE_IMP_HIT_PCT, foeStats.dmgMin, foeStats.dmgMax);
  }

  if (s.hp <= 0) {
    logB(state, `${t} Result: [PLACEHOLDER] You are beaten down.`, "system");
    endBattleLoss(state, rng, "hp");
    return { acted: true, ended: "loss" };
  }
  if (s.lust >= s.lustMax) {
    logB(state, `${t} Result: [PLACEHOLDER] You are too aroused to keep fighting.`, "system");
    endBattleLoss(state, rng, "lust");
    return { acted: true, ended: "loss" };
  }

  b.turn += 1;
  return { acted: true, ended: null };
}

function enemyClaw(
  state: GameState,
  rng: Rng,
  t: string,
  foe: string,
  winded: boolean,
  hitPct: number,
  min: number,
  max: number,
): void {
  const s = state.stats;
  if (roll(rng, hitPct)) {
    let dmg = rng.intInclusive(min, max);
    if (winded) dmg = Math.max(1, Math.floor(dmg / 2));
    s.hp = Math.max(0, s.hp - dmg);
    logB(state, `${t} ${foe}: Claw -> hits you for ${dmg} damage. (HP ${s.hp}/${s.hpMax})`, "combat");
  } else {
    logB(state, `${t} ${foe}: Claw -> miss.`, "combat");
  }
}

/** First inventory consumable with count > 0 (lib key). */
export function firstUsableItem(state: GameState): { key: string; name: string } | null {
  for (const [k, v] of Object.entries(state.flags)) {
    if (!k.startsWith("item.") || k === "item.last") continue;
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 0) continue;
    const key = k.slice(5);
    const info = itemInfo(key);
    if (info && info.kind !== "consumable" && info.kind !== "useable") continue;
    return { key, name: info?.name ?? key };
  }
  return null;
}

function endBattleWin(state: GameState, rng: Rng): void {
  const b = state.battle;
  if (!b) return;
  const enemy = state.imps.find((i) => i.id === b.enemyId);
  const m = monsterRuntime(kindOf(b.enemyKind));
  const xp = m.xp;
  const gems = rng.intInclusive(m.gemsMin, m.gemsMax);
  state.stats.xp += xp;
  state.stats.gems += gems;
  grantItem(state, rollFind(rng));
  noteBattle(state, "win");
  logB(state, `=== BATTLE WON: +${xp} XP, +${gems} gems ===`, "loot");
  playSound("battle_win");
  snapshotMonster(state, b.enemyKind, b.enemyHp, b.enemyLust);
  state.battle = null;
  if (enemy) leave(state, rng, enemy, PH_BATTLE_WIN_STUN_TURNS);
  openScene(state, rng, outcomeSceneId(b.enemyKind, true));
}

function endBattleFlee(state: GameState, rng: Rng): void {
  const b = state.battle;
  if (!b) return;
  const enemy = state.imps.find((i) => i.id === b.enemyId);
  logB(state, "=== BATTLE OVER: you got away ===", "system");
  state.battle = null;
  if (enemy) leave(state, rng, enemy, PH_BATTLE_FLEE_STUN_TURNS);
}

/** Enemy backs off the player's tile area; regular imp gets the normal bump cooldown. */
function leave(state: GameState, rng: Rng, enemy: ImpActor, stunTurns: number): void {
  if (enemy.ephemeral) {
    state.imps = state.imps.filter((i) => i.id !== enemy.id);
    return;
  }
  stepImpAway(state, rng, enemy);
  if (isFeralKind(enemy.kind)) {
    enemy.stunBeatsLeft = Math.max(enemy.stunBeatsLeft, stunTurns);
  } else {
    state.bumpCooldown = Math.max(state.bumpCooldown, PH_IMP_BUMP_COOLDOWN_STEPS);
  }
}

/**
 * A normal imp loss opens the position sim. Feral losses open the ripped
 * scene, with lust at max so body-gated outcome menus fire.
 */
function endBattleLoss(state: GameState, rng: Rng, _reason: "hp" | "lust" | "fatigue"): void {
  const b = state.battle;
  if (!b) return;
  const enemy = state.imps.find((i) => i.id === b.enemyId);
  const s = state.stats;
  s.hp = Math.max(s.hp, Math.ceil(s.hpMax * PH_BATTLE_LOSS_HP_FRAC));
  // Outcome menus (imp_rapes_you, …) gate on lust >= maxOverLust().
  s.lust = Math.max(s.lust, s.lustMax);
  noteBattle(state, "loss");
  playSound("battle_lose");
  logB(state, "=== BATTLE LOST ===", "system");
  snapshotMonster(state, b.enemyKind, b.enemyHp, b.enemyLust);
  const impLoss = !isFeralKind(b.enemyKind) && (b.enemyKind === "imp" || b.enemyKind === "Imp");
  state.battle = null;
  if (enemy) leave(state, rng, enemy, PH_BATTLE_FLEE_STUN_TURNS);
  if (impLoss) openImpLossSim(state);
  else openScene(state, rng, outcomeSceneId(b.enemyKind, false));
  // sexReward zeros lust; if nothing opened, clamp for the overworld.
  // The imp sim keeps the raised lust until the player ends it.
  if (!state.scene && !state.lossSim) s.lust = Math.min(s.lust, PH_BATTLE_LOSS_LUST_CAP);
}

// The regular imp walking into the player starts a battle (replaces the old bump scene).
setImpContactHandler((state, imp) => startBattle(state, imp));
// Explore / Search / sleep invasion → open ripped encounter scenes (then `[do combat]`).
setEncounterSceneHandler((state, rng, sceneId) => openScene(state, rng, sceneId));
