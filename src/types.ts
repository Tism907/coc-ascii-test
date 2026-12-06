import type { TileId } from "./palette";
import type { VariantId } from "./log-lines";
import type { PlayerBody } from "./scenes/body";
import type { SceneView } from "./scenes/runner";
import type { LossSimState } from "./loss-sim";
import type { CampSite } from "./camp-site";

export type Vec = { x: number; y: number };

export type Dir = "N" | "S" | "W" | "E";

export const DIR_DELTA: Record<Dir, Vec> = {
  N: { x: 0, y: -1 },
  S: { x: 0, y: 1 },
  W: { x: -1, y: 0 },
  E: { x: 1, y: 0 },
};

export const CARDINALS: readonly Dir[] = ["N", "S", "W", "E"];

export type LogKind = "default" | "system" | "lust" | "combat" | "talk" | "loot";

export interface LogLine {
  text: string;
  kind: LogKind;
}

export interface Stats {
  str: number;
  tou: number;
  spe: number;
  inte: number;
  lib: number;
  sens: number;
  cor: number;
  hp: number;
  hpMax: number;
  lust: number;
  lustMax: number;
  fatigue: number;
  fatigueMax: number;
  gems: number;
  level: number;
  xp: number;
}

/** Monster kind id: "imp" | "feral" | monsters.json class name (Goblin, …). */
export type ImpKind = string;

export type StrafeKey = "A" | "D";

/** Lust bands used for feral-grapple band lines and the below-25 break-free line. */
export type LustBand = 0 | 25 | 50 | 75;

export type FeralVoice = "third" | "pov";

export interface ImpActor {
  id: string;
  kind: ImpKind;
  pos: Vec;
  /** Feral #1 is third-person; feral #2 is POV. Unset on the regular imp. */
  voice?: FeralVoice;
  /** Turns left stunned or sated. 0 = active. */
  stunBeatsLeft: number;
  /** Telemetry: times this feral won a grapple. */
  timesWon: number;
  /** Strip / test actors that do not wander. */
  stationary?: boolean;
  /** Walk-in encounter spawn; removed when the fight ends. */
  ephemeral?: boolean;
}

export interface GrappleState {
  impId: string;
  /** Rolled in PH_FERAL_STRAFE_MIN..MAX at start. */
  targetStrafes: number;
  /** Rolled in PH_FERAL_TIME_MIN_S..MAX_S at start, stored as ms. */
  timeLimitMs: number;
  startedAtMs: number;
  completedStrafes: number;
  /**
   * First half of the current A/D pair, or null if a new pair can start
   * on either key.
   */
  pendingKey: StrafeKey | null;
  lastBandLineAtMs: number;
  strafesAtLastBand: number;
  lastLustTickAtMs: number;
  lastWanderAtMs: number;
  lastBand: LustBand;
}

/** Turn-based fight state. Null on the overworld. Numbers are PLACEHOLDERS (see placeholders.ts). */
export interface BattleState {
  enemyId: string;
  /** Kind passed to monsterRuntime / scene resolve (imp, feral, or class name). */
  enemyKind: ImpKind;
  enemyName: string;
  /** 1-indexed turn number shown in the log. */
  turn: number;
  enemyHp: number;
  enemyHpMax: number;
  enemyLust: number;
  enemyLustMax: number;
  enemyFatigue: number;
  enemyFatigueMax: number;
}

export interface GameState {
  tiles: TileId[][];
  width: number;
  height: number;
  player: Vec;
  /**
   * Position of the original (kind: 'imp') wanderer. Alias of that actor's
   * pos: assigning a new Vec copies x/y into the actor.
   */
  imp: Vec;
  imps: ImpActor[];
  /** Active feral strafe contest, or null. */
  grapple: GrappleState | null;
  /** Active battle subscene, or null on the overworld. */
  battle: BattleState | null;
  /** Telemetry: total feral grapple wins. */
  feralPenetrations: number;
  day: number;
  /** Minutes since midnight (0..1439). */
  minuteOfDay: number;
  stats: Stats;
  /** Simple on/off. Turns on at beat 3 and never clears in this test. */
  cumCoveredThighs: boolean;
  /** Remaining player-steps after beat 4 before the imp can bump again. */
  bumpCooldown: number;
  log: LogLine[];
  /** Renderer flashes the imp during / just after a bump event. */
  impFlashBeatsLeft: number;
  lastVariant: VariantId | null;
  /** Lust gained on the most recent beat 3; 0 if none yet. */
  lastLustGain: number;
  /**
   * 1-indexed next beat to fire (2, 3, or 4) while an event is in progress.
   * Null when no event is pending.
   */
  pendingBeat: 2 | 3 | 4 | null;
  /** Variant locked when beat 1 fired, until the event ends. */
  eventVariant: VariantId | null;
  /** CoC-style flags written by ripped scenes (`flag.coc_x`). Unset reads as 0. */
  flags: Record<string, number | string | boolean>;
  /** Minimal player body the ripped scenes read and write. */
  body: PlayerBody;
  /** Open ripped scene, or null. Blocks map and battle input while open. */
  scene: SceneView | null;
  /** Imp-loss position sim, or null. Blocks the map the same way a scene does. */
  lossSim: LossSimState | null;
  /** Deposited tent and fire, or null until you make camp. The portal is not this. */
  camp: CampSite | null;
  /** Yes/no before stepping off the overworld into forest, desert, or lake. */
  edgeAsk: EdgeAsk | null;
  /** What changed since the last sleep. Kept on the save. */
  sinceSleep: SinceSleep;
}

export type EdgeArea = "forest_outer" | "lake" | "desert_outer";

export interface EdgeAsk {
  area: EdgeArea;
}

/** Snapshot taken at the last sleep. The next sleep prints the difference. */
export interface SinceSleep {
  fights: number;
  wins: number;
  losses: number;
  cor: number;
  items: Record<string, number>;
  cuntVirgin: boolean;
  analVirgin: boolean;
}

export type TurnResult = {
  ok: true;
  bumped: boolean;
  /** The regular imp walked into the player and a battle started. */
  engaged?: boolean;
  variant: VariantId | null;
  lustGain: number;
  /** 1-indexed beat that fired this press, or null. */
  beat: number | null;
  grappled?: boolean;
  freed?: boolean;
  feralWon?: boolean;
  strafes?: number;
};

export type MoveResult = { ok: false; reason: "blocked" | "imp" } | TurnResult;

/** Injectable clock so tests can fake real-time grapple timers. */
export interface Clock {
  now(): number;
}

export const realClock: Clock = {
  now: () => Date.now(),
};

export class FakeClock implements Clock {
  constructor(public ms = 0) {}
  now(): number {
    return this.ms;
  }
  advance(ms: number): void {
    this.ms += ms;
  }
  set(ms: number): void {
    this.ms = ms;
  }
}
