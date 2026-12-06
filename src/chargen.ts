/**
 * Minimal character creation (plan: name → gender → endowment → history).
 * Skips build picker (Average), arrival novella, NG+, special names.
 */
import { COC_START, maxHp } from "./defaults";
import type { PlayerBody } from "./scenes/body";
import { defaultBody, syncBreastRows } from "./scenes/body";
import type { GameState, Stats } from "./types";

export type ChargenGender = "male" | "female" | "herm";

export type ChargenEndowment =
  | "strength"
  | "toughness"
  | "speed"
  | "smarts"
  | "wise"
  | "libido"
  | "sensitive"
  | "perversion";

export type ChargenHistory =
  | "Fighter"
  | "Slacker"
  | "Scholar"
  | "Fortune"
  | "Healer"
  | "Religious";

export const CHARGEN_ENDOWMENTS: { id: ChargenEndowment; label: string; hint: string }[] = [
  { id: "strength", label: "Strength", hint: "+50% str multi (flat +5 str here)" },
  { id: "toughness", label: "Toughness", hint: "+50% tou multi (flat +5 tou here)" },
  { id: "speed", label: "Speed", hint: "+50% spe multi (flat +5 spe here)" },
  { id: "smarts", label: "Smarts", hint: "+50% int multi (flat +5 inte here)" },
  { id: "wise", label: "Wise", hint: "perk flag (no wis stat yet)" },
  { id: "libido", label: "Libido", hint: "+5 lib" },
  { id: "sensitive", label: "Sensitive", hint: "+5 sens" },
  { id: "perversion", label: "Perversion", hint: "+5 cor" },
];

export const CHARGEN_HISTORIES: { id: ChargenHistory; label: string; hint: string }[] = [
  { id: "Fighter", label: "Fighting", hint: "+50 gems; Job: Warrior later" },
  { id: "Slacker", label: "Slacking", hint: "+20% rest/sleep recovery" },
  { id: "Scholar", label: "Schooling", hint: "+150 gems" },
  { id: "Fortune", label: "Fortune", hint: "+250 gems" },
  { id: "Healer", label: "Healing", hint: "Healing items stronger (later)" },
  { id: "Religious", label: "Religion", hint: "Meditate instead of masturbate at low cor (later)" },
];

export type ChargenBuild = "lithe" | "average" | "athletic" | "thick";
export type ChargenTone = "soft" | "fit" | "ripped";

export const CHARGEN_BUILDS: { id: ChargenBuild; label: string; thickness: number }[] = [
  { id: "lithe", label: "Lithe", thickness: 20 },
  { id: "average", label: "Average", thickness: 50 },
  { id: "athletic", label: "Athletic", thickness: 40 },
  { id: "thick", label: "Thick", thickness: 80 },
];

export const CHARGEN_TONES: { id: ChargenTone; label: string; tone: number }[] = [
  { id: "soft", label: "Soft", tone: 20 },
  { id: "fit", label: "Fit", tone: 50 },
  { id: "ripped", label: "Ripped", tone: 80 },
];

export const CHARGEN_HAIR = ["brown", "black", "blonde", "red", "white"] as const;
export const CHARGEN_SKIN = ["light", "fair", "olive", "dark", "ebony"] as const;
export const CHARGEN_EYES = ["brown", "blue", "green", "amber", "gray"] as const;

export type ChargenStep =
  | "name"
  | "gender"
  | "build"
  | "tone"
  | "hair"
  | "skin"
  | "eyes"
  | "endowment"
  | "history"
  | "done";

export interface ChargenDraft {
  step: ChargenStep;
  name: string;
  gender: ChargenGender | null;
  build?: ChargenBuild | null;
  tone?: ChargenTone | null;
  hair?: string | null;
  skin?: string | null;
  eyes?: string | null;
  endowment: ChargenEndowment | null;
  history: ChargenHistory | null;
}

export function freshChargenDraft(): ChargenDraft {
  return { step: "name", name: "", gender: null, endowment: null, history: null };
}

/** CoC-ish Average builds by gender. */
export function bodyForGender(gender: ChargenGender): PlayerBody {
  const b = defaultBody();
  if (gender === "male") {
    b.fields.coc_hairLength = 1;
    b.fields.coc_tallness = 71;
    b.fields.coc_tone = 60;
    b.fields.coc_femininity = 30;
    b.fields.coc_balls = 2;
    b.fields.coc_ballSize = 1;
    return b;
  }
  if (gender === "female") {
    b.genital1 = { kind: "cunt", count: 1, virgin: true };
    b.genital2 = { kind: "none", count: 0, virgin: true };
    b.cocks = [];
    b.vaginas = [{ type: "HUMAN", virgin: true, wetness: 1, looseness: 0, clitLength: 0.5 }];
    b.breasts = [{ rating: 3, lactation: 0, fucked: false }];
    syncBreastRows(b);
    b.fields.coc_hairLength = 10;
    b.fields.coc_tallness = 67;
    b.fields.coc_tone = 30;
    b.fields.coc_femininity = 70;
    b.fields.coc_balls = 0;
    b.fields.coc_ballSize = 0;
    return b;
  }
  // herm
  b.genital1 = { kind: "cock", count: 1, virgin: true };
  b.genital2 = { kind: "cunt", count: 1, virgin: true };
  b.cocks = [{ length: 5.5, thickness: 1, type: "HUMAN", knot: false }];
  b.vaginas = [{ type: "HUMAN", virgin: true, wetness: 1, looseness: 0, clitLength: 0.5 }];
  b.breasts = [{ rating: 2, lactation: 0, fucked: false }];
  syncBreastRows(b);
  b.fields.coc_hairLength = 6;
  b.fields.coc_tallness = 69;
  b.fields.coc_tone = 45;
  b.fields.coc_femininity = 55;
  b.fields.coc_balls = 2;
  b.fields.coc_ballSize = 1;
  return b;
}

function applyGenderStats(stats: Stats, gender: ChargenGender): void {
  // CoCX train bonuses on NG0: man +3 str +2 tou; woman +3 spe +2 int.
  if (gender === "male") {
    stats.str += 3;
    stats.tou += 2;
  } else if (gender === "female") {
    stats.spe += 3;
    stats.inte += 2;
  } else {
    stats.str += 1;
    stats.tou += 1;
    stats.spe += 1;
    stats.inte += 1;
  }
}

const ENDOWMENT_FLAG: Record<ChargenEndowment, string> = {
  strength: "perk.EndowmentStrength",
  toughness: "perk.EndowmentToughness",
  speed: "perk.EndowmentSpeed",
  smarts: "perk.EndowmentSmarts",
  wise: "perk.EndowmentWise",
  libido: "perk.EndowmentLibido",
  sensitive: "perk.EndowmentSensitive",
  perversion: "perk.EndowmentPerversion",
};

function applyEndowment(state: GameState, e: ChargenEndowment): void {
  state.flags[ENDOWMENT_FLAG[e]] = true;
  switch (e) {
    case "strength":
      state.stats.str += 5;
      break;
    case "toughness":
      state.stats.tou += 5;
      break;
    case "speed":
      state.stats.spe += 5;
      break;
    case "smarts":
      state.stats.inte += 5;
      break;
    case "wise":
      break;
    case "libido":
      state.stats.lib += 5;
      break;
    case "sensitive":
      state.stats.sens += 5;
      break;
    case "perversion":
      state.stats.cor += 5;
      break;
  }
}

function applyHistory(state: GameState, h: ChargenHistory): void {
  state.flags[`perk.History${h}`] = true;
  if (h === "Fighter") state.stats.gems += 50;
  if (h === "Scholar") state.stats.gems += 150;
  if (h === "Fortune") state.stats.gems += 250;
}

/** Commit a completed draft onto the live game state. */
export function applyChargen(state: GameState, draft: ChargenDraft): void {
  const name = draft.name.trim().slice(0, 16) || "Champion";
  const gender = draft.gender ?? "male";
  const endowment = draft.endowment ?? "strength";
  const history = draft.history ?? "Fighter";

  state.body = bodyForGender(gender);
  state.body.fields.coc_name = name;
  state.flags["player.name"] = name;
  state.flags["chargen.gender"] = gender;
  state.flags["chargen.done"] = true;

  // Reset core attrs to stock then apply gender/endowment (createGame may have defaults).
  state.stats.str = COC_START.str;
  state.stats.tou = COC_START.tou;
  state.stats.spe = COC_START.spe;
  state.stats.inte = COC_START.inte;
  state.stats.lib = COC_START.lib;
  state.stats.sens = COC_START.sens;
  state.stats.cor = COC_START.cor;
  state.stats.gems = COC_START.gems;
  applyGenderStats(state.stats, gender);
  applyEndowment(state, endowment);
  applyHistory(state, history);
  state.stats.hpMax = maxHp(state.stats.tou);
  state.stats.hp = state.stats.hpMax;

  const build = CHARGEN_BUILDS.find((b) => b.id === (draft.build ?? "average")) ?? CHARGEN_BUILDS[1]!;
  const tone = CHARGEN_TONES.find((t) => t.id === (draft.tone ?? "fit")) ?? CHARGEN_TONES[1]!;
  state.body.fields.coc_thickness = build.thickness;
  state.body.fields.coc_tone = tone.tone;
  state.body.fields.coc_hairColor = draft.hair ?? "brown";
  state.body.fields.coc_skinTone = draft.skin ?? "light";
  state.body.fields.coc_skinType = "plain";
  state.body.fields.coc_eyeColor = draft.eyes ?? "brown";
  state.body.fields.coc_eyeType = "human";

  state.log.push({
    text: `You are ${name}, a new champion (${gender}). History: ${history}.`,
    kind: "system",
  });
}

export function isChargenDone(state: GameState): boolean {
  return Boolean(state.flags["chargen.done"]);
}
