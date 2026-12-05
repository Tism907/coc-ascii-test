/**
 * Enemy pace strip — one of every monsters.json kind in a row, with walk lanes
 * north and south so the PC can pace between fights (scene test ground).
 */
import { MONSTERS } from "./scenes/cocx_data";
import type { TileId } from "./palette";
import type { ImpActor, Vec } from "./types";

/** Floor tiles between enemies (pace room). */
const GAP = 2;
/** Enemy row y (0-based). */
export const STRIP_ENEMY_Y = 4;
export const STRIP_HEIGHT = 9;

export interface StripBuild {
  id: string;
  name: string;
  level: number;
  width: number;
  height: number;
  spawn: Vec;
  tiles: TileId[][];
  actors: ImpActor[];
  exits: { dir: string; to: string; x: number; y: number; requires: string[] }[];
  discoveredFlag: string;
  locationTags: string;
  encounters: { id: string; weight: number; monster: string; minLevel: number }[];
}

/** Sorted class names from the rip (stable strip order). */
export function stripMonsterClasses(): string[] {
  return Object.keys(MONSTERS).sort((a, b) => a.localeCompare(b));
}

/**
 * Build tiles + stationary actors. Layout (height 9):
 *   y0 rock, y1-2 north lane, y3 buffer, y4 enemies, y5 buffer, y6-7 south lane, y8 rock
 * West: camp exit + player spawn. Enemies sit every (1+GAP) columns starting at x=3.
 */
export function buildStripMap(): StripBuild {
  const classes = stripMonsterClasses();
  const n = classes.length;
  const width = Math.max(32, 4 + n * (1 + GAP) + 2);
  const height = STRIP_HEIGHT;
  const tiles: TileId[][] = [];
  for (let y = 0; y < height; y++) {
    const row: TileId[] = [];
    for (let x = 0; x < width; x++) {
      if (y === 0 || y === height - 1 || x === 0 || x === width - 1) row.push("rock");
      else if (y === STRIP_ENEMY_Y) row.push("grass");
      else row.push("floor");
    }
    tiles.push(row);
  }

  const actors: ImpActor[] = [];
  for (let i = 0; i < n; i++) {
    const cls = classes[i]!;
    const x = 3 + i * (1 + GAP);
    if (x >= width - 1) break;
    const kind = cls === "Imp" ? "imp" : cls === "FeralImps" ? "feral" : cls;
    actors.push({
      id: `strip-${cls}`,
      kind,
      pos: { x, y: STRIP_ENEMY_Y },
      stunBeatsLeft: 0,
      timesWon: 0,
      stationary: true,
    });
  }

  return {
    id: "strip",
    name: "Enemy strip (test)",
    level: 0,
    width,
    height,
    spawn: { x: 2, y: 6 },
    tiles,
    actors,
    exits: [{ dir: "west", to: "overworld", x: 0, y: 6, requires: [] }],
    discoveredFlag: "discovered.strip",
    locationTags: "camp",
    encounters: [],
  };
}
