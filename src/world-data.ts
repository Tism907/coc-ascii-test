/**
 * Surface land for Mareth. Zone areas stay the v3 tile counts, drawn as circles
 * traced from the arranged circle map. Touching pairs are outskirts. A long line
 * is a corridor that checks level and gear. Boat and ship stay flags.
 */
export const UNIT_W = 400;
export const UNIT_H = 280;
export const GRID_W = 38;
export const GRID_H = 22;
export const WORLD_W = GRID_W * UNIT_W;
export const WORLD_H = GRID_H * UNIT_H;

export type ZoneId =
  | "P"
  | "FO"
  | "FI"
  | "DW"
  | "LK"
  | "DO"
  | "DI"
  | "DD"
  | "BB"
  | "BO"
  | "BI"
  | "HL"
  | "LM"
  | "MT"
  | "HM"
  | "CR"
  | "PL"
  | "SW"
  | "BG"
  | "BR"
  | "DR"
  | "BE"
  | "OC"
  | "DS"
  | "CV"
  | "DC"
  | "TU"
  | "GR"
  | "AS";

export interface ZoneEncounter {
  id: string;
  weight: number;
  monster: string;
  minLevel: number;
  scene?: string;
}

export interface ZoneDef {
  id: ZoneId;
  name: string;
  areaLevel: number;
  levelInferred: boolean;
  ux: number;
  uy: number;
  uw: number;
  uh: number;
  biome: string;
  locationTags: string;
  encounterChance: number;
  encounters: ZoneEncounter[];
  x: number;
  y: number;
  w: number;
  h: number;
  /** Circle center and radius, in tiles. The circle's area is w*h. */
  cx: number;
  cy: number;
  r: number;
}

export interface ZoneLink {
  from: ZoneId;
  to: ZoneId;
  kind: "open" | "level" | "long" | "boat";
  minLevel: number;
  gear?: string;
  /** Flag that opens a long line. Unnamed passes leave this for a later name. */
  gearFlag?: string;
  gearProvisional?: boolean;
  boatFlag?: "boat" | "ship";
  levelInferred?: boolean;
}

export type PlaceStatus = "ruling" | "canon" | "proposal";

export interface Footprint {
  id: string;
  name: string;
  zone: ZoneId;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: string;
  place: PlaceStatus;
  /** Size is not Whitney's farm, a minotaur camp, the Bazaar, or He'Xin Dao. */
  sizeProvisional: boolean;
  placementProvisional: boolean;
  /** Drawn inside another footprint. Not added to the zone fill twice. */
  nestedIn?: string;
  provisional: boolean;
}

const FOREST: ZoneEncounter[] = [
  { id: "imp", weight: 45, monster: "imp", minLevel: 0 },
  { id: "feral", weight: 25, monster: "feral", minLevel: 0 },
  { id: "goblin", weight: 10, monster: "Goblin", minLevel: 0 },
  { id: "imp_lord", weight: 10, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
  { id: "imp_pack", weight: 10, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
];

const LAKE: ZoneEncounter[] = [
  { id: "imp", weight: 45, monster: "imp", minLevel: 0 },
  { id: "feral", weight: 20, monster: "feral", minLevel: 0 },
  { id: "goblin", weight: 15, monster: "Goblin", minLevel: 1 },
  { id: "imp_lord", weight: 12, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
  { id: "imp_pack", weight: 8, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
];

const DESERT: ZoneEncounter[] = [
  { id: "imp", weight: 30, monster: "imp", minLevel: 0 },
  { id: "feral", weight: 25, monster: "feral", minLevel: 0 },
  { id: "goblin", weight: 15, monster: "Goblin", minLevel: 1 },
  { id: "imp_warlord", weight: 15, monster: "ImpWarlord", minLevel: 0, scene: "imp_warlord_encounter" },
  { id: "imp_pack", weight: 10, monster: "ImpPack", minLevel: 0, scene: "imp_pack_encounter" },
  { id: "imp_lord", weight: 5, monster: "ImpLord", minLevel: 0, scene: "imp_lord_encounter" },
];

export const CAMP_ENCOUNTERS: ZoneEncounter[] = [
  { id: "imp_gang", weight: 100, monster: "ImpGang", minLevel: 0, scene: "imp_gangabanga_explosions" },
];

function farPool(level: number): ZoneEncounter[] {
  const rows: ZoneEncounter[] = [
    { id: "imp", weight: 30, monster: "imp", minLevel: level },
    { id: "feral", weight: 25, monster: "feral", minLevel: level },
    { id: "goblin", weight: 15, monster: "Goblin", minLevel: level },
    { id: "imp_lord", weight: 10, monster: "ImpLord", minLevel: level, scene: "imp_lord_encounter" },
    { id: "imp_pack", weight: 10, monster: "ImpPack", minLevel: level, scene: "imp_pack_encounter" },
    { id: "imp_warlord", weight: 10, monster: "ImpWarlord", minLevel: level, scene: "imp_warlord_encounter" },
  ];
  if (level >= 9) {
    rows.push({
      id: "imp_overlord",
      weight: 8,
      monster: "ImpOverlord",
      minLevel: level,
      scene: "imp_overlord_encounter",
    });
  }
  return rows;
}

function chance(level: number): number {
  return Math.min(40, 6 + Math.floor(level / 10));
}

interface ZoneSeed {
  id: ZoneId;
  name: string;
  areaLevel: number;
  inferred?: boolean;
  ux: number;
  uy: number;
  uw: number;
  uh: number;
  biome: string;
  locationTags: string;
  encounterChance?: number;
  encounters?: ZoneEncounter[];
}

const SEEDS: ZoneSeed[] = [
  { id: "P", name: "Portal Clearing", areaLevel: 0, ux: 15, uy: 7, uw: 1, uh: 1, biome: "portal", locationTags: "camp", encounterChance: 0, encounters: [] },
  { id: "FO", name: "Forest Outer", areaLevel: 0, ux: 12, uy: 6, uw: 3, uh: 3, biome: "forest", locationTags: "forest", encounterChance: 7, encounters: FOREST },
  { id: "FI", name: "Forest Inner", areaLevel: 3, ux: 9, uy: 6, uw: 3, uh: 3, biome: "forest", locationTags: "forest" },
  { id: "DW", name: "Deepwoods", areaLevel: 7, ux: 5, uy: 4, uw: 4, uh: 3, biome: "forest", locationTags: "forest" },
  { id: "LK", name: "Lake", areaLevel: 0, ux: 16, uy: 6, uw: 5, uh: 3, biome: "lake", locationTags: "lake", encounterChance: 6, encounters: LAKE },
  { id: "DO", name: "Desert Outer", areaLevel: 1, ux: 10, uy: 9, uw: 4, uh: 3, biome: "desert", locationTags: "desert", encounterChance: 8, encounters: DESERT },
  { id: "DI", name: "Desert Inner", areaLevel: 10, ux: 10, uy: 12, uw: 4, uh: 3, biome: "desert", locationTags: "desert" },
  { id: "DD", name: "Deep Desert", areaLevel: 65, ux: 4, uy: 9, uw: 6, uh: 4, biome: "desert", locationTags: "desert" },
  { id: "BB", name: "Battlefield Boundary", areaLevel: 16, ux: 14, uy: 9, uw: 3, uh: 3, biome: "battlefield", locationTags: "battlefield" },
  { id: "BO", name: "Battlefield Outer", areaLevel: 19, ux: 14, uy: 12, uw: 4, uh: 4, biome: "battlefield", locationTags: "battlefield" },
  { id: "BI", name: "Battlefield Inner", areaLevel: 25, inferred: true, ux: 10, uy: 15, uw: 4, uh: 4, biome: "battlefield", locationTags: "battlefield" },
  { id: "HL", name: "Hills", areaLevel: 5, ux: 17, uy: 9, uw: 4, uh: 3, biome: "hills", locationTags: "hills" },
  { id: "LM", name: "Low Mountains", areaLevel: 15, ux: 21, uy: 9, uw: 4, uh: 3, biome: "mountain", locationTags: "mountain" },
  { id: "MT", name: "Mountain", areaLevel: 30, ux: 22, uy: 5, uw: 5, uh: 4, biome: "mountain", locationTags: "mountain" },
  { id: "HM", name: "High Mountains", areaLevel: 55, ux: 27, uy: 2, uw: 6, uh: 4, biome: "mountain", locationTags: "mountain" },
  { id: "CR", name: "Volcanic Crag", areaLevel: 65, ux: 32, uy: 6, uw: 5, uh: 5, biome: "crag", locationTags: "crag" },
  { id: "PL", name: "Plains", areaLevel: 9, ux: 18, uy: 12, uw: 5, uh: 3, biome: "plains", locationTags: "plains" },
  { id: "SW", name: "Swamp", areaLevel: 13, ux: 23, uy: 12, uw: 3, uh: 3, biome: "swamp", locationTags: "swamp" },
  { id: "BG", name: "Bog", areaLevel: 23, ux: 25, uy: 9, uw: 3, uh: 3, biome: "swamp", locationTags: "swamp" },
  { id: "BR", name: "Blight Ridge", areaLevel: 21, ux: 22, uy: 15, uw: 3, uh: 3, biome: "blight", locationTags: "blight" },
  { id: "DR", name: "Defiled Ravine", areaLevel: 36, ux: 18, uy: 15, uw: 4, uh: 3, biome: "blight", locationTags: "blight" },
  { id: "BE", name: "Beach", areaLevel: 25, ux: 25, uy: 15, uw: 6, uh: 2, biome: "beach", locationTags: "beach" },
  { id: "OC", name: "Ocean", areaLevel: 25, ux: 25, uy: 17, uw: 6, uh: 3, biome: "ocean", locationTags: "ocean" },
  { id: "DS", name: "Deep Sea", areaLevel: 45, inferred: true, ux: 19, uy: 18, uw: 6, uh: 3, biome: "ocean", locationTags: "ocean" },
  { id: "CV", name: "Caves", areaLevel: 30, ux: 28, uy: 12, uw: 4, uh: 3, biome: "caves", locationTags: "caves" },
  { id: "DC", name: "Deep Caves", areaLevel: 65, ux: 34, uy: 18, uw: 4, uh: 4, biome: "caves", locationTags: "caves" },
  { id: "TU", name: "Tundra", areaLevel: 35, ux: 31, uy: 15, uw: 5, uh: 3, biome: "tundra", locationTags: "tundra" },
  { id: "GR", name: "Glacial Rift", areaLevel: 65, ux: 33, uy: 11, uw: 5, uh: 4, biome: "tundra", locationTags: "tundra" },
  { id: "AS", name: "Ashlands", areaLevel: 35, ux: 28, uy: 8, uw: 4, uh: 4, biome: "crag", locationTags: "ashlands" },
];

/** Centers traced from the arranged circle map, then fitted into this world. */
const CIRCLE: Record<ZoneId, { cx: number; cy: number }> = {
  P: { cx: 4366, cy: 2498 },
  FO: { cx: 4470, cy: 1656 },
  FI: { cx: 4450, cy: 829 },
  DW: { cx: 3568, cy: 656 },
  LK: { cx: 5001, cy: 2853 },
  DO: { cx: 3767, cy: 2804 },
  DI: { cx: 2978, cy: 3346 },
  DD: { cx: 965, cy: 5179 },
  BB: { cx: 8395, cy: 1776 },
  BO: { cx: 9272, cy: 2223 },
  BI: { cx: 8594, cy: 3095 },
  HL: { cx: 6205, cy: 2098 },
  LM: { cx: 7228, cy: 3488 },
  MT: { cx: 6403, cy: 5314 },
  HM: { cx: 4228, cy: 4332 },
  CR: { cx: 9525, cy: 5214 },
  PL: { cx: 7078, cy: 1566 },
  SW: { cx: 2691, cy: 980 },
  BG: { cx: 3073, cy: 1785 },
  BR: { cx: 7457, cy: 4358 },
  DR: { cx: 5303, cy: 5504 },
  BE: { cx: 2044, cy: 3596 },
  OC: { cx: 1736, cy: 2543 },
  DS: { cx: 803, cy: 903 },
  CV: { cx: 5964, cy: 3868 },
  DC: { cx: 9684, cy: 757 },
  TU: { cx: 5809, cy: 733 },
  GR: { cx: 2741, cy: 5314 },
  AS: { cx: 8781, cy: 4199 },
};

function finish(seed: ZoneSeed): ZoneDef {
  const encounters = seed.encounters ?? farPool(seed.areaLevel);
  const w = seed.uw * UNIT_W;
  const h = seed.uh * UNIT_H;
  const circle = CIRCLE[seed.id];
  return {
    id: seed.id,
    name: seed.name,
    areaLevel: seed.areaLevel,
    levelInferred: Boolean(seed.inferred),
    ux: seed.ux,
    uy: seed.uy,
    uw: seed.uw,
    uh: seed.uh,
    biome: seed.biome,
    locationTags: seed.locationTags,
    encounterChance: seed.encounterChance ?? chance(seed.areaLevel),
    encounters,
    x: circle.cx - Math.floor(w / 2),
    y: circle.cy - Math.floor(h / 2),
    w,
    h,
    cx: circle.cx,
    cy: circle.cy,
    r: Math.sqrt((w * h) / Math.PI),
  };
}

export const ZONES: Record<ZoneId, ZoneDef> = Object.fromEntries(SEEDS.map((s) => [s.id, finish(s)])) as Record<ZoneId, ZoneDef>;

export const ZONE_LIST: ZoneDef[] = SEEDS.map((s) => ZONES[s.id]);

export const LINKS: ZoneLink[] = [
  { from: "P", to: "LK", kind: "open", minLevel: 0 },
  { from: "P", to: "DO", kind: "level", minLevel: 1 },
  { from: "FO", to: "FI", kind: "level", minLevel: 3 },
  { from: "LK", to: "DO", kind: "level", minLevel: 1 },
  { from: "HL", to: "PL", kind: "level", minLevel: 9 },
  { from: "FI", to: "DW", kind: "level", minLevel: 7 },
  { from: "DW", to: "SW", kind: "level", minLevel: 13 },
  { from: "SW", to: "BG", kind: "level", minLevel: 23 },
  { from: "BB", to: "BO", kind: "level", minLevel: 19 },
  { from: "BO", to: "BI", kind: "level", minLevel: 25, levelInferred: true },
  { from: "BI", to: "AS", kind: "level", minLevel: 35 },
  { from: "AS", to: "CR", kind: "level", minLevel: 65 },
  { from: "MT", to: "DR", kind: "level", minLevel: 36 },
  { from: "DO", to: "DI", kind: "level", minLevel: 10 },
  { from: "LM", to: "BR", kind: "level", minLevel: 21 },
  { from: "DI", to: "BE", kind: "level", minLevel: 25 },
  { from: "BE", to: "OC", kind: "level", minLevel: 25 },
  { from: "LM", to: "BB", kind: "long", minLevel: 16, gearFlag: "gear.LM-BB" },
  { from: "HL", to: "LM", kind: "long", minLevel: 15, gearFlag: "gear.HL-LM" },
  { from: "DI", to: "DD", kind: "long", minLevel: 65, gear: "sandstorm goggles and veil", gearFlag: "gear.sandstorm", gearProvisional: true },
  { from: "OC", to: "DS", kind: "boat", minLevel: 45, boatFlag: "ship", levelInferred: true },
  { from: "HL", to: "CV", kind: "long", minLevel: 30, gearFlag: "gear.HL-CV" },
  { from: "CV", to: "DR", kind: "long", minLevel: 36, gearFlag: "gear.CV-DR" },
  { from: "BR", to: "CV", kind: "long", minLevel: 30, gearFlag: "gear.BR-CV" },
  { from: "HL", to: "TU", kind: "long", minLevel: 35, gearFlag: "gear.HL-TU" },
  { from: "PL", to: "BB", kind: "long", minLevel: 16, gearFlag: "gear.PL-BB" },
  { from: "FO", to: "HL", kind: "long", minLevel: 5, gearFlag: "gear.FO-HL" },
  { from: "LK", to: "HL", kind: "long", minLevel: 5, gearFlag: "gear.LK-HL" },
  { from: "CV", to: "DC", kind: "long", minLevel: 65, gear: "rope and a light", gearFlag: "gear.rope-light", gearProvisional: true },
];

const LINK_KEY = new Map<string, ZoneLink>();
for (const link of LINKS) LINK_KEY.set(`${link.from}>${link.to}`, link);

export function forwardLink(from: ZoneId, to: ZoneId): ZoneLink | undefined {
  return LINK_KEY.get(`${from}>${to}`);
}

export function linkedEitherWay(a: ZoneId, b: ZoneId): boolean {
  return Boolean(forwardLink(a, b) ?? forwardLink(b, a));
}

export function isTransition(a: ZoneId, b: ZoneId): boolean {
  const link = forwardLink(a, b) ?? forwardLink(b, a);
  return Boolean(link && (link.kind === "open" || link.kind === "level"));
}

export function isLongLine(a: ZoneId, b: ZoneId): boolean {
  const link = forwardLink(a, b) ?? forwardLink(b, a);
  return Boolean(link && (link.kind === "long" || link.kind === "boat"));
}

const CORRIDOR_HALF = 12;

export interface TileRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function rectsShareEdge(a: TileRect, b: TileRect): boolean {
  const ax2 = a.x + a.w;
  const ay2 = a.y + a.h;
  const bx2 = b.x + b.w;
  const by2 = b.y + b.h;
  if (ax2 === b.x || bx2 === a.x) {
    return Math.min(ay2, by2) - Math.max(a.y, b.y) > 0;
  }
  if (ay2 === b.y || by2 === a.y) {
    return Math.min(ax2, bx2) - Math.max(a.x, b.x) > 0;
  }
  return false;
}

export function rectsOverlap(a: TileRect, b: TileRect): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

export function rectContains(r: TileRect, x: number, y: number): boolean {
  return x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
}

function circleHits(x: number, y: number): ZoneDef[] {
  const hits: ZoneDef[] = [];
  for (const z of ZONE_LIST) {
    const dx = x - z.cx;
    const dy = y - z.cy;
    if (dx * dx + dy * dy <= z.r * z.r) hits.push(z);
  }
  return hits;
}

function dist2(z: ZoneDef, x: number, y: number): number {
  const dx = x - z.cx;
  const dy = y - z.cy;
  return dx * dx + dy * dy;
}

/** Lower zone owns a transition lens. Equal levels belong to the smaller circle. */
function overlapOwner(hits: ZoneDef[]): ZoneDef | null {
  let best: ZoneDef | null = null;
  for (let i = 0; i < hits.length; i++) {
    for (let j = i + 1; j < hits.length; j++) {
      const a = hits[i]!;
      const b = hits[j]!;
      if (!isTransition(a.id, b.id)) continue;
      const low = a.areaLevel < b.areaLevel ? a : b.areaLevel < a.areaLevel ? b : a.r <= b.r ? a : b;
      if (!best || low.areaLevel < best.areaLevel || (low.areaLevel === best.areaLevel && low.r < best.r)) best = low;
    }
  }
  return best;
}

interface CorridorHit {
  link: ZoneLink;
  along: number;
}

function corridorHit(x: number, y: number): CorridorHit | null {
  let best: CorridorHit | null = null;
  let bestD = CORRIDOR_HALF * CORRIDOR_HALF + 1;
  for (const link of LINKS) {
    if (link.kind !== "long" && link.kind !== "boat") continue;
    const a = ZONES[link.from];
    const b = ZONES[link.to];
    const dx = b.cx - a.cx;
    const dy = b.cy - a.cy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const x0 = a.cx + ux * a.r;
    const y0 = a.cy + uy * a.r;
    const x1 = b.cx - ux * b.r;
    const y1 = b.cy - uy * b.r;
    const sx = x1 - x0;
    const sy = y1 - y0;
    const sl = sx * sx + sy * sy;
    if (sl < 1) continue;
    let t = ((x - x0) * sx + (y - y0) * sy) / sl;
    t = Math.max(0, Math.min(1, t));
    const px = x0 + sx * t;
    const py = y0 + sy * t;
    const ddx = x - px;
    const ddy = y - py;
    const d2 = ddx * ddx + ddy * ddy;
    if (d2 <= CORRIDOR_HALF * CORRIDOR_HALF && d2 < bestD) {
      bestD = d2;
      best = { link, along: t };
    }
  }
  return best;
}

export function zoneAt(x: number, y: number): ZoneDef | null {
  if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) return null;
  const hits = circleHits(x, y);
  if (hits.length === 1) return hits[0]!;
  if (hits.length > 1) {
    return overlapOwner(hits) ?? hits.reduce((p, z) => (dist2(z, x, y) < dist2(p, x, y) ? z : p));
  }
  const gate = corridorHit(x, y);
  if (!gate) return null;
  return gate.along < 0.5 ? ZONES[gate.link.from] : ZONES[gate.link.to];
}

/** Outskirts name on a transition lens or a long-line corridor. */
export function placeNameAt(x: number, y: number): string | null {
  const hits = circleHits(x, y);
  if (hits.length >= 2) {
    let pair: [ZoneDef, ZoneDef] | null = null;
    for (let i = 0; i < hits.length && !pair; i++) {
      for (let j = i + 1; j < hits.length; j++) {
        if (isTransition(hits[i]!.id, hits[j]!.id)) {
          pair = [hits[i]!, hits[j]!];
          break;
        }
      }
    }
    if (pair) return `Outskirts of ${pair[0].name} and ${pair[1].name}`;
  }
  if (hits.length === 1) return hits[0]!.name;
  const gate = corridorHit(x, y);
  if (gate) return `Outskirts of ${ZONES[gate.link.from].name} and ${ZONES[gate.link.to].name}`;
  return null;
}

export function zoneById(id: string): ZoneDef | null {
  return (ZONES as Record<string, ZoneDef>)[id] ?? null;
}

const STEP_DIRS = [
  { x: 0, y: -1, dir: "N" },
  { x: 1, y: 0, dir: "E" },
  { x: 0, y: 1, dir: "S" },
  { x: -1, y: 0, dir: "W" },
] as const;

/** One step from `from` into `to`, along their overlap or corridor. */
export function gateMouth(fromId: ZoneId, toId: ZoneId): { x: number; y: number; nx: number; ny: number; dir: "N" | "E" | "S" | "W" } | null {
  const a = ZONES[fromId];
  const b = ZONES[toId];
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  const dist = Math.hypot(dx, dy) || 1;
  const steps = Math.ceil(dist);
  for (let i = 0; i <= steps; i++) {
    const x = Math.round(a.cx + (dx * i) / steps);
    const y = Math.round(a.cy + (dy * i) / steps);
    for (const step of STEP_DIRS) {
      const nx = x + step.x;
      const ny = y + step.y;
      if (zoneAt(x, y)?.id === fromId && zoneAt(nx, ny)?.id === toId) {
        return { x, y, nx, ny, dir: step.dir };
      }
    }
  }
  return null;
}

const RULED_SIZES = new Set(["whitney", "hexindao", "bazaar", "minotaur-lm", "minotaur-mt-a", "minotaur-mt-b", "minotaur-hm"]);

interface FootSeed {
  id: string;
  name: string;
  zone: ZoneId;
  w: number;
  h: number;
  kind: string;
  place: PlaceStatus;
  placementProvisional?: boolean;
  nestedIn?: string;
  pin?: "west" | "east-shore" | "island" | "ne-shore";
}

const FOOT_SEEDS: FootSeed[] = [
  { id: "burnt-forest", name: "Burnt forest", zone: "FO", w: 400, h: 280, kind: "npc", place: "canon", placementProvisional: false },
  { id: "wood-elves", name: "Wood Elves grove", zone: "FI", w: 200, h: 140, kind: "town", place: "canon" },
  { id: "bee-hive", name: "Bee Hive", zone: "FI", w: 100, h: 70, kind: "dungeon", place: "canon" },
  { id: "zetaz", name: "Zetaz's Deep Cave", zone: "DW", w: 120, h: 80, kind: "dungeon", place: "canon" },
  { id: "kitsune", name: "Kitsune Shrine", zone: "DW", w: 60, h: 40, kind: "shrine", place: "canon" },
  { id: "twilight", name: "Twilight Grove", zone: "DW", w: 160, h: 120, kind: "dungeon", place: "proposal", placementProvisional: true },
  { id: "troll-village", name: "Troll Village", zone: "DW", w: 200, h: 140, kind: "town", place: "canon" },
  { id: "marae-island", name: "Marae's Island", zone: "LK", w: 400, h: 280, kind: "town", place: "canon", pin: "island" },
  { id: "temple-marae", name: "Temple of Marae", zone: "LK", w: 100, h: 70, kind: "temple", place: "proposal", placementProvisional: true, nestedIn: "marae-island" },
  { id: "whitney", name: "Whitney's Farm", zone: "LK", w: 200, h: 140, kind: "farm", place: "ruling" },
  { id: "amily", name: "Amily's Town", zone: "LK", w: 300, h: 210, kind: "town", place: "proposal", placementProvisional: true, pin: "ne-shore" },
  { id: "seep", name: "Factory fluid seep", zone: "LK", w: 40, h: 20, kind: "feature", place: "canon", pin: "east-shore" },
  { id: "rathazul", name: "Rathazul's lakeside camp", zone: "LK", w: 60, h: 40, kind: "npc", place: "proposal", placementProvisional: true },
  { id: "teladre", name: "Tel'Adre", zone: "DO", w: 600, h: 420, kind: "city", place: "canon" },
  { id: "sand-witch", name: "Sand Witch Cave", zone: "DO", w: 100, h: 70, kind: "dungeon", place: "canon" },
  { id: "oasis", name: "Oasis", zone: "DO", w: 160, h: 120, kind: "feature", place: "canon" },
  { id: "ant-colony", name: "Ant Colony", zone: "DO", w: 80, h: 60, kind: "feature", place: "canon" },
  { id: "fountain", name: "Corrupting fountain", zone: "DO", w: 20, h: 20, kind: "feature", place: "canon" },
  { id: "lucia", name: "Lucia's camp", zone: "DI", w: 120, h: 80, kind: "npc", place: "canon" },
  { id: "desert-ruins", name: "Desert ruins", zone: "DI", w: 200, h: 140, kind: "feature", place: "canon" },
  { id: "pyramid", name: "Ancient Pyramid", zone: "DD", w: 300, h: 240, kind: "dungeon", place: "proposal", placementProvisional: true },
  { id: "dilapidated", name: "Dilapidated Shrine", zone: "BB", w: 60, h: 40, kind: "shrine", place: "canon" },
  { id: "hexindao", name: "He'Xin Dao", zone: "HL", w: 400, h: 280, kind: "city", place: "ruling", placementProvisional: true },
  { id: "river-dungeon", name: "River Dungeon", zone: "HL", w: 160, h: 120, kind: "dungeon", place: "proposal", placementProvisional: true },
  { id: "hidden-cave", name: "Hidden Cave", zone: "HL", w: 80, h: 60, kind: "dungeon", place: "proposal", placementProvisional: true },
  { id: "goblin-city", name: "Goblin Origin City", zone: "LM", w: 400, h: 280, kind: "city", place: "ruling", placementProvisional: true },
  { id: "minotaur-lm", name: "Minotaur camp", zone: "LM", w: 400, h: 280, kind: "minotaur", place: "ruling" },
  { id: "salon", name: "Lynnette's Salon", zone: "LM", w: 40, h: 30, kind: "npc", place: "canon" },
  { id: "quarry", name: "Quarry", zone: "LM", w: 200, h: 140, kind: "mine", place: "canon" },
  { id: "factory", name: "Factory", zone: "MT", w: 300, h: 200, kind: "dungeon", place: "canon", pin: "west" },
  { id: "demon-lab", name: "Demon Laboratory", zone: "MT", w: 200, h: 140, kind: "dungeon", place: "canon" },
  { id: "mindbreaker", name: "Mindbreaker cave", zone: "MT", w: 100, h: 70, kind: "dungeon", place: "canon" },
  { id: "minotaur-mt-a", name: "Minotaur camp", zone: "MT", w: 400, h: 280, kind: "minotaur", place: "ruling" },
  { id: "minotaur-mt-b", name: "Minotaur camp", zone: "MT", w: 400, h: 280, kind: "minotaur", place: "ruling" },
  { id: "temple-divine", name: "Temple of the Divine", zone: "HM", w: 200, h: 140, kind: "temple", place: "canon" },
  { id: "phoenix", name: "Phoenix Tower", zone: "HM", w: 80, h: 80, kind: "dungeon", place: "canon" },
  { id: "keep", name: "Lethice's Keep", zone: "HM", w: 600, h: 420, kind: "city", place: "canon" },
  { id: "minotaur-hm", name: "Minotaur camp", zone: "HM", w: 400, h: 280, kind: "minotaur", place: "ruling" },
  { id: "nekobake", name: "Nekobake Inn", zone: "HM", w: 80, h: 60, kind: "town", place: "canon" },
  { id: "avian", name: "Avian Cave", zone: "HM", w: 80, h: 60, kind: "dungeon", place: "canon" },
  { id: "bazaar", name: "Bizarre Bazaar", zone: "PL", w: 400, h: 280, kind: "city", place: "ruling" },
  { id: "owca", name: "Owca", zone: "PL", w: 200, h: 140, kind: "town", place: "canon" },
  { id: "sonia", name: "Sonia Dalton's creek cave", zone: "SW", w: 40, h: 30, kind: "npc", place: "canon" },
  { id: "den", name: "Den of Desire", zone: "BR", w: 120, h: 80, kind: "dungeon", place: "canon" },
  { id: "defiled-temple", name: "Defiled Temple", zone: "DR", w: 200, h: 140, kind: "temple", place: "proposal", placementProvisional: true },
  { id: "ravine-mine", name: "Ravine mine", zone: "DR", w: 120, h: 80, kind: "mine", place: "canon" },
  { id: "beach-mine", name: "Beach mine", zone: "BE", w: 120, h: 80, kind: "mine", place: "canon" },
  { id: "trench", name: "The Trench", zone: "OC", w: 200, h: 140, kind: "town", place: "proposal", placementProvisional: true },
  { id: "sunken", name: "Sunken City", zone: "OC", w: 300, h: 200, kind: "dungeon", place: "proposal", placementProvisional: true },
  { id: "tundra-mine", name: "Tundra mine", zone: "TU", w: 120, h: 80, kind: "mine", place: "canon" },
  { id: "ebon", name: "Ebon Labyrinth", zone: "CV", w: 200, h: 160, kind: "dungeon", place: "canon" },
  { id: "cave-mine", name: "Mine", zone: "CV", w: 120, h: 80, kind: "dungeon", place: "canon" },
  { id: "anzu", name: "Anzu's Palace", zone: "GR", w: 300, h: 240, kind: "dungeon", place: "canon" },
  { id: "ruined-shrine", name: "Ruined Shrine", zone: "GR", w: 60, h: 40, kind: "shrine", place: "canon" },
  { id: "ash-mine", name: "Ashlands mine", zone: "AS", w: 120, h: 80, kind: "mine", place: "canon" },
];

function overlapsAny(r: TileRect, rs: TileRect[]): boolean {
  return rs.some((o) => rectsOverlap(r, o));
}

function insideCircle(zone: ZoneDef, r: TileRect): boolean {
  const margin = zone.r - 2;
  const corners = [
    [r.x, r.y],
    [r.x + r.w - 1, r.y],
    [r.x, r.y + r.h - 1],
    [r.x + r.w - 1, r.y + r.h - 1],
  ];
  return corners.every(([x, y]) => {
    const dx = x! - zone.cx;
    const dy = y! - zone.cy;
    return dx * dx + dy * dy <= margin * margin;
  });
}

function packIn(zone: ZoneDef, item: { w: number; h: number }, taken: TileRect[]): TileRect | null {
  const x0 = Math.ceil(zone.cx - zone.r);
  const y0 = Math.ceil(zone.cy - zone.r);
  const x1 = Math.floor(zone.cx + zone.r) - item.w;
  const y1 = Math.floor(zone.cy + zone.r) - item.h;
  for (let y = y0; y <= y1; y += 8) {
    for (let x = x0; x <= x1; x += 8) {
      const r = { x, y, w: item.w, h: item.h };
      if (!insideCircle(zone, r) || overlapsAny(r, taken)) continue;
      return r;
    }
  }
  return null;
}

function pullInside(zone: ZoneDef, rect: TileRect): TileRect {
  let x = rect.x;
  let y = rect.y;
  for (let i = 0; i < 80; i++) {
    const next = { x, y, w: rect.w, h: rect.h };
    if (insideCircle(zone, next)) return next;
    const mx = x + rect.w / 2;
    const my = y + rect.h / 2;
    const dx = zone.cx - mx;
    const dy = zone.cy - my;
    const d = Math.hypot(dx, dy) || 1;
    x = Math.round(x + (dx / d) * 8);
    y = Math.round(y + (dy / d) * 8);
  }
  throw new Error(`pin escapes ${zone.id}`);
}

function pinRect(seed: FootSeed, zone: ZoneDef, placed: Map<string, TileRect>): TileRect {
  if (seed.pin === "west") {
    return pullInside(zone, {
      x: Math.round(zone.cx - zone.r + 16),
      y: Math.round(zone.cy - seed.h / 2),
      w: seed.w,
      h: seed.h,
    });
  }
  if (seed.pin === "east-shore") {
    return pullInside(zone, {
      x: Math.round(zone.cx + zone.r - seed.w - 8),
      y: Math.round(zone.cy - seed.h / 2),
      w: seed.w,
      h: seed.h,
    });
  }
  if (seed.pin === "ne-shore") {
    return pullInside(zone, {
      x: Math.round(zone.cx + zone.r * 0.45),
      y: Math.round(zone.cy - zone.r * 0.45),
      w: seed.w,
      h: seed.h,
    });
  }
  if (seed.pin === "island") {
    return pullInside(zone, {
      x: Math.round(zone.cx + zone.r * 0.35),
      y: Math.round(zone.cy - seed.h / 2),
      w: seed.w,
      h: seed.h,
    });
  }
  const host = placed.get(seed.nestedIn ?? "");
  if (!host) throw new Error(`missing host ${seed.nestedIn} for ${seed.id}`);
  return {
    x: host.x + Math.floor((host.w - seed.w) / 2),
    y: host.y + Math.floor((host.h - seed.h) / 2),
    w: seed.w,
    h: seed.h,
  };
}

function buildFootprints(): Footprint[] {
  const byZone = new Map<ZoneId, FootSeed[]>();
  for (const seed of FOOT_SEEDS) {
    const list = byZone.get(seed.zone) ?? [];
    list.push(seed);
    byZone.set(seed.zone, list);
  }
  const out: Footprint[] = [];
  for (const zone of ZONE_LIST) {
    const seeds = byZone.get(zone.id) ?? [];
    const placed = new Map<string, TileRect>();
    const pinned = seeds.filter((s) => s.pin || s.nestedIn);
    const nested = pinned.filter((s) => s.nestedIn);
    const roots = pinned.filter((s) => !s.nestedIn);
    for (const seed of roots) {
      let r = pinRect(seed, zone, placed);
      const takenPins = [...placed.values()];
      if (overlapsAny(r, takenPins)) {
        const packed = packIn(zone, seed, takenPins);
        if (!packed) throw new Error(`pin ${seed.id} overlaps ${zone.id}`);
        r = packed;
      }
      if (!insideCircle(zone, r)) throw new Error(`pin ${seed.id} escapes ${zone.id}`);
      placed.set(seed.id, r);
    }
    for (const seed of nested) {
      placed.set(seed.id, pinRect(seed, zone, placed));
    }
    const rest = seeds
      .filter((s) => !s.pin && !s.nestedIn)
      .sort((a, b) => b.w * b.h - a.w * a.h);
    const taken = [...placed.values()].filter((_, i) => {
      const id = [...placed.keys()][i]!;
      return !seeds.find((s) => s.id === id)?.nestedIn;
    });
    for (const seed of rest) {
      const r = packIn(zone, seed, taken);
      if (!r) throw new Error(`no room for ${seed.id} in ${zone.id}`);
      placed.set(seed.id, r);
      taken.push(r);
    }
    for (const seed of seeds) {
      const r = placed.get(seed.id)!;
      const placementProvisional = Boolean(seed.placementProvisional);
      const sizeProvisional = !RULED_SIZES.has(seed.id);
      out.push({
        id: seed.id,
        name: seed.name,
        zone: seed.zone,
        x: r.x,
        y: r.y,
        w: r.w,
        h: r.h,
        kind: seed.kind,
        place: seed.place,
        sizeProvisional,
        placementProvisional,
        nestedIn: seed.nestedIn,
        provisional: seed.place === "proposal" || placementProvisional,
      });
    }
  }
  return out;
}

export const FOOTPRINTS: Footprint[] = buildFootprints();

export const PORTAL_TILE = { x: ZONES.P.cx, y: ZONES.P.cy };

export const SPAWN_TILE = { x: PORTAL_TILE.x, y: PORTAL_TILE.y + 1 };

export function footprintAt(x: number, y: number): Footprint | null {
  let best: Footprint | null = null;
  let bestArea = Infinity;
  for (const f of FOOTPRINTS) {
    if (!rectContains(f, x, y)) continue;
    const area = f.w * f.h;
    if (area < bestArea) {
      best = f;
      bestArea = area;
    }
  }
  return best;
}

export function surfaceTiles(): number {
  return ZONE_LIST.reduce((s, z) => s + z.w * z.h, 0);
}

/** Gate when stepping from `from` into `to`. Backtracking a link is open. */
export function crossingGate(
  from: ZoneId,
  to: ZoneId,
  level: number,
  flags: Record<string, unknown>,
): { ok: true } | { ok: false; message: string } | { ok: false; wall: true } {
  const fwd = forwardLink(from, to);
  if (fwd) {
    if (level < fwd.minLevel) {
      const inferred = fwd.levelInferred ? " (inferred)" : "";
      return { ok: false, message: `The way into ${ZONES[to].name} is beyond you. You need to be level ${fwd.minLevel}${inferred}.` };
    }
    if (fwd.boatFlag && !flags[fwd.boatFlag]) {
      const what = fwd.boatFlag === "ship" ? "a seaworthy ship" : "a boat";
      return { ok: false, message: `You need ${what} to enter ${ZONES[to].name}.` };
    }
    if ((fwd.kind === "long" || fwd.kind === "boat") && fwd.gearFlag && !flags[fwd.gearFlag]) {
      if (fwd.gear) return { ok: false, message: `You need ${fwd.gear} to take this pass.` };
      return { ok: false, message: "This pass is gated." };
    }
    return { ok: true };
  }
  if (forwardLink(to, from)) return { ok: true };
  return { ok: false, wall: true };
}
