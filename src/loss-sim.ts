/**
 * Imp-loss position sim. One audience (`imp`). A loss is a state object:
 * forced prone, then a menu of acts, then lines. Feral losses stay on the
 * ripped scene runner.
 *
 * Exposure writes every beat. Commitment steps only on a yielding act.
 * Resist costs 1, then 2, against a budget of 3. At zero the menu closes
 * and the imp forces the beats left until the cap.
 */
import { PH_BATTLE_LOSS_LUST_CAP } from "./placeholders";
import type { GameState } from "./types";

export const LOSS_AUDIENCE = "imp";
export const LOSS_BEAT_CAP = 4;
export const LOSS_RESIST_BUDGET = 3;

export const FLAG_EXPOSURE = "audience.imp.exposure";
export const FLAG_COMMITMENT = "audience.imp.commitment";

export type LossPosition = "prone" | "presented" | "mouth";
export type LossAct = "takeIt" | "present" | "mouth" | "resist" | "end";

export interface LossBeat {
  voiceKey: string | null;
  voice: string | null;
  bodyKey: string | null;
  body: string | null;
}

export interface LossSimState {
  audience: typeof LOSS_AUDIENCE;
  position: LossPosition;
  /** Who is driving. Loss opens on the imp; the menu is the player's only window. */
  driver: "imp";
  resistBudget: number;
  resistsPaid: number;
  /** Commitment stepped during this encounter. Body lines read this, not the stored total. */
  commitment: number;
  exposure: number;
  /** Audience totals already on the flags when this encounter opened. */
  baseCommitment: number;
  baseExposure: number;
  turn: number;
  feed: LossBeat[];
  seen: string[];
  ended: boolean;
}

export interface LossChoice {
  id: LossAct;
  label: string;
}

/** Scene-bot pool. One string per key. */
const LINES: Record<string, string> = {
  "voice.resist": "Get your filthy claws off me, you little bastard. I am NOT doing this for you.",
  "voice.yield": "Fine. Fine! Just get it over with, and don't you dare think I want it.",
  "voice.presented": "Don't look at me like that. I'm only moving so it'll hurt less, that's all this is.",
  "voice.mouth": `"Mmf, I hate you," she gets out around him, her glare wet and furious as he slides back in.`,
  "body.prone.uncommitted":
    "Her cheek grinds into the dirt and her fingers claw at the ground while his weight pins her hips up. Every muscle in her legs strains to get away.",
  "body.prone.committed":
    "Her back dips without her deciding to, and her ass tips higher into his grip. Her thighs slide apart to give him room.",
  "body.presented":
    "She spreads her knees wide and arches back against him, her slick cunt open and pushing toward his cock as if it's searching for him.",
  "body.mouth":
    "Her lips seal tight around his shaft and her tongue flattens along the underside. Her throat works him deeper on its own while her hands stay fisted in the dirt.",
  "body.forced":
    "The imp grabs a fistful of her hair, yanks her up onto his cock and fucks her mouth at his own pace. Her squirming changes nothing about where he puts her.",
};

/** A later corruption gate against this audience. Commitment lowers the authored number. No scene reads this yet. */
export function audienceCorGate(base: number, commitment: number): number {
  return Math.max(0, base - commitment);
}

export function lossSimOpen(state: GameState): boolean {
  return state.lossSim != null;
}

export function resistCost(sim: LossSimState): number {
  return sim.resistsPaid + 1;
}

export function menuOpen(sim: LossSimState): boolean {
  return !sim.ended && sim.resistBudget > 0;
}

export function lossChoices(sim: LossSimState): LossChoice[] {
  if (sim.ended) return [{ id: "end", label: "End" }];
  return [
    { id: "takeIt", label: "Take it" },
    { id: "present", label: "Present" },
    { id: "mouth", label: "Mouth" },
    { id: "resist", label: `Resist (${resistCost(sim)})` },
  ];
}

export function openImpLossSim(state: GameState): void {
  state.scene = null;
  state.lossSim = {
    audience: LOSS_AUDIENCE,
    position: "prone",
    driver: "imp",
    resistBudget: LOSS_RESIST_BUDGET,
    resistsPaid: 0,
    commitment: 0,
    exposure: 0,
    baseCommitment: Number(state.flags[FLAG_COMMITMENT] ?? 0) || 0,
    baseExposure: Number(state.flags[FLAG_EXPOSURE] ?? 0) || 0,
    turn: 0,
    feed: [],
    seen: [],
    ended: false,
  };
}

/** Apply a menu choice. Returns false if the index or act is not legal. */
export function applyLossChoice(state: GameState, index: number): boolean {
  const sim = state.lossSim;
  if (!sim) return false;
  const choice = lossChoices(sim)[index];
  if (!choice) return false;
  return applyLossAct(state, choice.id);
}

export function applyLossAct(state: GameState, act: LossAct): boolean {
  const sim = state.lossSim;
  if (!sim) return false;
  if (act === "end") {
    if (!sim.ended) return false;
    closeImpLossSim(state);
    return true;
  }
  if (!menuOpen(sim)) return false;
  playBeat(state, sim, act, false);
  if (sim.resistBudget <= 0) forceRemaining(state, sim);
  else if (sim.turn >= LOSS_BEAT_CAP) sim.ended = true;
  return true;
}

function playBeat(state: GameState, sim: LossSimState, act: LossAct, forced: boolean): void {
  if (!forced) {
    if (act === "present") sim.position = "presented";
    else if (act === "mouth") sim.position = "mouth";
    if (act === "takeIt" || act === "present" || act === "mouth") sim.commitment += 1;
    if (act === "resist") {
      const cost = resistCost(sim);
      sim.resistsPaid += 1;
      sim.resistBudget = Math.max(0, sim.resistBudget - cost);
    }
  }
  const voice = forced ? "voice.resist" : voiceKey(act);
  const body = forced ? "body.forced" : bodyKey(sim);
  pushBeat(sim, voice, body);
  sim.exposure += 1;
  sim.turn += 1;
  writeRecord(state, sim);
}

function forceRemaining(state: GameState, sim: LossSimState): void {
  while (sim.turn < LOSS_BEAT_CAP) playBeat(state, sim, "resist", true);
  sim.ended = true;
}

function voiceKey(act: LossAct): string {
  if (act === "takeIt") return "voice.yield";
  if (act === "present") return "voice.presented";
  if (act === "mouth") return "voice.mouth";
  return "voice.resist";
}

function bodyKey(sim: LossSimState): string {
  if (sim.position === "presented") return "body.presented";
  if (sim.position === "mouth") return "body.mouth";
  return sim.commitment > 0 ? "body.prone.committed" : "body.prone.uncommitted";
}

function pushBeat(sim: LossSimState, voiceKey: string, bodyKey: string): void {
  const voice = takeLine(sim, voiceKey);
  const body = takeLine(sim, bodyKey);
  sim.feed.push({
    voiceKey: voice ? voiceKey : null,
    voice,
    bodyKey: body ? bodyKey : null,
    body,
  });
}

/** Ledger: a key is shown once per encounter. A repeat beat keeps the slot empty. */
function takeLine(sim: LossSimState, key: string): string | null {
  if (sim.seen.includes(key)) return null;
  sim.seen.push(key);
  return LINES[key] ?? null;
}

function writeRecord(state: GameState, sim: LossSimState): void {
  state.flags[FLAG_EXPOSURE] = sim.baseExposure + sim.exposure;
  state.flags[FLAG_COMMITMENT] = sim.baseCommitment + sim.commitment;
}

export function closeImpLossSim(state: GameState): void {
  const b = state.body;
  if (b.genital1.kind === "cunt") b.genital1.virgin = false;
  if (b.genital2.kind === "cunt") b.genital2.virgin = false;
  for (const v of b.vaginas) v.virgin = false;
  b.fields.coc_analVirgin = false;
  state.lossSim = null;
  state.stats.lust = Math.min(state.stats.lust, PH_BATTLE_LOSS_LUST_CAP);
}

/** Feed as paragraphs for the scene panel. */
export function lossFeedText(sim: LossSimState): string {
  if (sim.feed.length === 0) {
    return "You are prone in the dirt. The imp has you, and he has not taken a beat yet.";
  }
  return sim.feed
    .map((beat) => [beat.voice, beat.body].filter(Boolean).join("\n\n"))
    .filter((block) => block.length > 0)
    .join("\n\n");
}
