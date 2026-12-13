/**
 * The portal is where you arrive. A camp is a deposit: tent, fire, and the
 * only place rest and sleep work. Depositing again picks the camp up and
 * puts it down where you stand.
 */
import { LOOK_CAMP } from "./log-lines";
import { isSolidTile } from "./map-parse";
import type { TileId } from "./palette";
import type { GameState, Vec } from "./types";
import { WORLD_H, WORLD_W } from "./world-data";
import { worldTile } from "./world-tiles";

export interface CampSite {
  /** Tile you stood on when the camp was put down. Recall returns here. */
  stand: Vec;
  tent: Vec;
  fire: Vec;
  underTent: TileId;
  underFire: TileId;
}

const NEIGHBORS: readonly Vec[] = [
  { x: 0, y: -1 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: -1, y: 1 },
  { x: 1, y: 1 },
];

function near(a: Vec, b: Vec): boolean {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) <= 1;
}

/** Pocket camp maps count. On the overworld, only the deposited tent and fire. */
export function atCampSite(state: GameState): boolean {
  if (state.flags["world.map"] === "camp") return true;
  const c = state.camp;
  if (!c) return false;
  return near(state.player, c.stand) || near(state.player, c.tent) || near(state.player, c.fire);
}

function onOverworld(state: GameState): boolean {
  return state.flags["world.map"] === "overworld";
}

function groundAt(state: GameState, x: number, y: number): TileId | undefined {
  if (onOverworld(state)) {
    if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) return undefined;
    return worldTile(x, y);
  }
  if (y < 0 || x < 0 || y >= state.height || x >= state.width) return undefined;
  return state.tiles[y]?.[x];
}

function openGround(state: GameState, x: number, y: number): boolean {
  const tile = groundAt(state, x, y);
  if (tile == null || isSolidTile(tile)) return false;
  if (state.player.x === x && state.player.y === y) return false;
  return !state.imps.some((i) => i.pos.x === x && i.pos.y === y);
}

function stamp(state: GameState, site: CampSite): void {
  if (!onOverworld(state)) {
    state.tiles[site.tent.y]![site.tent.x] = "tent";
    state.tiles[site.fire.y]![site.fire.x] = "fire";
  }
  state.camp = site;
}

function lift(state: GameState): CampSite | null {
  const site = state.camp;
  if (!site) return null;
  if (!onOverworld(state)) {
    state.tiles[site.tent.y]![site.tent.x] = site.underTent;
    state.tiles[site.fire.y]![site.fire.x] = site.underFire;
  }
  state.camp = null;
  return site;
}

/** Put the tent and the fire on open ground beside the player. Overworld only. */
export function depositCamp(state: GameState): boolean {
  if (state.flags["world.map"] !== "overworld") {
    state.log.push({ text: "You can only make camp on the overworld.", kind: "system" });
    return false;
  }
  const previous = lift(state);
  const spots = NEIGHBORS.map((d) => ({ x: state.player.x + d.x, y: state.player.y + d.y })).filter((p) =>
    openGround(state, p.x, p.y),
  );
  if (spots.length < 2) {
    if (previous) stamp(state, previous);
    state.log.push({ text: "No room here for a tent and a fire.", kind: "system" });
    return false;
  }
  const fire = spots[0]!;
  const tent = spots[1]!;
  stamp(state, {
    stand: { x: state.player.x, y: state.player.y },
    fire,
    tent,
    underFire: groundAt(state, fire.x, fire.y)!,
    underTent: groundAt(state, tent.x, tent.y)!,
  });
  state.log.push({
    text: previous ? "You move camp. The tent and the fire come with you." : LOOK_CAMP,
    kind: "system",
  });
  return true;
}

/** After the overworld tiles are rebuilt, put the deposited camp back on them. */
export function restampCamp(state: GameState): void {
  const site = state.camp;
  if (!site || onOverworld(state)) return;
  const underTent = state.tiles[site.tent.y]?.[site.tent.x];
  const underFire = state.tiles[site.fire.y]?.[site.fire.x];
  if (!underTent || !underFire) {
    state.camp = null;
    return;
  }
  if (underTent !== "tent") site.underTent = underTent;
  if (underFire !== "fire") site.underFire = underFire;
  stamp(state, site);
}
