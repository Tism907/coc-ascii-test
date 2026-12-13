/**
 * One screen of the v3 land. Tiles are a function of world position.
 * The 15,200×6,160 box is never allocated.
 */
import type { TileId } from "./palette";
import {
  FOOTPRINTS,
  PORTAL_TILE,
  WORLD_H,
  WORLD_W,
  footprintAt,
  isTransition,
  rectContains,
  zoneAt,
  ZONE_LIST,
  type Footprint,
  type ZoneDef,
} from "./world-data";

const ISLAND = FOOTPRINTS.find((f) => f.id === "marae-island")!;
const SEEP = FOOTPRINTS.find((f) => f.id === "seep")!;

function hash(x: number, y: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return (n ^ (n >>> 16)) >>> 0;
}

function roll(x: number, y: number): number {
  return (hash(x, y) % 1000) / 1000;
}

function biomeTile(zone: ZoneDef, x: number, y: number): TileId {
  const r = roll(x, y);
  switch (zone.biome) {
    case "forest":
      if (r < 0.22) return "tree";
      if (r < 0.26) return "rock";
      return r < 0.6 ? "grass" : "floor";
    case "desert":
      if (r < 0.05) return "rock";
      return "floor";
    case "lake":
      if (r < 0.04) return "tree";
      return "grass";
    case "mountain":
    case "hills":
      if (r < 0.1) return "rock";
      return r < 0.45 ? "floor" : "grass";
    case "swamp":
      if (r < 0.08) return "water";
      if (r < 0.16) return "tree";
      return "grass";
    case "ocean":
      return "water";
    case "beach":
      if (r < 0.06) return "water";
      return "floor";
    case "caves":
    case "tundra":
    case "crag":
    case "battlefield":
    case "blight":
      if (r < 0.08) return "rock";
      return "floor";
    default:
      return r < 0.55 ? "floor" : "grass";
  }
}

function inMoat(x: number, y: number): boolean {
  const ring = { x: ISLAND.x - 1, y: ISLAND.y - 1, w: ISLAND.w + 2, h: ISLAND.h + 2 };
  return rectContains(ring, x, y) && !rectContains(ISLAND, x, y);
}

export function inIslandMoat(x: number, y: number): boolean {
  return inMoat(x, y);
}

function circlesAt(x: number, y: number): ZoneDef[] {
  const hits: ZoneDef[] = [];
  for (const z of ZONE_LIST) {
    const dx = x - z.cx;
    const dy = y - z.cy;
    if (dx * dx + dy * dy <= z.r * z.r) hits.push(z);
  }
  return hits;
}

function transitionPair(hits: ZoneDef[]): [ZoneDef, ZoneDef] | null {
  for (let i = 0; i < hits.length; i++) {
    for (let j = i + 1; j < hits.length; j++) {
      if (isTransition(hits[i]!.id, hits[j]!.id)) return [hits[i]!, hits[j]!];
    }
  }
  return null;
}

function footprintTile(f: Footprint, x: number, y: number): TileId {
  if (f.id === "seep") return "water";
  const cx = f.x + Math.floor(f.w / 2);
  const cy = f.y + Math.floor(f.h / 2);
  if (x === cx && y === cy) return "chest";
  return "floor";
}

function outskirtsTile(a: ZoneDef, b: ZoneDef, x: number, y: number): TileId {
  const tile = biomeTile(roll(x, y) < 0.5 ? a : b, x, y);
  if (tile === "rock") return "floor";
  return tile;
}

/** Ground tile at a world coordinate. Camp tent and fire are applied by the caller. */
export function worldTile(x: number, y: number): TileId {
  if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) return "rock";
  if (x === PORTAL_TILE.x && y === PORTAL_TILE.y) return "portal";

  const zone = zoneAt(x, y);
  if (!zone) return "rock";

  if (inMoat(x, y)) return "water";
  if (rectContains(SEEP, x, y)) return "water";

  const foot = footprintAt(x, y);
  if (foot && foot.id !== "seep") return footprintTile(foot, x, y);

  const dx = Math.abs(x - PORTAL_TILE.x);
  const dy = Math.abs(y - PORTAL_TILE.y);
  if (zone.id === "P" && dx <= 2 && dy <= 2) return "floor";

  const hits = circlesAt(x, y);
  const pair = transitionPair(hits);
  if (pair) return outskirtsTile(pair[0], pair[1], x, y);
  if (hits.length === 0) return "floor";

  return biomeTile(zone, x, y);
}
