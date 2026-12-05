import { TILE_SOLID, type TileId } from "./palette";
import type { Vec } from "./types";

export const CAMP_WIDTH = 32;
export const CAMP_HEIGHT = 16;

/**
 * Camp layout. Legend (Art Dev glyphs):
 *   . floor   , grass   # rock   T tree   ~ water
 *   A tent    * fire    = chest  O portal
 *   @ player spawn (stands on floor)   i imp spawn (stands on floor)
 *   f feral imp spawn (stands on floor)
 *
 * Trees / tent use letter stamps here; render swaps in ♣ / ▲ unless fallbacks
 * are on. Water and the portal-in-rocks nod at the Fenoxo first-camp text
 * (doEvent.as 2002: portal nestled between rocks).
 */
const CAMP_ROWS: readonly string[] = [
  "################################",
  "#TTTT,,....................,TTT#",
  "#TT,,........................,T#",
  "#T,.........A................,~#",
  "#,..........*=..............,~~#",
  "#,....f.....................,~~#",
  "#,............................,#",
  "#,.............@..............,#",
  "#,......................f.....,#",
  "#,............................,#",
  "#,....................i......,T#",
  "#T,........................,,TT#",
  "#TT,..........###........,,,TTT#",
  "#TTT,........#O.#......,,,TTTTT#",
  "#TTTT,,......###......,,TTTTTTT#",
  "################################",
];

const STAMP: Record<string, TileId> = {
  ".": "floor",
  ",": "grass",
  "#": "rock",
  T: "tree",
  "~": "water",
  A: "tent",
  "*": "fire",
  "=": "chest",
  O: "portal",
};

export function parseCamp(rows: readonly string[] = CAMP_ROWS): {
  tiles: TileId[][];
  width: number;
  height: number;
  player: Vec;
  imp: Vec;
  ferals: Vec[];
} {
  if (rows.length === 0) throw new Error("empty map");
  const height = rows.length;
  const width = rows[0]!.length;
  if (rows.some((r) => r.length !== width)) throw new Error("ragged map");

  const tiles: TileId[][] = [];
  let player: Vec | undefined;
  let imp: Vec | undefined;
  const ferals: Vec[] = [];

  for (let y = 0; y < height; y++) {
    const row: TileId[] = [];
    const line = rows[y]!;
    for (let x = 0; x < width; x++) {
      const ch = line[x]!;
      if (ch === "@") {
        player = { x, y };
        row.push("floor");
      } else if (ch === "i") {
        imp = { x, y };
        row.push("floor");
      } else if (ch === "f") {
        ferals.push({ x, y });
        row.push("floor");
      } else {
        const tile = STAMP[ch];
        if (!tile) throw new Error(`unknown map stamp '${ch}' at ${x},${y}`);
        row.push(tile);
      }
    }
    tiles.push(row);
  }

  if (!player) throw new Error("map missing @ spawn");
  if (!imp) throw new Error("map missing i spawn");
  return { tiles, width, height, player, imp, ferals };
}

export function inBounds(
  width: number,
  height: number,
  x: number,
  y: number,
): boolean {
  return x >= 0 && y >= 0 && x < width && y < height;
}

export function isSolidTile(tile: TileId): boolean {
  return TILE_SOLID[tile];
}

export const CAMP = parseCamp();
