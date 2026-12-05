/**
 * Art Dev ASCII test tileset (systems-outline.md "ASCII test art spec",
 * 2026-11-23 ~1:42 PM AKST). ALL glyphs and hex values live here.
 * Swap this file to restyle the test. No hex or glyph literals elsewhere.
 */

export const PALETTE = {
  // Surfaces
  BG: "#0E0B0A",
  FLOOR: "#5A4632",
  GRASS: "#4A5A2E",
  ROCK: "#7A7064",
  TREE: "#2F5A2A",
  WATER: "#3A6E8C",

  // Items (reserved; unused in this locked test)
  CONSUMABLE: "#C07AE0",
  GEMS: "#E8C547",
  BOOK: "#D8D0B8",

  // Actors
  PLAYER: "#F2F2F2",
  IMP: "#E0402A",
  IMP_FLASH: "#FF5FA2",
  FERAL: "#C40808",
  FERAL_FLASH: "#FF4A1A",

  // Stat plate
  PLATE: "#3A1430",
  PLATE_BORDER: "#B0306E",
  LABEL: "#F2B8D0",
  VALUE: "#FFFFFF",
  BAR_HP: "#D8402E",
  BAR_LUST: "#FF5FA2",
  BAR_FATIGUE: "#8C8CA0",
  BAR_COR_LOW: "#9A7FD0",
  BAR_COR_HIGH: "#6A1A8A",

  // Log
  LOG_BG: "#0E0B0A",
  LOG_DEFAULT: "#CFC6B8",
  LOG_COMBAT: "#E06A4A",
  LOG_TALK: "#F2B8D0",
  LOG_SYSTEM: "#8A8F98",
  LOG_LUST: "#FF5FA2",
  LOG_LOOT: "#E8C547",

  // Camp objects
  TENT: "#C8A070",
  FIRE_A: "#FF9A2A",
  FIRE_B: "#FFD24A",
  CHEST: "#A0703A",
  PORTAL: "#9A7FD0",
} as const;

export const GLYPH = {
  FLOOR: ".",
  GRASS: ",",
  ROCK: "#",
  TREE: "♣",
  TREE_FALLBACK: "T",
  WATER: "~",
  CONSUMABLE: "!",
  GEMS: "$",
  BOOK: "?",
  PLAYER: "@",
  IMP: "i",
  FERAL: "f",
  TENT: "▲",
  TENT_FALLBACK: "A",
  FIRE: "*",
  CHEST: "=",
  PORTAL: "O",
} as const;

export type TileId =
  | "floor"
  | "grass"
  | "rock"
  | "tree"
  | "water"
  | "tent"
  | "fire"
  | "chest"
  | "portal";

export const TILE_SOLID: Record<TileId, boolean> = {
  floor: false,
  grass: false,
  rock: true,
  tree: true,
  water: true,
  tent: true,
  fire: true,
  chest: true,
  portal: true,
};

export function tileGlyph(tile: TileId, fallbacks: boolean): string {
  switch (tile) {
    case "floor":
      return GLYPH.FLOOR;
    case "grass":
      return GLYPH.GRASS;
    case "rock":
      return GLYPH.ROCK;
    case "tree":
      return fallbacks ? GLYPH.TREE_FALLBACK : GLYPH.TREE;
    case "water":
      return GLYPH.WATER;
    case "tent":
      return fallbacks ? GLYPH.TENT_FALLBACK : GLYPH.TENT;
    case "fire":
      return GLYPH.FIRE;
    case "chest":
      return GLYPH.CHEST;
    case "portal":
      return GLYPH.PORTAL;
  }
}

export function tileColor(tile: TileId, fireFlickerB: boolean): string {
  switch (tile) {
    case "floor":
      return PALETTE.FLOOR;
    case "grass":
      return PALETTE.GRASS;
    case "rock":
      return PALETTE.ROCK;
    case "tree":
      return PALETTE.TREE;
    case "water":
      return PALETTE.WATER;
    case "tent":
      return PALETTE.TENT;
    case "fire":
      return fireFlickerB ? PALETTE.FIRE_B : PALETTE.FIRE_A;
    case "chest":
      return PALETTE.CHEST;
    case "portal":
      return PALETTE.PORTAL;
  }
}

/** CSS custom properties so stylesheets never contain hex literals. */
export function paletteCssVars(): string {
  const entries: [string, string][] = [
    ["--bg", PALETTE.BG],
    ["--floor", PALETTE.FLOOR],
    ["--grass", PALETTE.GRASS],
    ["--rock", PALETTE.ROCK],
    ["--tree", PALETTE.TREE],
    ["--water", PALETTE.WATER],
    ["--consumable", PALETTE.CONSUMABLE],
    ["--gems", PALETTE.GEMS],
    ["--book", PALETTE.BOOK],
    ["--player", PALETTE.PLAYER],
    ["--imp", PALETTE.IMP],
    ["--imp-flash", PALETTE.IMP_FLASH],
    ["--feral", PALETTE.FERAL],
    ["--feral-flash", PALETTE.FERAL_FLASH],
    ["--plate", PALETTE.PLATE],
    ["--plate-border", PALETTE.PLATE_BORDER],
    ["--label", PALETTE.LABEL],
    ["--value", PALETTE.VALUE],
    ["--bar-hp", PALETTE.BAR_HP],
    ["--bar-lust", PALETTE.BAR_LUST],
    ["--bar-fatigue", PALETTE.BAR_FATIGUE],
    ["--bar-cor-low", PALETTE.BAR_COR_LOW],
    ["--bar-cor-high", PALETTE.BAR_COR_HIGH],
    ["--log-bg", PALETTE.LOG_BG],
    ["--log-default", PALETTE.LOG_DEFAULT],
    ["--log-combat", PALETTE.LOG_COMBAT],
    ["--log-talk", PALETTE.LOG_TALK],
    ["--log-system", PALETTE.LOG_SYSTEM],
    ["--log-lust", PALETTE.LOG_LUST],
    ["--log-loot", PALETTE.LOG_LOOT],
    ["--tent", PALETTE.TENT],
    ["--fire-a", PALETTE.FIRE_A],
    ["--fire-b", PALETTE.FIRE_B],
    ["--chest", PALETTE.CHEST],
    ["--portal", PALETTE.PORTAL],
  ];
  return entries.map(([k, v]) => `${k}: ${v};`).join("\n  ");
}

/** Interpolate Cor bar color from low to high as Cor rises (0..1). */
export function corBarColor(t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  return lerpHex(PALETTE.BAR_COR_LOW, PALETTE.BAR_COR_HIGH, clamped);
}

function lerpHex(a: string, b: string, t: number): string {
  const ar = parseInt(a.slice(1, 3), 16);
  const ag = parseInt(a.slice(3, 5), 16);
  const ab = parseInt(a.slice(5, 7), 16);
  const br = parseInt(b.slice(1, 3), 16);
  const bg = parseInt(b.slice(3, 5), 16);
  const bb = parseInt(b.slice(5, 7), 16);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bch = Math.round(ab + (bb - ab) * t);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bch.toString(16).padStart(2, "0")}`.toUpperCase();
}
