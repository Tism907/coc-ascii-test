/**
 * Stock CoC starting stats, sourced from the Fenoxo AS3 tree on the box:
 * /workspace/refs/src/coc-fenoxo/charCreation.as (newGameGo).
 *
 * newGameGo (pre-history, pre-intro):
 *   str/tou/spe/inte/sens/lib = 15, cor = 0, lust = 15, level = 1,
 *   fatigue = 0, XP = flags[187] (0 on a fresh game), gems = flags[188] (0).
 *
 * max HP (Arash ruling 2026-11-24): Tou*2 + 50, derived, not hardcoded.
 *   With tou=15: 80. The Fenoxo engineCore.as maxHP() also added level*15
 *   (95 at level 1); that bonus is not used in this test.
 *
 * Lust and fatigue max at 100 (engineCore.as clamps). Core attrs also cap at 100
 * in this source. History / gender / the Zetaz intro all modify these; this
 * test uses the raw newGameGo sheet (no character creation).
 *
 * Imp bump lust (Arash ruling 2026-11-24): Math.ceil(lib/10 + cor/10) + 10.
 * Same terms as Fenoxo combat.as:2481 (imp lust-magic attack:
 * player.lib/10+player.cor/10+10). Ceil is applied to lib/10 + cor/10 only,
 * then 10 is added. Starting lib 15, cor 0: ceil(1.5) + 10 = 12.
 * * NOT FINAL: cum on PC gives no corruption for now.
 */

export const COC_CORE_STAT_MAX = 100;
export const COC_LUST_MAX = 100;
export const COC_FATIGUE_MAX = 100;

export const COC_START = {
  str: 15,
  tou: 15,
  spe: 15,
  inte: 15,
  lib: 15,
  sens: 15,
  cor: 0,
  lust: 15,
  fatigue: 0,
  gems: 0,
  level: 1,
  xp: 0,
} as const;

export function maxHp(tou: number): number {
  return Math.floor(tou * 2 + 50);
}

/** Beat-3 lust gain. Deterministic. * NOT FINAL: cum on PC gives no corruption for now. */
export function impBumpLust(lib: number, cor: number): number {
  return Math.ceil(lib / 10 + cor / 10) + 10;
}
