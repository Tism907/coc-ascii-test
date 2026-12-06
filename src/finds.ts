/**
 * Wins and Search use this table. Most rips name no item, so this is the drop.
 */
import { itemInfo } from "./scenes/cocx_data";
import type { GameState } from "./types";
import type { Rng } from "./rng";

export const FIND_TABLE: { key: string; weight: number }[] = [
  { key: "INCUBID", weight: 3 },
  { key: "SUCMILK", weight: 3 },
  { key: "SDELITE", weight: 2 },
  { key: "P_DRAFT", weight: 2 },
  { key: "L_DRAFT", weight: 1 },
  { key: "REDUCTO", weight: 1 },
  { key: "OVIELIX", weight: 1 },
];

export function rollFind(rng: Rng): string {
  const total = FIND_TABLE.reduce((s, e) => s + e.weight, 0);
  let t = rng.int(total);
  for (const e of FIND_TABLE) {
    t -= e.weight;
    if (t < 0) return e.key;
  }
  return FIND_TABLE[0]!.key;
}

export function grantItem(state: GameState, key: string): void {
  const flag = `item.${key}`;
  state.flags[flag] = Number(state.flags[flag] || 0) + 1;
  const name = itemInfo(key)?.longName ?? itemInfo(key)?.name ?? key;
  state.log.push({ text: `You find ${name}.`, kind: "loot" });
}
