/**
 * CoCX data tables ripped by tools/rip_cocx_all.py / rip_appearance_bands.py
 * (content/cocx_data/).
 *
 * - PERKS, STATUS_EFFECTS, HELPERS, FLAGS, MONSTERS
 * - appearance_bands / body_fields are loaded by descriptors.ts / body.ts
 */
import perksJson from "../../content/cocx_data/perks.json";
import statusJson from "../../content/cocx_data/status_effects.json";
import helpersJson from "../../content/cocx_data/helpers.json";
import flagsJson from "../../content/cocx_data/flags.json";
import monstersJson from "../../content/cocx_data/monsters.json";
import itemsJson from "../../content/cocx_data/items.json";
import type { GameState } from "../types";

export interface PerkInfo {
  id: string;
  name: string;
  desc: string;
}
export interface HelperInfo {
  params: string[];
  defaults: (string | null)[];
  expr: string;
  todo: number;
  source: string;
}

export interface FlagInfo {
  id: number;
  note: string;
}

export interface MonsterInfo {
  cls: string;
  source: string;
  short: string | null;
  a: string | null;
  long: string | null;
  level: string | number | null;
  lust?: string | number | null;
  bonusHP?: string | number | null;
  bonusLust?: string | number | null;
  gems?: string | null;
  str_tou_spe_inte?: (number | string | null)[] | null;
  lib_sens_cor?: (number | string | null)[] | null;
  cocks: string[];
  weaponName?: string | null;
  armorName?: string | null;
  defeated?: string[];
  won?: string[];
}

/** Runtime monster snapshot used by scenes + battle. */
export interface MonsterRuntime {
  name: string;
  level: number;
  cockLength: number;
  cockThickness: number;
  /** All parsed cocks from the rip (ImpGang has three). */
  cocks: { length: number; thickness: number }[];
  analCapacity: number;
  long: string;
  /** Battle stats derived from monsters.json (proto CoC-ish formulas). */
  str: number;
  tou: number;
  spe: number;
  inte: number;
  hpMax: number;
  lustStart: number;
  lustMax: number;
  armor: number;
  dmgMin: number;
  dmgMax: number;
  xp: number;
  gemsMin: number;
  gemsMax: number;
  weaponName: string;
  armorName: string;
  /** monsters.json class name when known. */
  cls: string;
  /** CoCX defeated() call strings from the rip. */
  defeated: string[];
  /** CoCX won() call strings from the rip. */
  won: string[];
}

export interface ItemInfo {
  id: string;
  name: string;
  longName?: string;
  type: string;
  kind: string;
  value: number | string | null;
  ctor?: string;
  useEffect?: string | null;
}

export const PERKS = perksJson as Record<string, PerkInfo>;
export const STATUS_EFFECTS = statusJson as Record<string, { name: string }>;
export const HELPERS = helpersJson as Record<string, HelperInfo>;
export const FLAGS = flagsJson as Record<string, FlagInfo>;
export const MONSTERS = monstersJson as Record<string, MonsterInfo>;
export const ITEMS = (itemsJson as { items: Record<string, ItemInfo> }).items;
export const ITEM_COUNTS = (itemsJson as { counts: Record<string, number> }).counts;

/** Game kind id → monsters.json class name. */
const KIND_TO_CLS: Record<string, string> = {
  imp: "Imp",
  feral: "FeralImps",
  implord: "ImpLord",
  imp_lord: "ImpLord",
  impoverlord: "ImpOverlord",
  imp_overlord: "ImpOverlord",
  impwarlord: "ImpWarlord",
  imp_warlord: "ImpWarlord",
  imppack: "ImpPack",
  imp_pack: "ImpPack",
  impgang: "ImpGang",
  imp_gang: "ImpGang",
  thief: "Thief",
  goblin: "Goblin",
  goblinassassin: "GoblinAssassin",
  goblin_assassin: "GoblinAssassin",
  hellhound: "HellHound",
  minotaur: "Minotaur",
  tentaclebeast: "TentacleBeast",
  sharkgirl: "SharkGirl",
};

function numOr(raw: string | number | null | undefined, d: number): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : d;
}

/** Parse gems expressions like "rand(5) + 5" → {min,max}. */
export function parseGemsExpr(expr: string | null | undefined): { min: number; max: number } {
  if (!expr) return { min: 1, max: 5 };
  const m = expr.match(/rand\s*\(\s*(\d+)\s*\)\s*\+\s*(\d+)/i);
  if (m) {
    const r = Number(m[1]);
    const base = Number(m[2]);
    return { min: base, max: base + Math.max(0, r - 1) };
  }
  const n = Number(expr);
  if (Number.isFinite(n)) return { min: n, max: n };
  return { min: 1, max: 5 };
}

/**
 * Proto maxHP: classic CoC-ish `50 + tou*2 + level*15 + bonusHP`
 * (CoCX adds many perk stacks; those stay out of the proto).
 */
export function monsterHpMax(tou: number, level: number, bonusHP: number): number {
  return Math.max(1, Math.floor(50 + tou * 2 + level * 15 + bonusHP));
}

function battleFromStats(
  str: number,
  tou: number,
  spe: number,
  inte: number,
  level: number,
  bonusHP: number,
  lustStart: number,
  bonusLust: number,
  gems: { min: number; max: number },
  weaponName: string,
  armorName: string,
): Pick<
  MonsterRuntime,
  | "str" | "tou" | "spe" | "inte" | "hpMax" | "lustStart" | "lustMax"
  | "armor" | "dmgMin" | "dmgMax" | "xp" | "gemsMin" | "gemsMax" | "weaponName" | "armorName"
> {
  const hpMax = monsterHpMax(tou, level, bonusHP);
  const lustMax = Math.max(100, 100 + Math.floor(bonusLust / 2));
  const start = Math.min(lustMax - 1, Math.max(0, lustStart));
  const dmgMin = Math.max(1, Math.floor(str / 6));
  const dmgMax = Math.max(dmgMin, Math.floor(str / 3));
  return {
    str, tou, spe, inte,
    hpMax,
    lustStart: start,
    lustMax,
    armor: armorName.toLowerCase().includes("leather") || armorName.toLowerCase().includes("skin") ? 2 : 1,
    dmgMin,
    dmgMax,
    xp: Math.max(5, level * 10 + Math.floor(bonusHP / 20)),
    gemsMin: gems.min,
    gemsMax: gems.max,
    weaponName,
    armorName,
  };
}

/** Fallback when a kind is missing from the rip. */
const MONSTER_FALLBACK: MonsterRuntime = {
  name: "imp",
  level: 1,
  cockLength: 11.5,
  cockThickness: 2.5,
  cocks: [{ length: 11.5, thickness: 2.5 }],
  analCapacity: 40,
  long: "An imp is short, only a few feet tall.",
  cls: "Imp",
  defeated: ["imp_scene.imp_victory"],
  won: ["imp_scene.imp_rapes_you"],
  ...battleFromStats(18, 9, 18, 11, 1, 0, 40, 91, { min: 5, max: 9 }, "claws", "leathery skin"),
};

/** Map CoCX call `imp_scene.imp_victory` → scene id `imp_victory`. */
export function cocxCallToSceneId(call: string): string {
  const s = call.trim();
  const dot = s.lastIndexOf(".");
  const raw = dot >= 0 ? s.slice(dot + 1) : s;
  // AS camelCase → snake (impVictory → imp_victory); already-snake stays.
  return raw
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/__/g, "_")
    .toLowerCase();
}

/** Prefer last scene-like entry in defeated/won (inventory.take_item is not a scene). */
export function pickOutcomeCalls(calls: string[] | undefined): string[] {
  if (!calls?.length) return [];
  return calls.filter((c) => !/^(inventory\.|combat\.)/i.test(c) && !/\.take_item$/i.test(c));
}

export function monsterClassOf(kindOrCls: string): string {
  return KIND_TO_CLS[kindOrCls] ?? (kindOrCls in MONSTERS ? kindOrCls : kindOrCls === "feral" ? "FeralImps" : "");
}

function parseCock(entry: string | undefined): { length: number; thickness: number } {
  if (!entry) return { length: 11.5, thickness: 2.5 };
  const m = entry.match(/(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/);
  if (!m) return { length: 11.5, thickness: 2.5 };
  return { length: Number(m[1]), thickness: Number(m[2]) };
}

function parseLevel(raw: string | number | null | undefined): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : 1;
}

/** Resolve a battle kind ("imp") or class name ("Imp") to runtime monster stats. */
export function monsterRuntime(kindOrCls: string): MonsterRuntime {
  const cls = KIND_TO_CLS[kindOrCls] ?? (kindOrCls in MONSTERS ? kindOrCls : "");
  const raw = cls ? MONSTERS[cls] : undefined;
  if (!raw) {
    if (kindOrCls === "feral") {
      return {
        name: "feral imp",
        level: 1,
        cockLength: 12,
        cockThickness: 2.5,
        cocks: [{ length: 12, thickness: 2.5 }],
        analCapacity: 40,
        long: MONSTER_FALLBACK.long,
        cls: "FeralImps",
        defeated: ["imp_scene.imp_victory2"],
        won: ["imp_scene.imp_rapes_you"],
        ...battleFromStats(36, 5, 10, 7, 1, 100, 40, 81, { min: 5, max: 9 }, "claws", "leathery skin"),
      };
    }
    return { ...MONSTER_FALLBACK };
  }
  // Prefer fully-numeric cock entries (feral/ImpGang have several; Imp rip is often truncated).
  const parsedCocks = raw.cocks
    .filter((c) => /^\s*\d+(\.\d+)?\s*,\s*\d+(\.\d+)?/.test(c))
    .map(parseCock);
  const cockEntry =
    raw.cocks.find((c) => /^\s*\d+(\.\d+)?\s*,\s*\d+(\.\d+)?/.test(c)) ?? raw.cocks[0];
  const cock = parsedCocks[0] ?? parseCock(cockEntry);
  // Imp.as uses rand(2)+11 for length in CoCX; rip truncates — keep known defaults for Imp.
  if (cls === "Imp" && (!cockEntry || /rand/i.test(cockEntry))) {
    cock.length = 11.5;
    cock.thickness = 2.5;
  }
  const cocks = parsedCocks.length ? parsedCocks : [cock];
  const st = raw.str_tou_spe_inte ?? [];
  const str = numOr(st[0], 10);
  const tou = numOr(st[1], 10);
  const spe = numOr(st[2], 10);
  const inte = numOr(st[3], 10);
  const level = parseLevel(raw.level);
  const battle = battleFromStats(
    str, tou, spe, inte, level,
    numOr(raw.bonusHP, 0),
    numOr(raw.lust, 10),
    numOr(raw.bonusLust, 0),
    parseGemsExpr(raw.gems),
    raw.weaponName || "claws",
    raw.armorName || "skin",
  );
  return {
    name: raw.short || cls,
    level,
    cockLength: cock.length,
    cockThickness: cock.thickness,
    cocks,
    analCapacity: 40, // PLACEHOLDER until ass.analLooseness is modeled
    long: raw.long || MONSTER_FALLBACK.long,
    cls,
    defeated: raw.defeated ?? [],
    won: raw.won ?? [],
    ...battle,
  };
}

/**
 * Pick a post-battle scene id from monsters.json defeated (player won) or won (monster won).
 * Tries candidates in reverse (primary scene usually last); caller opens via openScene.
 */
export function outcomeSceneId(kindOrCls: string, playerWon: boolean): string {
  const m = monsterRuntime(kindOrCls);
  const calls = pickOutcomeCalls(playerWon ? m.defeated : m.won);
  const ids = calls.map(cocxCallToSceneId);
  // Prefer known ImpScene defaults when lists empty.
  if (!ids.length) {
    if (kindOrCls === "feral" || m.cls === "FeralImps") return playerWon ? "imp_victory2" : "imp_rapes_you";
    if (kindOrCls === "imp" || m.cls === "Imp") return playerWon ? "imp_victory" : "imp_rapes_you";
    return playerWon ? "monster_victory" : "monster_loss";
  }
  // Prefer endings that look like post-fight scenes (library ids are snake_case).
  const preferred = ids.filter((id) =>
    playerWon
      ? /victory|defeat|win|rape_intro|post_fight|choices/i.test(id)
      : /rape|loss|lose|defeated_by|get_raped/i.test(id),
  );
  const pool = preferred.length ? preferred : ids;
  return pool[pool.length - 1]!;
}

/** Known kFLAGS count (for debug / sheet). */
export function flagTableSize(): number {
  return Object.keys(FLAGS).length;
}

/** Item library size (for debug / sheet). */
export function itemTableSize(): number {
  return Object.keys(ITEMS).length;
}

/** Lookup by lib key (INCUBID) or short id (IncubiD). */
export function itemInfo(keyOrId: string): ItemInfo | undefined {
  if (keyOrId in ITEMS) return ITEMS[keyOrId];
  for (const it of Object.values(ITEMS)) {
    if (it.id === keyOrId || it.name === keyOrId) return it;
  }
  return undefined;
}

export function itemCount(state: GameState, keyOrId: string): number {
  const libKey = keyOrId in ITEMS ? keyOrId : Object.keys(ITEMS).find((k) => ITEMS[k].id === keyOrId || ITEMS[k].name === keyOrId);
  const candidates = libKey ? [`item.${libKey}`, `item.${ITEMS[libKey].id}`] : [`item.${keyOrId}`];
  for (const k of candidates) {
    const v = Number(state.flags[k]);
    if (Number.isFinite(v) && v !== 0) return v;
  }
  return 0;
}

/** Perk keys accept the PerkLib constant ("Masochist") or the display id. */
const BY_ID = new Map<string, string>();
for (const [key, p] of Object.entries(PERKS)) {
  BY_ID.set(p.id, key);
  BY_ID.set(p.name, key);
}
export function perkKey(name: string): string {
  return name in PERKS ? name : BY_ID.get(name) ?? name;
}

/** Perks the player has, with names and descriptions (unknown keys are listed as-is). */
export function playerPerks(state: GameState): PerkInfo[] {
  const out: PerkInfo[] = [];
  for (const [k, v] of Object.entries(state.flags)) {
    if (!k.startsWith("perk.") || !v) continue;
    const key = k.slice(5);
    out.push(PERKS[key] ?? { id: key, name: key, desc: "(not in PerkLib)" });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export function grantPerk(state: GameState, name: string, values: number[] = []): void {
  const key = perkKey(name);
  state.flags[`perk.${key}`] = true;
  values.forEach((v, i) => {
    if (Number.isFinite(v)) state.flags[`perkv.${key}.${i + 1}`] = v;
  });
}
