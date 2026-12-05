/**
 * Shared ASCII map stamp parser (camp + content/maps/*.json rows).
 * Extra stamps: X = exit marker (floor), used as a visual cue near border exits.
 */
import { TILE_SOLID, type TileId } from "./palette";
import type { Vec } from "./types";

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
  X: "floor",
};

export interface ParsedMap {
  tiles: TileId[][];
  width: number;
  height: number;
  player?: Vec;
  imp?: Vec;
  ferals: Vec[];
}

export function parseMapRows(rows: readonly string[]): ParsedMap {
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

  return { tiles, width, height, player, imp, ferals };
}

export function inBounds(width: number, height: number, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < width && y < height;
}

export function isSolidTile(tile: TileId): boolean {
  return TILE_SOLID[tile];
}
