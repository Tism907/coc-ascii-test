import { inBounds, isSolidTile, parseCamp } from "./camp-map";
import { atCampSite } from "./camp-site";
import { grantItem, rollFind } from "./finds";
import { captureSinceSleep } from "./journal";
import { defaultBody } from "./scenes/body";
import { DISTRICTS, districtAt, getOverworld } from "./overworld-gen";
import {
  availableExits,
  currentMapId,
  encounterChanceAt,
  exitAt,
  pickEncounter,
  recallToCamp,
  seedWorldFlags,
  syncDistrict,
  travelTo,
  type MapEncounter,
  type MapExit,
} from "./world";
import { tickPregnancy } from "./pregnancy";
import { COC_FATIGUE_MAX, COC_LUST_MAX, COC_START, impBumpLust, maxHp } from "./defaults";
import {
  BEAT_COUNT,
  BEAT_LUST_AND_FLAG,
  FERAL_GRAPPLE_START,
  IMP_BUMP_BEATS,
  VARIANT_IDS,
  feralWinLine,
  pickFeralGrappleLine,
  type VariantId,
} from "./log-lines";
import {
  PH_FERAL_BAND_EVERY_MS,
  PH_FERAL_BAND_EVERY_STRAFES,
  PH_FERAL_GRAPPLE_FATIGUE,
  PH_FERAL_GRAPPLE_LUST,
  PH_FERAL_LUST_TICK_MS,
  PH_FERAL_SATED_TURNS,
  PH_FERAL_STRAFE_MAX,
  PH_FERAL_STRAFE_MIN,
  PH_FERAL_STUN_TURNS,
  PH_FERAL_TIME_MAX_S,
  PH_FERAL_TIME_MIN_S,
  PH_FERAL_WANDER_MS,
  PH_FERAL_WIN_COR,
  PH_FERAL_WIN_LUST_RESET,
  PH_CAMP_IMP_GANG_SLEEP_PCT,
  PH_EXIT_TRAVEL_MINUTES,
  PH_IMP_BUMP_COOLDOWN_STEPS,
  PH_START_DAY,
  PH_START_HOUR,
  PH_START_MINUTE,
} from "./placeholders";
import type { Rng } from "./rng";
import { play as playSound } from "./sounds";
import { SeededRng } from "./rng";
import type {
  Clock,
  Dir,
  FeralVoice,
  GameState,
  GrappleState,
  ImpActor,
  LogLine,
  LustBand,
  MoveResult,
  Stats,
  StrafeKey,
  TurnResult,
  Vec,
} from "./types";
import { CARDINALS, DIR_DELTA, realClock } from "./types";

export interface CreateGameOptions {
  rng?: Rng;
  seed?: number;
  tiles?: GameState["tiles"];
  player?: Vec;
  imp?: Vec;
  ferals?: Vec[];
  imps?: ImpActor[];
  stats?: Partial<Stats>;
  day?: number;
  minuteOfDay?: number;
  openingLog?: boolean;
  clock?: Clock;
}


export function pushLog(state: GameState, line: LogLine): void {
  state.log.push(line);
  playSound(`log_${line.kind}`);
}

const idleTurn = (): TurnResult => ({
  ok: true,
  bumped: false,
  variant: null,
  lustGain: 0,
  beat: null,
});

export function createGame(opts: CreateGameOptions = {}): {
  state: GameState;
  rng: Rng;
  clock: Clock;
} {
  const overworld = getOverworld();
  const parsed = opts.tiles
    ? {
        tiles: opts.tiles,
        width: opts.tiles[0]!.length,
        height: opts.tiles.length,
        player: opts.player ?? { x: 1, y: 1 },
        imp: opts.imp ?? { x: 2, y: 1 },
        ferals: opts.ferals ?? [],
        actors: undefined as ImpActor[] | undefined,
      }
    : {
        tiles: overworld.tiles.map((r) => r.slice()),
        width: overworld.width,
        height: overworld.height,
        player: { ...overworld.spawn },
        imp: undefined as Vec | undefined,
        ferals: [] as Vec[],
        actors: overworld.actors.map((a) => ({ ...a, pos: { ...a.pos } })),
      };

  const hpMax = maxHp(opts.stats?.tou ?? COC_START.tou);
  const stats: Stats = {
    str: COC_START.str,
    tou: COC_START.tou,
    spe: COC_START.spe,
    inte: COC_START.inte,
    lib: COC_START.lib,
    sens: COC_START.sens,
    cor: COC_START.cor,
    hp: hpMax,
    hpMax,
    lust: COC_START.lust,
    lustMax: COC_LUST_MAX,
    fatigue: COC_START.fatigue,
    fatigueMax: COC_FATIGUE_MAX,
    gems: COC_START.gems,
    level: COC_START.level,
    xp: COC_START.xp,
    ...opts.stats,
  };
  if (opts.stats?.hpMax == null && opts.stats?.tou != null) {
    stats.hpMax = maxHp(stats.tou);
    if (opts.stats?.hp == null) stats.hp = stats.hpMax;
  }

  let imps: ImpActor[];
  if (opts.imps) {
    imps = opts.imps.map((a) => ({
      ...a,
      pos: { ...a.pos },
    }));
  } else if (parsed.actors) {
    imps = parsed.actors;
  } else {
    const regular: ImpActor = {
      id: "imp-0",
      kind: "imp",
      pos: { ...(opts.imp ?? parsed.imp ?? { x: 2, y: 1 }) },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    const feralPositions = opts.ferals ?? parsed.ferals;
    const ferals = feralPositions.map((pos, i) => ({
      id: `feral-${i + 1}`,
      kind: "feral" as const,
      voice: (i === 0 ? "third" : "pov") as FeralVoice,
      pos: { ...pos },
      stunBeatsLeft: 0,
      timesWon: 0,
    }));
    imps = [regular, ...ferals];
  }

  const state = {
    tiles: parsed.tiles.map((row) => row.slice()),
    width: parsed.width,
    height: parsed.height,
    player: { ...(opts.player ?? parsed.player) },
    imps,
    grapple: null,
    battle: null,
    feralPenetrations: 0,
    day: opts.day ?? PH_START_DAY,
    minuteOfDay: opts.minuteOfDay ?? PH_START_HOUR * 60 + PH_START_MINUTE,
    stats,
    cumCoveredThighs: false,
    bumpCooldown: 0,
    log:
      opts.openingLog === false
        ? []
        : [
            {
              text: "The portal is where you arrived. Make camp when you want a tent, a fire, and a place to sleep.",
              kind: "system" as const,
            },
          ],
    impFlashBeatsLeft: 0,
    lastVariant: null,
    lastLustGain: 0,
    pendingBeat: null,
    eventVariant: null,
    flags: {},
    body: defaultBody(),
    scene: null,
    lossSim: null,
    camp: null,
    edgeAsk: null,
    sinceSleep: {
      fights: 0,
      wins: 0,
      losses: 0,
      cor: stats.cor,
      items: {},
      cuntVirgin: true,
      analVirgin: true,
    },
  } as GameState;

  wireImpAlias(state);
  if (!opts.tiles) {
    // Full overworld play: discovery flags + contiguous near-camp map.
    seedWorldFlags(state);
    state.flags["world.map"] = "overworld";
    syncDistrict(state);
  } else {
    // Isolated / unit-test maps: treat as camp so walk encounters don't fire
    // (legacy "overworld" default made boxedFloor cooldown loops hang forever).
    state.flags["world.map"] = "camp";
    state.flags["discovered.camp"] = true;
  }
  // Demo starter consumable so Inventory / battle Item have something to use.
  if (state.flags["item.INCUBID"] == null) state.flags["item.INCUBID"] = 1;
  state.sinceSleep = captureSinceSleep(state);

  const rng = opts.rng ?? new SeededRng(opts.seed ?? 907);
  const clock = opts.clock ?? realClock;
  return { state, rng, clock };
}

export function wireImpAlias(state: GameState): void {
  Object.defineProperty(state, "imp", {
    configurable: true,
    enumerable: true,
    get(): Vec {
      const a = findRegularImp(state);
      return a ? a.pos : { x: -1, y: -1 };
    },
    set(v: Vec) {
      const actor = findRegularImp(state);
      if (!actor) return;
      actor.pos.x = v.x;
      actor.pos.y = v.y;
    },
  });
}

export function regularImp(state: GameState): ImpActor {
  const actor = state.imps.find((i) => i.kind === "imp");
  if (!actor) throw new Error("missing regular imp");
  return actor;
}

export function findRegularImp(state: GameState): ImpActor | undefined {
  return state.imps.find((i) => i.kind === "imp");
}

export function feralImps(state: GameState): ImpActor[] {
  return state.imps.filter((i) => i.kind === "feral");
}

export function voiceOf(actor: ImpActor): FeralVoice {
  if (actor.voice) return actor.voice;
  return actor.id === "feral-2" ? "pov" : "third";
}


export function impAt(
  state: GameState,
  x: number,
  y: number,
  exceptId?: string,
): ImpActor | undefined {
  return state.imps.find((i) => i.id !== exceptId && i.pos.x === x && i.pos.y === y);
}

export function isGrappled(state: GameState): boolean {
  return state.grapple != null;
}

export function formatClock(day: number, minuteOfDay: number): string {
  const h = Math.floor(minuteOfDay / 60);
  const m = minuteOfDay % 60;
  return `Day ${day} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function samePos(a: Vec, b: Vec): boolean {
  return a.x === b.x && a.y === b.y;
}

export function tileAt(state: GameState, x: number, y: number) {
  if (!inBounds(state.width, state.height, x, y)) return undefined;
  return state.tiles[y]![x];
}

/** Solid tiles, water, camp objects, and the map edge all block movement. */
export function isBlocked(state: GameState, x: number, y: number): boolean {
  const tile = tileAt(state, x, y);
  if (tile == null) return true;
  return isSolidTile(tile);
}

export function isEventPending(state: GameState): boolean {
  return state.pendingBeat != null;
}

export function lustBand(lust: number): LustBand {
  if (lust >= 75) return 75;
  if (lust >= 50) return 50;
  if (lust >= 25) return 25;
  return 0;
}

export function secondsLeft(grapple: GrappleState, nowMs: number): number {
  const remain = grapple.startedAtMs + grapple.timeLimitMs - nowMs;
  return Math.max(0, Math.ceil(remain / 1000));
}

export function formatStruggleHud(state: GameState, nowMs: number): string | null {
  const g = state.grapple;
  if (!g) return null;
  return `STRUGGLE: A D A D  ${g.completedStrafes}/${g.targetStrafes}  ${secondsLeft(g, nowMs)}s`;
}

/**
 * Imp wander candidates: walkable cardinal neighbors, plus the player's tile
 * if the player is adjacent and the bump/grapple rules allow contact. No
 * preference toward the player — the caller picks uniformly.
 */
export function impWanderCandidates(state: GameState, actor?: ImpActor): Vec[] {
  const imp = actor ?? regularImp(state);
  const out: Vec[] = [];
  for (const dir of CARDINALS) {
    const d = DIR_DELTA[dir];
    const x = imp.pos.x + d.x;
    const y = imp.pos.y + d.y;
    if (samePos({ x, y }, state.player)) {
      if (canContactPlayer(state, imp)) out.push({ x, y });
      continue;
    }
    if (!isBlocked(state, x, y) && !impAt(state, x, y, imp.id)) out.push({ x, y });
  }
  return out;
}

function canContactPlayer(state: GameState, imp: ImpActor): boolean {
  if (isEventPending(state) || isGrappled(state)) return false;
  if (imp.stunBeatsLeft > 0) return false;
  if (imp.kind === "imp") return state.bumpCooldown <= 0;
  return true;
}

export function tryMove(
  state: GameState,
  rng: Rng,
  dir: Dir,
  nowMs: number = Date.now(),
): MoveResult {
  if (isEventPending(state)) {
    return advanceEventBeat(state, rng);
  }
  if (isGrappled(state)) {
    if (dir === "W" || dir === "E") {
      return tryStrafe(state, rng, dir === "W" ? "A" : "D", nowMs);
    }
    return { ...idleTurn(), grappled: true };
  }
  // Battle subscene: WASD does not move you. Use the battle actions (1-4).
  if (state.battle || state.lossSim || state.scene) return idleTurn();
  if (state.edgeAsk) return idleTurn();

  const d = DIR_DELTA[dir];
  const nx = state.player.x + d.x;
  const ny = state.player.y + d.y;

  const occupant = impAt(state, nx, ny);
  if (occupant) {
    // Any foe (regular imp, feral / FeralImps, strip monsters) enters normal battle.
    if (occupant.stunBeatsLeft <= 0 && impContactHandler?.(state, occupant)) {
      advanceClock(state, 1);
      if (state.bumpCooldown > 0) state.bumpCooldown -= 1;
      if (state.impFlashBeatsLeft > 0) state.impFlashBeatsLeft -= 1;
      return { ...idleTurn(), engaged: true };
    }
    return { ok: false, reason: "imp" };
  }

  if (currentMapId(state) === "overworld") {
    const from = districtAt(state.player.x, state.player.y);
    const into = districtAt(nx, ny);
    if (into !== from && (into === "forest_outer" || into === "lake" || into === "desert_outer")) {
      state.edgeAsk = { area: into };
      const place = into === "forest_outer" ? "the forest" : into === "lake" ? "the lake" : "the desert";
      pushLog(state, { text: `You are at the edge of ${place}. Enter it?`, kind: "system" });
      return idleTurn();
    }
  }

  // Border exits: walking into the exit cell (even if solid rock) travels.
  const exit = exitAt(state, nx, ny);
  if (exit) {
    if (takeMapExit(state, exit)) return idleTurn();
    return { ok: false, reason: "blocked" };
  }

  if (isBlocked(state, nx, ny)) {
    return { ok: false, reason: "blocked" };
  }

  state.player = { x: nx, y: ny };
  playSound("step");
  advanceClock(state, 1);
  if (state.bumpCooldown > 0) state.bumpCooldown -= 1;
  if (state.impFlashBeatsLeft > 0) state.impFlashBeatsLeft -= 1;
  syncDistrict(state);

  // Walk-triggered encounter → combat (not a log-only slot machine).
  if (maybeExploreEncounter(state, rng)) {
    return { ...idleTurn(), engaged: true };
  }

  return wanderAllImps(state, rng);
}

function advanceClock(state: GameState, minutes: number): void {
  state.minuteOfDay += minutes;
  while (state.minuteOfDay >= 24 * 60) {
    state.minuteOfDay -= 24 * 60;
    state.day += 1;
  }
  tickPregnancy(state, minutes);
}

/**
 * Take a map exit the same way a border walk does: +PH_EXIT_TRAVEL_MINUTES,
 * travelTo destination, step sound. Used by WASD into an exit cell and Actions → Leave.
 */
export function takeMapExit(state: GameState, exit: MapExit): boolean {
  if (state.battle || isEventPending(state) || isGrappled(state) || state.scene || state.lossSim) return false;
  advanceClock(state, PH_EXIT_TRAVEL_MINUTES);
  if (state.bumpCooldown > 0) state.bumpCooldown -= 1;
  if (!travelTo(state, exit.to)) return false;
  playSound("step");
  return true;
}

/** Convenience: take the first available exit matching dir (north/east/south/west). */
export function takeMapExitByDir(state: GameState, dir: string): boolean {
  const want = dir.toLowerCase();
  const hit = availableExits(state).find((e) => e.dir.toLowerCase() === want);
  return hit ? takeMapExit(state, hit) : false;
}

/** Opens ripped encounter scenes from explore/Search (registered from battle.ts). */
let encounterSceneHandler: ((state: GameState, rng: Rng, sceneId: string) => boolean) | null = null;
export function setEncounterSceneHandler(
  fn: ((state: GameState, rng: Rng, sceneId: string) => boolean) | null,
): void {
  encounterSceneHandler = fn;
}

function campSearchPool(): MapEncounter[] {
  return DISTRICTS.camp.encounters;
}

/** Start a map encounter: scene narration when present, else raw combat. */
export function beginMapEncounter(state: GameState, rng: Rng, enc: MapEncounter): boolean {
  if (enc.scene && encounterSceneHandler) {
    pushLog(state, { text: `An encounter! (${enc.scene})`, kind: "system" });
    return encounterSceneHandler(state, rng, enc.scene);
  }
  return startEncounterBattle(state, enc.monster);
}

/**
 * Off-camp walk encounter. Rolls district chance, then scene or combat.
 * Returns true if a fight or encounter scene began.
 */
function maybeExploreEncounter(state: GameState, rng: Rng, force = false): boolean {
  if (state.battle || isGrappled(state) || isEventPending(state) || state.scene || state.lossSim) return false;
  const chance = encounterChanceAt(state);
  if (chance <= 0) return false;
  if (!force && rng.int(100) >= chance) return false;
  const enc = pickEncounter(state, rng.int(1000) / 1000);
  if (!enc) return false;
  return beginMapEncounter(state, rng, enc);
}

/** Actions → Search: force one encounter roll (camp uses ImpGang pool; strip refuses). */
export function searchHere(state: GameState, rng: Rng): boolean {
  if (state.battle || isGrappled(state) || isEventPending(state) || state.scene || state.lossSim) return false;
  const chance = encounterChanceAt(state);
  const campOk = atCampSite(state) && campSearchPool().length > 0;
  if (chance <= 0 && !campOk) {
    pushLog(state, { text: "Nothing stalks this ground right now.", kind: "system" });
    return false;
  }
  advanceClock(state, 5);
  grantItem(state, rollFind(rng));
  const enc = pickEncounter(state, rng.int(1000) / 1000);
  if (!enc) {
    pushLog(state, { text: "You search the area, but nothing answers.", kind: "system" });
    return false;
  }
  if (!beginMapEncounter(state, rng, enc)) {
    pushLog(state, { text: "You search the area, but nothing answers.", kind: "system" });
    return false;
  }
  return true;
}

/**
 * After sleep-until-dawn at camp: chance to open ImpGang night invasion scene.
 * Call from the UI after a successful sleep.
 */
export function maybeCampSleepInvasion(state: GameState, rng: Rng): boolean {
  if (!atCampSite(state) || state.battle || isGrappled(state) || isEventPending(state) || state.scene || state.lossSim) {
    return false;
  }
  if (rng.int(100) >= PH_CAMP_IMP_GANG_SLEEP_PCT) return false;
  const enc = campSearchPool().find((e) => e.scene === "imp_gangabanga_explosions") ?? campSearchPool()[0];
  if (!enc) return false;
  return beginMapEncounter(state, rng, enc);
}

function freeAdjacentTile(state: GameState): Vec | null {
  for (const dir of CARDINALS) {
    const d = DIR_DELTA[dir];
    const x = state.player.x + d.x;
    const y = state.player.y + d.y;
    if (!isBlocked(state, x, y) && !impAt(state, x, y)) return { x, y };
  }
  return null;
}

/** Spawn an ephemeral foe and start combat (explore encounters + scene `[do combat X]`). */
export function startEncounterBattle(state: GameState, monster: string, quiet = false): boolean {
  const pos = freeAdjacentTile(state) ?? { ...state.player };
  const foe: ImpActor = {
    id: `encounter-${monster}-${state.day}-${state.minuteOfDay}-${state.imps.length}`,
    kind: monster,
    pos,
    stunBeatsLeft: 0,
    timesWon: 0,
    ephemeral: true,
    stationary: true,
  };
  state.imps.push(foe);
  if (!quiet) {
    pushLog(state, {
      text: `Something stirs nearby (${monster})!`,
      kind: "system",
    });
  }
  if (impContactHandler?.(state, foe)) return true;
  // Handler missing (tests without battle module): leave the foe on the map.
  return false;
}

/** Yes enters that area's map. No leaves her on the overworld tile she already stands on. */
export function answerEdge(state: GameState, yes: boolean): boolean {
  const ask = state.edgeAsk;
  if (!ask) return false;
  state.edgeAsk = null;
  if (!yes) {
    pushLog(state, { text: "You turn back.", kind: "system" });
    return true;
  }
  return travelTo(state, ask.area);
}

/** Recall to camp hearth on the overworld (+15 min). */
export function doRecallToCamp(state: GameState): boolean {
  if (state.battle || isGrappled(state) || isEventPending(state) || state.scene || state.lossSim) return false;
  advanceClock(state, 15);
  return recallToCamp(state, 15);
}

/** Imp takes one wander step. Never pathfinds toward the player. */
export function wanderImp(state: GameState, rng: Rng): TurnResult {
  if (isEventPending(state) || isGrappled(state)) {
    return idleTurn();
  }
  const actor = findRegularImp(state);
  if (!actor || actor.stationary) return idleTurn();
  const candidates = impWanderCandidates(state, actor);
  if (candidates.length === 0) {
    return idleTurn();
  }
  const pick = rng.pick(candidates);
  if (samePos(pick, state.player)) {
    // Contact goes straight into combat (battle.ts registers the handler). The old 4-beat bump
    // scene (startBumpEvent) is no longer triggered by contact; its code and lines are kept.
    if (impContactHandler?.(state, actor)) return { ...idleTurn(), engaged: true };
    return idleTurn();
  }
  actor.pos = { ...pick };
  return idleTurn();
}

/** Set by battle.ts: start a battle when the regular imp walks into the player. */
let impContactHandler: ((state: GameState, imp: ImpActor) => boolean) | null = null;
export function setImpContactHandler(fn: ((state: GameState, imp: ImpActor) => boolean) | null): void {
  impContactHandler = fn;
}

export function wanderFeral(
  state: GameState,
  rng: Rng,
  feral: ImpActor,
  _nowMs: number = Date.now(),
): TurnResult {
  if (feral.kind !== "feral") return idleTurn();
  if (feral.stationary) return idleTurn();
  if (isEventPending(state) || state.battle || isGrappled(state)) return idleTurn();

  if (feral.stunBeatsLeft > 0) {
    feral.stunBeatsLeft -= 1;
    return idleTurn();
  }

  const candidates = impWanderCandidates(state, feral);
  if (candidates.length === 0) return idleTurn();
  const pick = rng.pick(candidates);
  if (samePos(pick, state.player)) {
    if (impContactHandler?.(state, feral)) return { ...idleTurn(), engaged: true };
    return idleTurn();
  }
  feral.pos = { ...pick };
  return idleTurn();
}

function wanderAllImps(state: GameState, rng: Rng, nowMs: number = Date.now()): TurnResult {
  // Strip / test maps: stationary foes stay put.
  if (state.imps.every((a) => a.stationary)) return idleTurn();
  const regular = wanderImp(state, rng);
  if (regular.bumped || regular.engaged || state.battle || isEventPending(state) || isGrappled(state)) return regular;
  for (const feral of feralImps(state)) {
    const result = wanderFeral(state, rng, feral, nowMs);
    if (result.engaged || result.bumped || state.battle) return result;
  }
  return regular;
}

/**
 * Imp bump: fire beat 1 immediately at the current minute. Beats 2-4 wait
 * for later WASD presses. Lust and the flag are not applied yet.
 */
export function startBumpEvent(
  state: GameState,
  rng: Rng,
  variant?: VariantId,
): { variant: VariantId; line: LogLine } {
  const chosen = variant ?? rng.pick(VARIANT_IDS);
  state.eventVariant = chosen;
  state.lastVariant = chosen;
  state.lastLustGain = 0;
  const applied = applyBumpBeat(state, chosen, 0);
  state.pendingBeat = 2;
  state.impFlashBeatsLeft = BEAT_COUNT;
  return { variant: chosen, line: applied.line };
}

/** Advance one pending beat (2, 3, or 4). After beat 4, the imp steps away and cooldown starts. */
export function advanceEventBeat(state: GameState, rng: Rng): TurnResult {
  const beat = state.pendingBeat;
  const variant = state.eventVariant;
  if (beat == null || variant == null) {
    return idleTurn();
  }

  advanceClock(state, 1);
  const applied = applyBumpBeat(state, variant, beat - 1);
  if (applied.lustGain > 0) state.lastLustGain = applied.lustGain;

  if (beat === BEAT_COUNT) {
    state.pendingBeat = null;
    state.eventVariant = null;
    stepImpAway(state, rng);
    state.bumpCooldown = PH_IMP_BUMP_COOLDOWN_STEPS;
    state.impFlashBeatsLeft = 1;
  } else {
    state.pendingBeat = (beat + 1) as 2 | 3 | 4;
  }

  return {
    ok: true,
    bumped: true,
    variant,
    lustGain: applied.lustGain,
    beat,
  };
}

/**
 * Apply one beat. Lust and the cum-covered flag apply on 1-indexed beat 3
 * (Arash ruling). In Game Dev's Base set, beat 3 is also the ejaculate line.
 */
export function applyBumpBeat(
  state: GameState,
  variant: VariantId,
  beatIndex: number,
): { line: LogLine; lustGain: number } {
  const text = IMP_BUMP_BEATS[variant][beatIndex]!;
  const line: LogLine = { text, kind: "lust" };
  let lustGain = 0;
  if (beatIndex + 1 === BEAT_LUST_AND_FLAG) {
    lustGain = impBumpLust(state.stats.lib, state.stats.cor);
    state.stats.lust = Math.min(state.stats.lustMax, state.stats.lust + lustGain);
    state.cumCoveredThighs = true;
    // * NOT FINAL: cum on PC gives no corruption for now
  }
  pushLog(state, line);
  playSound("bump_beat");
  return { line, lustGain };
}

/** After beat 4, the imp steps onto a random open neighbor, not the player. */
export function stepImpAway(state: GameState, rng: Rng, actor?: ImpActor): void {
  const imp = actor ?? regularImp(state);
  const away: Vec[] = [];
  for (const dir of CARDINALS) {
    const d = DIR_DELTA[dir];
    const x = imp.pos.x + d.x;
    const y = imp.pos.y + d.y;
    if (samePos({ x, y }, state.player)) continue;
    if (!isBlocked(state, x, y) && !impAt(state, x, y, imp.id)) away.push({ x, y });
  }
  if (away.length > 0) imp.pos = { ...rng.pick(away) };
}

export function startGrapple(
  state: GameState,
  feral: ImpActor,
  rng: Rng,
  nowMs: number,
): TurnResult {
  const targetStrafes = rng.intInclusive(PH_FERAL_STRAFE_MIN, PH_FERAL_STRAFE_MAX);
  const timeLimitS = rng.intInclusive(PH_FERAL_TIME_MIN_S, PH_FERAL_TIME_MAX_S);
  state.grapple = {
    impId: feral.id,
    targetStrafes,
    timeLimitMs: timeLimitS * 1000,
    startedAtMs: nowMs,
    completedStrafes: 0,
    pendingKey: null,
    lastBandLineAtMs: nowMs,
    strafesAtLastBand: 0,
    lastLustTickAtMs: nowMs,
    lastWanderAtMs: nowMs,
    lastBand: lustBand(state.stats.lust),
  };
  pushLog(state, { text: FERAL_GRAPPLE_START, kind: "combat" });
  playSound("grapple_start");
  return {
    ok: true,
    bumped: true,
    variant: null,
    lustGain: 0,
    beat: null,
    grappled: true,
    strafes: 0,
  };
}

/**
 * A/D strafe contest. A then D (or D then A) is one completed strafe.
 * Mashing the same key does not count.
 */
export function tryStrafe(
  state: GameState,
  rng: Rng,
  key: StrafeKey,
  nowMs: number,
): TurnResult {
  const g = state.grapple;
  if (!g) return idleTurn();

  const timedOut = tickGrapple(state, rng, nowMs);
  if (timedOut.feralWon || !state.grapple) return timedOut;

  // One strafe is A then D, matching the HUD prompt "A D A D".
  // A D out of order, or mashing the same key, does not count.
  if (g.pendingKey == null) {
    if (key !== "A") {
      return { ...idleTurn(), grappled: true, strafes: g.completedStrafes };
    }
    g.pendingKey = "A";
    return { ...idleTurn(), grappled: true, strafes: g.completedStrafes };
  }
  if (key !== "D") {
    return { ...idleTurn(), grappled: true, strafes: g.completedStrafes };
  }

  g.pendingKey = null;
  g.completedStrafes += 1;
  playSound("strafe");

  maybeFireBandLine(state, rng, nowMs, "strafe");

  if (g.completedStrafes >= g.targetStrafes) {
    return resolveBreakFree(state, rng);
  }
  return { ...idleTurn(), grappled: true, strafes: g.completedStrafes };
}

/**
 * Advance the real-time grapple timer: lust ticks, band lines, other
 * wanderers, and timeout (feral win). Safe to call every animation frame.
 * No-op when no grapple is active.
 */
export function tickGrapple(state: GameState, rng: Rng, nowMs: number): TurnResult {
  const g = state.grapple;
  if (!g) return idleTurn();

  if (nowMs - g.lastLustTickAtMs >= PH_FERAL_LUST_TICK_MS) {
    const ticks = Math.floor((nowMs - g.lastLustTickAtMs) / PH_FERAL_LUST_TICK_MS);
    g.lastLustTickAtMs += ticks * PH_FERAL_LUST_TICK_MS;
    applyGrappleTick(state, ticks);
    const band = lustBand(state.stats.lust);
    if (band > g.lastBand) {
      emitBandLine(state, rng, band, nowMs);
    }
  }

  maybeFireBandLine(state, rng, nowMs, "time");

  if (nowMs - g.lastWanderAtMs >= PH_FERAL_WANDER_MS) {
    const steps = Math.floor((nowMs - g.lastWanderAtMs) / PH_FERAL_WANDER_MS);
    g.lastWanderAtMs += steps * PH_FERAL_WANDER_MS;
    for (let i = 0; i < steps; i++) wanderOthersDuringGrapple(state, rng, nowMs);
  }

  if (nowMs >= g.startedAtMs + g.timeLimitMs) {
    return resolveFeralWin(state, rng);
  }
  return { ...idleTurn(), grappled: true, strafes: g.completedStrafes };
}

function applyGrappleTick(state: GameState, ticks: number): { lustGain: number } {
  const lustGain = PH_FERAL_GRAPPLE_LUST * ticks;
  const fatigueGain = PH_FERAL_GRAPPLE_FATIGUE * ticks;
  state.stats.lust = Math.min(state.stats.lustMax, state.stats.lust + lustGain);
  state.stats.fatigue = Math.min(
    state.stats.fatigueMax,
    state.stats.fatigue + fatigueGain,
  );
  return { lustGain };
}

function maybeFireBandLine(
  state: GameState,
  rng: Rng,
  nowMs: number,
  reason: "strafe" | "time",
): void {
  const g = state.grapple;
  if (!g) return;
  const byStrafes =
    g.completedStrafes - g.strafesAtLastBand >= PH_FERAL_BAND_EVERY_STRAFES;
  const byTime = nowMs - g.lastBandLineAtMs >= PH_FERAL_BAND_EVERY_MS;
  if (reason === "strafe" && !byStrafes && !byTime) return;
  if (reason === "time" && !byTime && !byStrafes) return;
  emitBandLine(state, rng, lustBand(state.stats.lust), nowMs);
}

/** Mid-grapple band line. Below-25 lines are break-free only and are skipped here. */
export function emitFeralBandLine(state: GameState, rng: Rng, nowMs: number): void {
  emitBandLine(state, rng, lustBand(state.stats.lust), nowMs);
}

function emitBandLine(
  state: GameState,
  rng: Rng,
  band: LustBand,
  nowMs: number,
): void {
  const g = state.grapple;
  if (!g) return;
  g.lastBandLineAtMs = nowMs;
  g.strafesAtLastBand = g.completedStrafes;
  g.lastBand = band;
  // Below-25 lines are the break-free set, not mid-hold band lines.
  if (band === 0) return;
  const feral = state.imps.find((i) => i.id === g.impId);
  if (!feral || feral.kind !== "feral") return;
  pushLog(state, {
    text: pickFeralGrappleLine(voiceOf(feral), band, rng),
    kind: "lust",
  });
}

function wanderOthersDuringGrapple(state: GameState, rng: Rng, nowMs: number): void {
  const holderId = state.grapple?.impId;
  for (const actor of state.imps) {
    if (actor.id === holderId) continue;
    if (actor.kind === "feral") {
      wanderFeral(state, rng, actor, nowMs);
    } else if (actor.stunBeatsLeft > 0) {
      actor.stunBeatsLeft -= 1;
    } else {
      const candidates = impWanderCandidates(state, actor).filter(
        (c) => !samePos(c, state.player),
      );
      if (candidates.length > 0) actor.pos = { ...rng.pick(candidates) };
    }
  }
}

export function resolveBreakFree(state: GameState, rng: Rng): TurnResult {
  const g = state.grapple;
  if (!g) return idleTurn();
  const feral = state.imps.find((i) => i.id === g.impId);
  // Below-25 band lines are the break-free lines. Higher bands have no
  // separate break-free set; those lines fire mid-hold only.
  if (feral && feral.kind === "feral" && lustBand(state.stats.lust) === 0) {
    pushLog(state, {
      text: pickFeralGrappleLine(voiceOf(feral), 0, rng),
      kind: "combat",
    });
  }
  playSound("break_free");
  state.grapple = null;
  if (state.battle) {
    // A grapple that started inside a battle ends the battle when you break free.
    state.battle = null;
    pushLog(state, { text: "You tear free and the fight breaks off.", kind: "system" });
  }
  if (feral) {
    stepImpAway(state, rng, feral);
    feral.stunBeatsLeft = PH_FERAL_STUN_TURNS;
  }
  advanceClock(state, 1);
  return {
    ok: true,
    bumped: false,
    variant: null,
    lustGain: 0,
    beat: null,
    grappled: false,
    freed: true,
  };
}

export function resolveFeralWin(state: GameState, rng: Rng): TurnResult {
  const g = state.grapple;
  if (!g) return idleTurn();
  const feral = state.imps.find((i) => i.id === g.impId);
  return applyFeralWin(state, rng, feral);
}

/**
 * The feral-win outcome (corruption, lust reset, sated stun). Shared by a
 * grapple timeout and by a battle loss to a feral.
 */
export function applyFeralWin(
  state: GameState,
  rng: Rng,
  feral: ImpActor | undefined,
): TurnResult {
  state.feralPenetrations += 1;
  if (feral) feral.timesWon += 1;
  state.stats.cor = Math.max(0, Math.min(100, state.stats.cor + PH_FERAL_WIN_COR));
  state.stats.lust = Math.max(
    0,
    Math.min(state.stats.lustMax, PH_FERAL_WIN_LUST_RESET),
  );
  pushLog(state, { text: feralWinLine(PH_FERAL_WIN_COR), kind: "system" });
  playSound("feral_win");
  state.grapple = null;
  state.battle = null;
  if (feral) {
    stepImpAway(state, rng, feral);
    feral.stunBeatsLeft = PH_FERAL_SATED_TURNS;
  }
  advanceClock(state, 1);
  return {
    ok: true,
    bumped: false,
    variant: null,
    lustGain: 0,
    beat: null,
    grappled: false,
    feralWon: true,
  };
}

export function keyToDir(key: string): Dir | null {
  // WASD only. Extra keys are out of test scope.
  switch (key) {
    case "w":
    case "W":
      return "N";
    case "s":
    case "S":
      return "S";
    case "a":
    case "A":
      return "W";
    case "d":
    case "D":
      return "E";
    default:
      return null;
  }
}

export function keyToStrafe(key: string): StrafeKey | null {
  switch (key) {
    case "a":
    case "A":
      return "A";
    case "d":
    case "D":
      return "D";
    default:
      return null;
  }
}

// Re-export parseCamp for tests that want custom maps without going through CAMP.
export { parseCamp };
export { impBumpLust, maxHp } from "./defaults";
