/**
 * World plumbing: contiguous overworld (default) + legacy pocket maps + strip.
 * Districts on the overworld drive location art, rest, and encounters.
 */
import campJson from "../content/maps/camp.json";
import forestJson from "../content/maps/forest_outer.json";
import lakeJson from "../content/maps/lake.json";
import desertJson from "../content/maps/desert_outer.json";
import { CAMP } from "./camp-map";
import { restampCamp } from "./camp-site";
import { parseMapRows } from "./map-parse";
import {
  DISTRICTS,
  districtAt,
  distanceFromCamp,
  getOverworld,
  OVERWORLD_CAMP_SPAWN,
  OVERWORLD_HEIGHT,
  OVERWORLD_WIDTH,
  type DistrictId,
  type OverworldBuild,
} from "./overworld-gen";
import { buildStripMap, type StripBuild } from "./strip-map";
import type { TileId } from "./palette";
import type { GameState, ImpActor, Vec } from "./types";

export interface MapExit {
  dir: string;
  to: string;
  x: number;
  y: number;
  requires: string[];
}

export interface MapEncounter {
  id: string;
  weight: number;
  monster: string;
  minLevel: number;
  /** When set, exploration opens this scene (narration → `[do combat]`) instead of raw fight. */
  scene?: string;
}

export interface MapDef {
  id: string;
  name: string;
  level: number;
  width: number;
  height: number;
  spawn?: Vec;
  rows?: string[];
  exits: MapExit[];
  encounters: MapEncounter[];
  discoveredFlag: string;
  locationTags: string;
}

let stripCache: StripBuild | null = null;
export function getStrip(): StripBuild {
  if (!stripCache) stripCache = buildStripMap();
  return stripCache;
}

function stripAsMapDef(): MapDef {
  const s = getStrip();
  return {
    id: s.id,
    name: s.name,
    level: s.level,
    width: s.width,
    height: s.height,
    spawn: s.spawn,
    exits: s.exits,
    encounters: s.encounters,
    discoveredFlag: s.discoveredFlag,
    locationTags: s.locationTags,
  };
}

function overworldAsMapDef(): MapDef {
  const o = getOverworld();
  return {
    id: o.id,
    name: o.name,
    level: o.level,
    width: o.width,
    height: o.height,
    spawn: o.spawn,
    exits: o.exits,
    encounters: o.encounters,
    discoveredFlag: o.discoveredFlag,
    locationTags: o.locationTags,
  };
}

/** Legacy pocket maps kept for travelTo / tests; default play uses overworld. */
export const MAPS: Record<string, MapDef> = {
  overworld: overworldAsMapDef(),
  camp: campJson as MapDef,
  forest_outer: forestJson as MapDef,
  lake: lakeJson as MapDef,
  desert_outer: desertJson as MapDef,
  strip: stripAsMapDef(),
};

export function currentMapId(state: GameState): string {
  return String(state.flags["world.map"] ?? "overworld");
}

export function currentMap(state: GameState): MapDef {
  const id = currentMapId(state);
  if (id === "strip") return stripAsMapDef();
  if (id === "overworld") return overworldAsMapDef();
  return MAPS[id] ?? MAPS.overworld;
}

export function discoverMap(state: GameState, mapId: string): void {
  const m =
    mapId === "strip" ? stripAsMapDef() : mapId === "overworld" ? overworldAsMapDef() : MAPS[mapId];
  if (!m) return;
  state.flags[m.discoveredFlag] = true;
}

export function isDiscovered(state: GameState, mapId: string): boolean {
  if (mapId === "camp" || mapId === "overworld") return true;
  const m = mapId === "strip" ? stripAsMapDef() : MAPS[mapId];
  if (!m) return false;
  return Boolean(state.flags[m.discoveredFlag]);
}

export function currentDistrictId(state: GameState): DistrictId | "pocket" | "strip" {
  const mapId = currentMapId(state);
  if (mapId === "strip") return "strip";
  if (mapId === "overworld") return districtAt(state.player.x, state.player.y);
  if (mapId === "camp") return "camp";
  if (mapId === "forest_outer" || mapId === "lake" || mapId === "desert_outer") {
    return mapId;
  }
  return "pocket";
}

/** Sync world.district / discovery flags from the player tile (overworld). */
export function syncDistrict(state: GameState): DistrictId | string {
  const id = currentDistrictId(state);
  state.flags["world.district"] = id;
  if (id === "camp" || id === "forest_outer" || id === "lake" || id === "desert_outer" || id === "wilds") {
    state.flags[`discovered.${id === "wilds" ? "wilds" : id}`] = true;
  }
  return id;
}

export function districtDisplayName(state: GameState): string {
  const id = currentDistrictId(state);
  if (id === "strip") return getStrip().name;
  if (id === "pocket") return currentMap(state).name;
  return DISTRICTS[id as DistrictId]?.name ?? currentMap(state).name;
}

export function isAtCamp(state: GameState): boolean {
  const id = currentDistrictId(state);
  return id === "camp" || currentMapId(state) === "camp";
}

/**
 * Pick a weighted encounter for the active district / map.
 * Effective level = player level + district danger + distance bonus on overworld.
 */
export function pickEncounter(state: GameState, roll01: number): MapEncounter | null {
  const mapId = currentMapId(state);
  let pool: MapEncounter[] = [];
  let danger = 0;

  if (mapId === "overworld") {
    const d = districtAt(state.player.x, state.player.y);
    const def = DISTRICTS[d];
    pool = def.encounters;
    danger = def.dangerBonus;
    const dist = distanceFromCamp(state.player.x, state.player.y, campOrigin(state));
    if (dist > 40) danger += 1;
    if (dist > 55) danger += 1;
  } else {
    pool = currentMap(state).encounters;
  }

  const level = (Number(state.stats.level) || 0) + danger;
  const filtered = pool.filter((e) => e.minLevel <= level);
  if (!filtered.length) return null;
  const total = filtered.reduce((s, e) => s + e.weight, 0);
  let t = roll01 * total;
  for (const e of filtered) {
    t -= e.weight;
    if (t <= 0) return e;
  }
  return filtered[filtered.length - 1] ?? null;
}

/** Encounter chance 0–100 for a step (or Search). */
export function encounterChanceAt(state: GameState): number {
  const mapId = currentMapId(state);
  if (mapId === "camp" || mapId === "strip") return 0;
  if (mapId === "overworld") {
    const d = districtAt(state.player.x, state.player.y);
    if (d === "camp") return 0;
    let ch = DISTRICTS[d].encounterChance;
    const dist = distanceFromCamp(state.player.x, state.player.y, campOrigin(state));
    if (dist > 35) ch += 2;
    if (dist > 50) ch += 3;
    return Math.min(40, ch);
  }
  // Legacy pocket maps.
  return 8;
}

export function seedWorldFlags(state: GameState): void {
  if (!state.flags["world.map"]) state.flags["world.map"] = "overworld";
  state.flags[overworldAsMapDef().discoveredFlag] = true;
  state.flags[MAPS.camp.discoveredFlag] = true;
  state.flags["discovered.forest_outer"] = true;
  state.flags["discovered.lake"] = true;
  state.flags["discovered.desert_outer"] = true;
  syncDistrict(state);
}

export interface Camera {
  x: number;
  y: number;
  viewW: number;
  viewH: number;
}

export function cameraFor(state: GameState, playerX: number, playerY: number, viewW = 32, viewH = 16): Camera {
  const w = state.width;
  const h = state.height;
  const vw = Math.min(viewW, w);
  const vh = Math.min(viewH, h);
  const x = Math.max(0, Math.min(Math.max(0, w - vw), playerX - Math.floor(vw / 2)));
  const y = Math.max(0, Math.min(Math.max(0, h - vh), playerY - Math.floor(vh / 2)));
  return { x, y, viewW: vw, viewH: vh };
}

export function locationArtKey(state: GameState): string {
  const mapId = currentMapId(state);
  if (mapId === "overworld") {
    const d = districtAt(state.player.x, state.player.y);
    return DISTRICTS[d].locationTags;
  }
  return currentMap(state).locationTags || mapId;
}

function exitDestOk(exit: MapExit): boolean {
  return (
    exit.to === "strip" ||
    exit.to === "camp" ||
    exit.to === "overworld" ||
    Boolean(MAPS[exit.to])
  );
}

function exitReqsMet(state: GameState, exit: MapExit): boolean {
  return exit.requires.every((req) => Boolean(state.flags[req]));
}

/** Exit at tile (nx,ny) on the active map, if requirements are met and dest exists. */
export function exitAt(state: GameState, nx: number, ny: number): MapExit | null {
  const m = currentMap(state);
  const exit = m.exits.find((e) => e.x === nx && e.y === ny);
  if (!exit || !exitDestOk(exit) || !exitReqsMet(state, exit)) return null;
  return exit;
}

/** Usable exits on the current map (same filter as border-walk `exitAt`). */
export function availableExits(state: GameState): MapExit[] {
  return currentMap(state).exits.filter((e) => exitDestOk(e) && exitReqsMet(state, e));
}

/** Human label for an exit destination (map name, or id). */
export function exitDestinationName(exit: MapExit): string {
  if (exit.to === "strip") return getStrip().name;
  if (exit.to === "overworld") return overworldAsMapDef().name;
  const def = MAPS[exit.to];
  return def?.name ?? exit.to;
}

/** Compact direction label for Leave buttons (N/E/S/W or raw dir). */
export function exitDirLabel(dir: string): string {
  const d = dir.toLowerCase();
  if (d === "north") return "N";
  if (d === "east") return "E";
  if (d === "south") return "S";
  if (d === "west") return "W";
  if (d === "portal") return "Portal";
  if (d === "recall") return "Camp";
  return dir;
}

function tilesFor(mapId: string): {
  tiles: TileId[][];
  width: number;
  height: number;
  player?: Vec;
  imp?: Vec;
  ferals: Vec[];
  actors?: ImpActor[];
} {
  if (mapId === "strip") {
    const s = getStrip();
    return {
      tiles: s.tiles.map((r) => r.slice()),
      width: s.width,
      height: s.height,
      player: { ...s.spawn },
      ferals: [],
      actors: s.actors.map((a) => ({ ...a, pos: { ...a.pos } })),
    };
  }
  if (mapId === "overworld") {
    const o = getOverworld();
    return {
      tiles: o.tiles.map((r) => r.slice()),
      width: o.width,
      height: o.height,
      player: { ...o.spawn },
      ferals: [],
      actors: o.actors.map((a) => ({ ...a, pos: { ...a.pos } })),
    };
  }
  if (mapId === "camp") {
    return {
      tiles: CAMP.tiles.map((r) => r.slice()),
      width: CAMP.width,
      height: CAMP.height,
      player: { ...CAMP.player },
      imp: { ...CAMP.imp },
      ferals: CAMP.ferals.map((p) => ({ ...p })),
    };
  }
  const def = MAPS[mapId];
  if (!def?.rows?.length) {
    const o = getOverworld();
    return {
      tiles: o.tiles.map((r) => r.slice()),
      width: o.width,
      height: o.height,
      player: def?.spawn ? { ...def.spawn } : { ...o.spawn },
      ferals: [],
    };
  }
  return parseMapRows(def.rows);
}

/**
 * Switch active map, swap tiles, place player at spawn, reset local imps for that map.
 */
export function travelTo(state: GameState, mapId: string): boolean {
  if (mapId !== "strip" && mapId !== "overworld" && !MAPS[mapId]) return false;
  if (mapId === "strip") MAPS.strip = stripAsMapDef();
  if (mapId === "overworld") MAPS.overworld = overworldAsMapDef();

  const parsed = tilesFor(mapId);
  const def =
    mapId === "strip"
      ? stripAsMapDef()
      : mapId === "overworld"
        ? overworldAsMapDef()
        : MAPS[mapId]!;
  discoverMap(state, mapId);
  state.flags["world.map"] = mapId;
  state.tiles = parsed.tiles;
  state.width = parsed.width;
  state.height = parsed.height;
  state.player = { ...(def.spawn ?? parsed.player ?? { x: 1, y: 1 }) };
  state.battle = null;
  state.grapple = null;
  state.bumpCooldown = 0;

  if (parsed.actors) {
    state.imps = parsed.actors;
  } else {
    const imps: ImpActor[] = [];
    if (parsed.imp) {
      imps.push({
        id: `${mapId}-imp-0`,
        kind: "imp",
        pos: { ...parsed.imp },
        stunBeatsLeft: 0,
        timesWon: 0,
      });
    }
    parsed.ferals.forEach((pos, i) => {
      imps.push({
        id: `${mapId}-feral-${i + 1}`,
        kind: "feral",
        voice: i === 0 ? "third" : "pov",
        pos: { ...pos },
        stunBeatsLeft: 0,
        timesWon: 0,
      });
    });
    state.imps = imps;
  }
  if (mapId === "overworld") restampCamp(state);
  syncDistrict(state);
  state.log.push({ text: `You arrive at ${def.name}.`, kind: "system" });
  return true;
}

function campOrigin(state: GameState): Vec {
  return state.camp?.stand ?? getOverworld().spawn;
}

export function setMap(state: GameState, mapId: string): boolean {
  return travelTo(state, mapId);
}

/** Return to the deposited camp, or the portal approach if none is down. */
export function recallToCamp(state: GameState, minutes = 15): boolean {
  if (currentMapId(state) !== "overworld") {
    if (!travelTo(state, "overworld")) return false;
  }
  const home = state.camp?.stand ?? getOverworld().spawn;
  state.player = { ...home };
  syncDistrict(state);
  const where = state.camp ? "camp" : "the portal";
  state.log.push({ text: `You make your way back to ${where}. (+${minutes} min)`, kind: "system" });
  return true;
}

export type { DistrictId, OverworldBuild };
export {
  DISTRICTS,
  districtAt,
  distanceFromCamp,
  getOverworld,
  OVERWORLD_CAMP_SPAWN,
  OVERWORLD_HEIGHT,
  OVERWORLD_WIDTH,
};
