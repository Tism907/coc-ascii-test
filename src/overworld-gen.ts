/**
 * Contiguous near-camp overworld (plan scale spike).
 * One 128×64 grid; Forest / Lake / Desert / Camp / Wilds as districts.
 * Deterministic from a fixed seed so tests stay stable.
 */
import type { TileId } from "./palette";
import type { ImpActor, Vec } from "./types";
import type { MapEncounter, MapExit } from "./world";

export const OVERWORLD_WIDTH = 128;
export const OVERWORLD_HEIGHT = 64;

/** Legacy clearing center. Arrival is the overworld spawn, beside the portal. */
export const OVERWORLD_CAMP_SPAWN: Vec = { x: 64, y: 32 };

export type DistrictId = "camp" | "forest_outer" | "lake" | "desert_outer" | "wilds";

export interface DistrictDef {
  id: DistrictId;
  name: string;
  locationTags: string;
  /** Base encounter chance per step (0–100). */
  encounterChance: number;
  /** Added to player level when filtering minLevel (distance pressure). */
  dangerBonus: number;
  encounters: MapEncounter[];
}

/** District metadata + encounter tables (ripped-area flavored, hand weights). */
export const DISTRICTS: Record<DistrictId, DistrictDef> = {
  camp: {
    id: "camp",
    name: "Camp",
    locationTags: "camp",
    // Walk chance stays 0 (see encounterChanceAt); Search / sleep use this pool.
    encounterChance: 0,
    dangerBonus: 0,
    encounters: [
      {
        id: "imp_gang",
        weight: 100,
        monster: "ImpGang",
        minLevel: 0,
        scene: "imp_gangabanga_explosions",
      },
    ],
  },
  forest_outer: {
    id: "forest_outer",
    name: "Forest (outer)",
    locationTags: "forest",
    encounterChance: 7,
    dangerBonus: 0,
    encounters: [
      { id: "imp", weight: 45, monster: "imp", minLevel: 0 },
      { id: "feral", weight: 25, monster: "feral", minLevel: 0 },
      { id: "goblin", weight: 10, monster: "Goblin", minLevel: 0 },
      { id: "imp_lord", weight: 10, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
      { id: "imp_pack", weight: 10, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
    ],
  },
  lake: {
    id: "lake",
    name: "Lake",
    locationTags: "lake",
    encounterChance: 6,
    dangerBonus: 0,
    encounters: [
      { id: "imp", weight: 45, monster: "imp", minLevel: 0 },
      { id: "feral", weight: 20, monster: "feral", minLevel: 0 },
      { id: "goblin", weight: 15, monster: "Goblin", minLevel: 1 },
      { id: "imp_lord", weight: 12, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
      { id: "imp_pack", weight: 8, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
    ],
  },
  desert_outer: {
    id: "desert_outer",
    name: "Desert (outer)",
    locationTags: "desert",
    encounterChance: 8,
    dangerBonus: 1,
    encounters: [
      { id: "imp", weight: 30, monster: "imp", minLevel: 0 },
      { id: "feral", weight: 25, monster: "feral", minLevel: 0 },
      { id: "goblin", weight: 15, monster: "Goblin", minLevel: 1 },
      { id: "imp_warlord", weight: 15, monster: "ImpWarlord", minLevel: 0, scene: "imp_warlord_encounter" },
      { id: "imp_pack", weight: 10, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
      { id: "imp_lord", weight: 5, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
    ],
  },
  wilds: {
    id: "wilds",
    name: "Wilds",
    locationTags: "plains",
    encounterChance: 9,
    dangerBonus: 2,
    encounters: [
      { id: "imp", weight: 20, monster: "imp", minLevel: 0 },
      { id: "feral", weight: 20, monster: "feral", minLevel: 0 },
      { id: "goblin", weight: 15, monster: "Goblin", minLevel: 0 },
      { id: "imp_deep", weight: 10, monster: "feral", minLevel: 2 },
      { id: "imp_warlord", weight: 12, monster: "ImpWarlord", minLevel: 0, scene: "imp_warlord_encounter" },
      { id: "imp_overlord", weight: 10, monster: "ImpOverlord", minLevel: 0, scene: "imp_overlord_encounter" },
      { id: "imp_pack", weight: 8, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
      { id: "imp_lord", weight: 5, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
    ],
  },
};

/** Camp clearing AABB (inclusive). */
export const CAMP_BOUNDS = { x0: 52, y0: 24, x1: 76, y1: 40 };

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function inCamp(x: number, y: number): boolean {
  return x >= CAMP_BOUNDS.x0 && x <= CAMP_BOUNDS.x1 && y >= CAMP_BOUNDS.y0 && y <= CAMP_BOUNDS.y1;
}

/**
 * District at tile. Priority: camp > forest (north) > lake (east) > desert (south) > wilds.
 * High-level belts are reachable early by walking far (desert south / wilds fringe).
 */
export function districtAt(x: number, y: number): DistrictId {
  if (inCamp(x, y)) return "camp";
  if (y <= 20) return "forest_outer";
  if (x >= 100) return "lake";
  if (y >= 46) return "desert_outer";
  return "wilds";
}

/** Chebyshev-ish distance from camp spawn for danger scaling. */
export function distanceFromCamp(x: number, y: number, origin: Vec = OVERWORLD_CAMP_SPAWN): number {
  return Math.max(Math.abs(x - origin.x), Math.abs(y - origin.y));
}

export interface OverworldBuild {
  id: "overworld";
  name: string;
  level: number;
  width: number;
  height: number;
  spawn: Vec;
  tiles: TileId[][];
  exits: MapExit[];
  encounters: MapEncounter[];
  discoveredFlag: string;
  locationTags: string;
  actors: ImpActor[];
}

/** Walkable tile nearest the portal that has room for a tent and a fire. */
function approachTile(tiles: TileId[][], portal: Vec): Vec {
  let best: Vec | null = null;
  let bestD = 99;
  for (let y = 1; y < OVERWORLD_HEIGHT - 1; y++) {
    for (let x = 1; x < OVERWORLD_WIDTH - 1; x++) {
      const tile = tiles[y]![x]!;
      if (tile !== "floor" && tile !== "grass") continue;
      const d = Math.max(Math.abs(x - portal.x), Math.abs(y - portal.y));
      if (d === 0) continue;
      let open = 0;
      for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]] as const) {
        const n = tiles[y + dy]?.[x + dx];
        if (n === "floor" || n === "grass") open += 1;
      }
      if (open < 2) continue;
      const closer = d < bestD || (best != null && d === bestD && (y < best.y || (y === best.y && x < best.x)));
      if (best == null || closer) {
        bestD = d;
        best = { x, y };
      }
    }
  }
  return best ?? { x: portal.x, y: Math.max(1, portal.y - 2) };
}

/** Stamp the portal nest into the clearing. Tent and fire are deposited later. */
function stampCamp(tiles: TileId[][]): void {
  const ox = 58;
  const oy = 27;
  // Relative mini layout (~16×10) inside clearing.
  const nest = [
    "................",
    "................",
    "................",
    "................",
    ".......@........",
    "................",
    "................",
    "................",
    "......###.......",
    ".....#O.#.......",
    "......###.......",
    "................",
  ];
  for (let y = 0; y < nest.length; y++) {
    const line = nest[y]!;
    for (let x = 0; x < line.length; x++) {
      const wx = ox + x;
      const wy = oy + y;
      if (wy >= OVERWORLD_HEIGHT || wx >= OVERWORLD_WIDTH) continue;
      const ch = line[x]!;
      if (ch === "@") {
        tiles[wy]![wx] = "floor";
      } else if (ch === "A") tiles[wy]![wx] = "tent";
      else if (ch === "*") tiles[wy]![wx] = "fire";
      else if (ch === "=") tiles[wy]![wx] = "chest";
      else if (ch === "O") tiles[wy]![wx] = "portal";
      else if (ch === "#") tiles[wy]![wx] = "rock";
      else if (ch === ".") tiles[wy]![wx] = "floor";
    }
  }
  // No stamped wanderers. Fights come from the district roll, Search, and sleep.
  // The ruling that imps hunt the PC is deferred, not cancelled.
}

export function buildOverworld(seed = 907): OverworldBuild {
  const rnd = mulberry32(seed);
  const w = OVERWORLD_WIDTH;
  const h = OVERWORLD_HEIGHT;
  const tiles: TileId[][] = [];

  for (let y = 0; y < h; y++) {
    const row: TileId[] = [];
    for (let x = 0; x < w; x++) {
      // Outer rock border.
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
        row.push("rock");
        continue;
      }
      const d = districtAt(x, y);
      let tile: TileId = "grass";
      if (d === "camp") {
        tile = rnd() < 0.55 ? "floor" : "grass";
      } else if (d === "forest_outer") {
        if (rnd() < 0.28) tile = "tree";
        else if (rnd() < 0.08) tile = "rock";
        else tile = rnd() < 0.4 ? "grass" : "floor";
      } else if (d === "lake") {
        if (x >= 112 || (x >= 104 && rnd() < 0.55)) tile = "water";
        else if (rnd() < 0.05) tile = "tree";
        else tile = "grass";
      } else if (d === "desert_outer") {
        if (rnd() < 0.06) tile = "rock";
        else if (rnd() < 0.02) tile = "tree";
        else tile = "floor";
      } else {
        // wilds
        if (rnd() < 0.04) tile = "tree";
        else if (rnd() < 0.03) tile = "rock";
        else tile = rnd() < 0.5 ? "grass" : "floor";
      }
      row.push(tile);
    }
    tiles.push(row);
  }

  const actors: ImpActor[] = [];
  stampCamp(tiles);

  // Portal cell → enemy strip (debug gallery). The player arrives beside it.
  let portal: Vec = { x: 63, y: 36 };
  for (let y = CAMP_BOUNDS.y0; y <= CAMP_BOUNDS.y1; y++) {
    for (let x = CAMP_BOUNDS.x0; x <= CAMP_BOUNDS.x1; x++) {
      if (tiles[y]![x] === "portal") portal = { x, y };
    }
  }
  const spawn = approachTile(tiles, portal);
  tiles[spawn.y]![spawn.x] = "floor";

  const exits: MapExit[] = [
    { dir: "portal", to: "strip", x: portal.x, y: portal.y, requires: [] },
  ];

  // Aggregate encounters for MapDef compatibility (district picker used at runtime).
  const encounters: MapEncounter[] = [
    ...DISTRICTS.forest_outer.encounters,
    ...DISTRICTS.lake.encounters,
    ...DISTRICTS.desert_outer.encounters,
    ...DISTRICTS.wilds.encounters,
  ];

  return {
    id: "overworld",
    name: "Mareth (near camp)",
    level: 0,
    width: w,
    height: h,
    spawn: { ...spawn },
    tiles,
    exits,
    encounters,
    discoveredFlag: "discovered.overworld",
    locationTags: "camp",
    actors,
  };
}

let cache: OverworldBuild | null = null;
export function getOverworld(): OverworldBuild {
  if (!cache) cache = buildOverworld();
  return cache;
}

/** Test helper: drop cached world. */
export function resetOverworldCache(): void {
  cache = null;
}
