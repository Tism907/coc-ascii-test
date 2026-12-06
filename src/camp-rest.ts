/**
 * Camp Rest / Sleep / Wait — simplified CoCX Camp.as recovery.
 * Full follower/cabin/hunger branches deferred (see docs/world-map-camp-plan.md).
 */
import { maxHp } from "./defaults";
import { atCampSite } from "./camp-site";
import { sleepRecap } from "./journal";
import type { GameState } from "./types";

const DAWN_HOUR = 6;

/** Uninterrupted rest bonus: +50% stacking per hour after the first (CoCX acceleratingRecoveryFactor). */
export function acceleratingRecoveryFactor(hours: number): number {
  const h = Math.max(0, hours);
  return h + 0.5 * (h * (h - 1) / 2);
}

/** Minutes from current clock to next 06:00 (same-day or wrap). */
export function minutesUntilDawn(minuteOfDay: number): number {
  const dawn = DAWN_HOUR * 60;
  const m = ((minuteOfDay % (24 * 60)) + 24 * 60) % (24 * 60);
  if (m <= dawn) return dawn - m || 24 * 60; // exactly dawn → full day
  return 24 * 60 - m + dawn;
}

export function hoursUntilDawn(minuteOfDay: number): number {
  return minutesUntilDawn(minuteOfDay) / 60;
}

function slackerBonus(state: GameState): number {
  return state.flags["perk.HistorySlacker"] ? 1.2 : 1;
}

function pushSystem(state: GameState, text: string): void {
  state.log.push({ text, kind: "system" });
}

function clampStats(state: GameState): void {
  state.stats.hp = Math.max(0, Math.min(state.stats.hpMax, state.stats.hp));
  state.stats.fatigue = Math.max(0, Math.min(state.stats.fatigueMax, state.stats.fatigue));
}

/** Advance the day clock by whole minutes (wraps days). */
export function advanceMinutes(state: GameState, minutes: number): void {
  const add = Math.max(0, Math.floor(minutes));
  state.minuteOfDay += add;
  while (state.minuteOfDay >= 24 * 60) {
    state.minuteOfDay -= 24 * 60;
    state.day += 1;
  }
}

export function canCampRest(state: GameState): boolean {
  if (state.battle || state.scene || state.lossSim || state.grapple || state.pendingBeat != null) return false;
  return atCampSite(state);
}

/**
 * Rest for `hours` (fractional ok for till-dawn).
 * HP ≈ 10 × acceleratingRecoveryFactor; fatigue −4 × hours; Slacker +20% both.
 */
export function restForHours(state: GameState, hours: number): boolean {
  if (!canCampRest(state) || hours <= 0) return false;
  const mult = slackerBonus(state);
  const hpGain = Math.floor(10 * acceleratingRecoveryFactor(hours) * mult);
  const fatLoss = Math.floor(4 * hours * mult);
  // Keep hpMax in sync with toughness (chargen / items may have changed tou).
  state.stats.hpMax = maxHp(state.stats.tou);
  state.stats.hp = Math.min(state.stats.hpMax, state.stats.hp + hpGain);
  state.stats.fatigue = Math.max(0, state.stats.fatigue - fatLoss);
  clampStats(state);
  advanceMinutes(state, Math.round(hours * 60));
  const label = hours === 1 ? "an hour" : `${Number(hours.toFixed(2))} hours`;
  pushSystem(
    state,
    `You lie down in your tent and rest for ${label}. (+${hpGain} HP, −${fatLoss} fatigue)`,
  );
  return true;
}

/** Sleep until dawn (~06:00). Stronger recovery: ~20 HP and ~20 fatigue per hour. */
export function sleepUntilDawn(state: GameState): boolean {
  if (!canCampRest(state)) return false;
  const minutes = minutesUntilDawn(state.minuteOfDay);
  const hours = minutes / 60;
  const mult = slackerBonus(state);
  const hpGain = Math.floor(20 * hours * mult);
  const fatLoss = Math.floor(20 * hours * mult);
  state.stats.hpMax = maxHp(state.stats.tou);
  state.stats.hp = Math.min(state.stats.hpMax, state.stats.hp + hpGain);
  state.stats.fatigue = Math.max(0, state.stats.fatigue - fatLoss);
  clampStats(state);
  // CoCX clears minutes on sleep; land exactly on dawn.
  advanceMinutes(state, minutes);
  state.minuteOfDay = DAWN_HOUR * 60;
  pushSystem(
    state,
    `You sleep until dawn. (+${hpGain} HP, −${fatLoss} fatigue)`,
  );
  sleepRecap(state);
  return true;
}

/** Pass time with no recovery. */
export function waitForHours(state: GameState, hours: number): boolean {
  if (!canCampRest(state) || hours <= 0) return false;
  advanceMinutes(state, Math.round(hours * 60));
  const label = hours === 1 ? "an hour" : `${hours} hours`;
  pushSystem(state, `You wait for ${label}.`);
  return true;
}

export function restTillDawn(state: GameState): boolean {
  const hours = hoursUntilDawn(state.minuteOfDay);
  return restForHours(state, hours);
}
