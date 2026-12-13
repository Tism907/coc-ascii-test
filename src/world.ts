/**
 * World plumbing: contiguous overworld (default) + legacy pocket maps + strip.
 * Districts on the overworld drive location art, rest, and encounters.
 */
import campJson from "../content/maps/camp.json";
import forestJson from "../content/maps/forest_outer.json";
import lakeJson from "../content/maps/lake.json";
import desertJson from "../content/maps/desert_outer.json";
import { CAMP } from "./camp-map";
import { atCampSite, restampCamp } from "./camp-site";
import { parseMapRows } from "./map-parse";
import { buildStripMap, type StripBuild } from "./strip-map";
import type { TileId } from "./palette";
import type { GameState, ImpActor, Vec } from "./types";
import {
  CAMP_ENCOUNTERS,
  FOOTPRINTS,
  placeNameAt,
  PORTAL_TILE,
  SPAWN_TILE,
  WORLD_H,
  WORLD_W,
  ZONES,
  zoneAt,
  zoneById,
  type ZoneId,
} from "./world-data";
import { inIslandMoat, worldTile } from "./world-tiles";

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
  return {
    id: "overworld",
    name: "Mareth",
    level: 0,
    width: WORLD_W,
    height: WORLD_H,
    spawn: { ...SPAWN_TILE },
    exits: [{ dir: "portal", to: "strip", x: PORTAL_TILE.x, y: PORTAL_TILE.y, requires: [] }],
    encounters: ZONES.FO.encounters,
    discoveredFlag: "discovered.overworld",
    locationTags: "camp",
  };
}

/** Camp tent and fire sit on top of the generated land. Pocket maps still use state.tiles. */
export function readTile(state: GameState, x: number, y: number): TileId | undefined {
  if (currentMapId(state) === "overworld") {
    if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) return undefined;
    const camp = state.camp;
    if (camp && camp.tent.x === x && camp.tent.y === y) return "tent";
    if (camp && camp.fire.x === x && camp.fire.y === y) return "fire";
    return worldTile(x, y);
  }
  if (y < 0 || x < 0 || y >= state.height || x >= state.width) return undefined;
  return state.tiles[y]?.[x];
}

export function waterWalkable(state: GameState, x: number, y: number): boolean {
  const z = zoneAt(x, y);
  if (!z) return false;
  if (z.id === "OC") return true;
  if (z.id === "DS") return Boolean(state.flags["ship"]);
  if (z.id === "LK" && inIslandMoat(x, y)) return Boolean(state.flags["boat"]);
  return false;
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

export function currentZoneId(state: GameState): ZoneId | null {
  if (currentMapId(state) !== "overworld") return null;
  return zoneAt(state.player.x, state.player.y)?.id ?? null;
}

/** Sync world.zone / discovery from the player tile. */
export function syncZone(state: GameState): string {
  const mapId = currentMapId(state);
  if (mapId !== "overworld") {
    state.flags["world.zone"] = mapId;
    state.flags["world.district"] = mapId;
    return mapId;
  }
  const z = zoneAt(state.player.x, state.player.y);
  const id = z?.id ?? "void";
  state.flags["world.zone"] = id;
  state.flags["world.district"] = id;
  if (z) state.flags[`discovered.${z.id}`] = true;
  for (const f of FOOTPRINTS) {
    if (state.flags[`discovered.place.${f.id}`]) continue;
    const inside = state.player.x >= f.x && state.player.y >= f.y && state.player.x < f.x + f.w && state.player.y < f.y + f.h;
    const near =
      f.kind === "feature" &&
      state.player.x >= f.x - 1 &&
      state.player.y >= f.y - 1 &&
      state.player.x < f.x + f.w + 1 &&
      state.player.y < f.y + f.h + 1;
    if (!inside && !near) continue;
    state.flags[`discovered.place.${f.id}`] = true;
    state.log.push({ text: `You find ${f.name}.`, kind: "system" });
  }
  return id;
}

/**
 * Saves from the 128×64 map restore a position that is void on this land.
 * Drop that champion at the portal instead of a wall of rock. A save that
 * already stands in a zone on the current world is left alone.
 */
export function resettleStaleOverworld(state: GameState): boolean {
  if (currentMapId(state) !== "overworld") return false;
  const sizeOk = state.width === WORLD_W && state.height === WORLD_H;
  const here = zoneAt(state.player.x, state.player.y);
  if (sizeOk && here) return false;
  state.width = WORLD_W;
  state.height = WORLD_H;
  state.tiles = [];
  state.player = { ...SPAWN_TILE };
  if (state.camp && !zoneAt(state.camp.stand.x, state.camp.stand.y)) state.camp = null;
  state.edgeAsk = null;
  state.flags["discovered.overworld"] = true;
  state.flags["discovered.P"] = true;
  state.log.push({ text: "The land has shifted. You are back at the portal.", kind: "system" });
  syncZone(state);
  return true;
}

export function syncDistrict(state: GameState): string {
  return syncZone(state);
}

export function zoneDisplayName(state: GameState): string {
  if (currentMapId(state) === "overworld") {
    const name = placeNameAt(state.player.x, state.player.y);
    if (name) return name;
  }
  const id = currentZoneId(state);
  if (id) return ZONES[id].name;
  return currentMap(state).name;
}

export function districtDisplayName(state: GameState): string {
  return zoneDisplayName(state);
}

export function isAtCamp(state: GameState): boolean {
  return atCampSite(state);
}

/**
 * Pick a weighted encounter for the zone the player is standing in.
 * At a deposited camp, Search uses the Imp Gang pool.
 */
export function pickEncounter(state: GameState, roll01: number): MapEncounter | null {
  let pool: ZoneEncounterLike[] = [];
  if (atCampSite(state) && currentMapId(state) !== "strip") {
    pool = CAMP_ENCOUNTERS;
  } else if (currentMapId(state) === "overworld") {
    const z = zoneAt(state.player.x, state.player.y);
    pool = z?.encounters ?? [];
  } else {
    pool = currentMap(state).encounters;
  }

  const level = Number(state.stats.level) || 0;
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

interface ZoneEncounterLike {
  id: string;
  weight: number;
  monster: string;
  minLevel: number;
  scene?: string;
}

/** Encounter chance 0–100 for a step (or Search). */
export function encounterChanceAt(state: GameState): number {
  const mapId = currentMapId(state);
  if (mapId === "camp" || mapId === "strip") return 0;
  if (atCampSite(state)) return 0;
  if (mapId === "overworld") {
    const z = zoneAt(state.player.x, state.player.y);
    return z?.encounterChance ?? 0;
  }
  return 8;
}

export function seedWorldFlags(state: GameState): void {
  if (!state.flags["world.map"]) state.flags["world.map"] = "overworld";
  state.flags[overworldAsMapDef().discoveredFlag] = true;
  state.flags["discovered.P"] = true;
  syncZone(state);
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
    const z = zoneAt(state.player.x, state.player.y);
    return z?.locationTags ?? "camp";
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
    return {
      tiles: [],
      width: WORLD_W,
      height: WORLD_H,
      player: { ...SPAWN_TILE },
      ferals: [],
      actors: [],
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
    return {
      tiles: [],
      width: WORLD_W,
      height: WORLD_H,
      player: def?.spawn ? { ...def.spawn } : { ...SPAWN_TILE },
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

export function setMap(state: GameState, mapId: string): boolean {
  return travelTo(state, mapId);
}

export { zoneAt, zoneById, ZONES, WORLD_W as OVERWORLD_WIDTH, WORLD_H as OVERWORLD_HEIGHT, SPAWN_TILE as OVERWORLD_CAMP_SPAWN };
export type { ZoneId };
