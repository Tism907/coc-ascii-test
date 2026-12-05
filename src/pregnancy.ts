/**
 * Proto pregnancy: incubation countdown on the camp clock.
 * knockUp (cocx fx) sets preg.type + preg.incubation; this module ticks it down.
 */
import type { GameState } from "./types";

const DEFAULT_INCUBATION = 24 * 60 * 7; // 7 days in minutes (proto)

export function isPregnant(state: GameState): boolean {
  return Boolean(state.flags["preg.type"]);
}

export function pregnancyType(state: GameState): string {
  return String(state.flags["preg.type"] ?? "");
}

export function pregnancyIncubation(state: GameState): number {
  return Math.max(0, Number(state.flags["preg.incubation"]) || 0);
}

/** Ensure incubation is numeric minutes when a scene only set the type. */
export function ensurePregnancyTimer(state: GameState): void {
  if (!state.flags["preg.type"]) return;
  const raw = state.flags["preg.incubation"];
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) {
    state.flags["preg.incubation"] = DEFAULT_INCUBATION;
  }
}

/**
 * Advance pregnancy by `minutes`. When incubation hits 0, clear preg flags and
 * set preg.birthPending so a later scene hook can open a birth scene.
 */
export function tickPregnancy(state: GameState, minutes: number): void {
  if (!isPregnant(state)) return;
  ensurePregnancyTimer(state);
  const left = pregnancyIncubation(state) - Math.max(0, minutes);
  if (left > 0) {
    state.flags["preg.incubation"] = left;
    return;
  }
  state.flags["preg.birthPending"] = String(state.flags["preg.type"]);
  delete state.flags["preg.type"];
  delete state.flags["preg.incubation"];
}
