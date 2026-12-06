/**
 * One slot in localStorage. The whole game state, including camp and the
 * since-last-sleep mark. Demos do not read it.
 */
import type { GameState, SinceSleep } from "./types";

export const SAVE_KEY = "coc-ascii-test-save";

const EMPTY_SLEEP: SinceSleep = {
  fights: 0,
  wins: 0,
  losses: 0,
  cor: 0,
  items: {},
  cuntVirgin: true,
  analVirgin: true,
};

export function gameToJson(state: GameState): string {
  const copy: Record<string, unknown> = { ...state };
  delete copy.imp;
  return JSON.stringify(copy);
}

export function gameFromJson(raw: string): GameState | null {
  try {
    const data = JSON.parse(raw) as GameState;
    if (!data || typeof data !== "object") return null;
    if (!data.stats || !data.body || !Array.isArray(data.tiles) || !data.flags) return null;
    if (!data.sinceSleep) data.sinceSleep = { ...EMPTY_SLEEP, cor: data.stats.cor };
    if (data.camp === undefined) data.camp = null;
    if (data.edgeAsk === undefined) data.edgeAsk = null;
    if (data.lossSim === undefined) data.lossSim = null;
    if (data.scene === undefined) data.scene = null;
    if (!data.log) data.log = [];
    if (!data.imps) data.imps = [];
    return data;
  } catch {
    return null;
  }
}

export function saveToStorage(state: GameState): boolean {
  try {
    localStorage.setItem(SAVE_KEY, gameToJson(state));
    return true;
  } catch {
    return false;
  }
}

export function loadFromStorage(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return gameFromJson(raw);
  } catch {
    return null;
  }
}

export function clearStorage(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* private mode */
  }
}
