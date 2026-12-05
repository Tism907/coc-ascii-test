import type { Rng } from "./rng";
import type { FeralVoice, LustBand } from "./types";

export type { FeralVoice } from "./types";

/**
 * Verbatim imp bump event lines from
 * /workspace/coc-srd/engineer-handoff/ascii-test-log-lines.md
 * (CoC Scene & Event Bot, 2026-11-23 ~2:00 PM AKST). Do not rewrite.
 *
 * Feral grapple lines below are Arash-authored (2026-11-26). Verbatim.
 * Do not rewrite. Feral #1 draws only from the third-person set; feral #2
 * draws only from the POV set. The below-25 band is the break-free set.
 */

export const LOOK_CAMP =
  "Your camp: a smoldering firepit, a ragged bedroll, and the portal's shimmer at the edge of sight.";

export const VARIANT_IDS = ["base", "a", "b", "c"] as const;
export type VariantId = (typeof VARIANT_IDS)[number];

export const IMP_BUMP_BEATS = {
  base: [
    "The imp halts and stares at you, cock already hard.",
    "It strokes itself furiously, panting and leering.",
    "With a squeal it cums hot ropes across your thighs.",
    "The imp cackles and wanders off, sated for now.",
  ],
  a: [
    "The imp freezes mid-step and fixes its eyes on you.",
    "It grabs its cock and pumps it with frantic, greedy strokes.",
    "It grunts and paints your thighs with sticky imp seed.",
    "It flaps off, snickering, leaving you dripping.",
  ],
  b: [
    "A wandering imp spots you and grins, wings twitching.",
    "It pleasures itself right in front of you, hips bucking.",
    "Thick spurts of cum splash warm across your thighs.",
    "It gives a lazy wave and goes back to wandering.",
  ],
  c: [
    "The imp stops short, nostrils flaring at your scent.",
    "Its fist blurs on its shaft as it moans your way.",
    "It shudders and empties itself over your thighs.",
    "It wipes its hand on its loincloth and strolls off.",
  ],
} as const satisfies Record<VariantId, readonly [string, string, string, string]>;

/** 0-indexed line order from the handoff file (stop / stroke / cum / leave). */
export const BEAT_STOP = 0;
export const BEAT_STROKE = 1;
export const BEAT_CUM = 2;
export const BEAT_LEAVE = 3;

/** 1-indexed. Lust and the cum-covered flag apply on beat 3 (Arash ruling). */
export const BEAT_LUST_AND_FLAG = 3;
export const BEAT_COUNT = 4;

export const FERAL_GRAPPLE_START =
  "The feral imp slams into you and pins you down. Struggle!";

/**
 * Arash-authored feral grapple lines (2026-11-26). Verbatim.
 * Below 25: break-free. 25-49 denial, 50-74 begging, 75+ half-hearted stop.
 * Each band has two lines; the seeded RNG picks one.
 */
export const FERAL_GRAPPLE_LINES = {
  third: {
    0: [
      "The PC slams an elbow into its snout and tears free, staggering back as it hisses in the dirt.",
      "The PC drives a knee up and rolls clear. The feral thing snaps at empty air.",
    ],
    25: [
      "The PC bucks under the weight and swears through gritted teeth. The heat crawling up their spine gets ignored, loudly.",
      "Its hips grind down and the PC's breath catches. They shove at its chest like that never happened.",
    ],
    50: [
      "The PC's shoves lose their snap and turn into pushing, then into clutching. Their voice cracks on the word stop.",
      "The PC twists, but their thighs won't close all the way. They hate how loud their breathing has gotten.",
    ],
    75: [
      `The PC's hands rest on its shoulders without pushing at all. The "stop" comes out soft, like a habit they forgot to drop.`,
      "The PC stares down between them, eyes wide, and their hips lift a fraction to meet it before they catch themselves.",
    ],
  },
  pov: {
    0: [
      `"Get OFF. What the hell is wrong with you?"`,
      `"No. Absolutely not. Back off before I break something of yours."`,
    ],
    25: [
      `"I'm not—this isn't doing anything. Get off me."`,
      `"Don't you dare. I don't feel a thing, you hear me?"`,
    ],
    50: [
      `"Please, please stop. I can't—not like this—stop."`,
      `"Okay, okay, you win, just stop. Please."`,
    ],
    75: [
      `"St... stop? Gods, it's so big. How is that supposed to—oh."`,
      `"I shouldn't—why does it feel this good? It's filling me so—don't stop. No, wait, I mean—"`,
    ],
  },
} as const satisfies Record<
  FeralVoice,
  Record<LustBand, readonly [string, string]>
>;

export function pickFeralGrappleLine(
  voice: FeralVoice,
  band: LustBand,
  rng: Rng,
): string {
  return rng.pick(FERAL_GRAPPLE_LINES[voice][band]);
}

export function allFeralLines(voice?: FeralVoice): string[] {
  const voices: FeralVoice[] = voice ? [voice] : ["third", "pov"];
  const bands: LustBand[] = [0, 25, 50, 75];
  const out: string[] = [];
  for (const v of voices) {
    for (const b of bands) {
      out.push(...FERAL_GRAPPLE_LINES[v][b]);
    }
  }
  return out;
}

export function feralWinLine(corGain: number): string {
  return `The feral imp wins the grapple. Corruption +${corGain}.`;
}
