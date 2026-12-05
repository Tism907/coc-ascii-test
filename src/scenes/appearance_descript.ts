/**
 * Appearance-style string builders against the thin Creature body.
 * Tables ripped from Appearance.as (appearance_descripts.json); noun fallbacks
 * for cock types until the full cockNoun switch is ripped.
 */
import descriptsJson from "../../content/cocx_data/appearance_descripts.json";
import type { PlayerBody } from "./body";

const PACKET = descriptsJson as {
  breastCups: string[];
  cockNouns: Record<string, string>;
  priority: string[];
  functions: Record<string, { params: string; returns: string; priority: boolean }>;
};

/** CoC CockTypesEnum → noun (Appearance.cockNoun essentials). */
const COCK_NOUN: Record<string, string> = {
  HUMAN: "cock",
  HORSE: "horse-cock",
  DOG: "dog-cock",
  DEMON: "demon-cock",
  TENTACLE: "tentacle-cock",
  CAT: "cat-cock",
  LIZARD: "lizard-cock",
  FOX: "fox-cock",
  DRAGON: "dragon-cock",
  ...PACKET.cockNouns,
};

export function appearancePriority(): string[] {
  return PACKET.priority.slice();
}

export function breastCupName(rating: number): string {
  const cups = PACKET.breastCups;
  if (!cups.length) return rating <= 0 ? "flat" : "breasts";
  const i = Math.max(0, Math.min(Math.floor(rating), cups.length - 1));
  return cups[i] || "breasts";
}

export function cockNoun(type: string): string {
  return COCK_NOUN[type] || COCK_NOUN[type.toUpperCase()] || "cock";
}

export function cockDescript(b: PlayerBody, index = 0): string {
  const c = b.cocks[Math.max(0, Math.floor(index))];
  if (!c) return "groin";
  const noun = cockNoun(c.type);
  const knot = c.knot ? ", knotted" : "";
  return `${c.length}-inch ${noun}${knot}`;
}

export function multiCockDescript(b: PlayerBody): string {
  if (!b.cocks.length) return "groin";
  if (b.cocks.length === 1) return cockDescript(b, 0);
  return `${b.cocks.length} cocks`;
}

export function vaginaDescript(b: PlayerBody, index = 0): string {
  const v = b.vaginas[Math.max(0, Math.floor(index))];
  if (!v) return hasCuntSlot(b) ? (slotVirgin(b) ? "virgin pussy" : "pussy") : "groin";
  const wet =
    v.wetness <= 0 ? "dry " : v.wetness >= 4 ? "sopping-wet " : v.wetness >= 2 ? "wet " : "";
  return `${wet}${v.virgin ? "virgin " : ""}pussy`;
}

export function assholeDescript(b: PlayerBody): string {
  const loose =
    b.ass.analLooseness >= 3 ? "loose " : b.ass.analLooseness >= 1 ? "used " : "tight ";
  return `${loose}asshole`;
}

export function nippleDescript(b: PlayerBody): string {
  const len = b.nipples?.length ?? (Number(b.fields.coc_nippleLength) || 0.25);
  const kind = b.nipples?.type ?? "normal";
  const size =
    len <= 0 ? "flat" : len < 0.5 ? "tiny" : len < 1 ? "prominent" : len < 2 ? "long" : "elongated";
  if (kind === "lipple") return `${size} lipples`;
  if (kind === "nunt") return `${size} nunts`;
  return `${size} nipples`;
}

export function breastDescript(b: PlayerBody): string {
  const ratings = b.breasts?.length ? b.breasts.map((r) => r.rating) : b.breastRows;
  const top = ratings.length ? Math.max(0, ...ratings) : 0;
  if (top <= 0) return ratings.length > 1 ? `${ratings.length} rows of flat chest` : "flat chest";
  const cup = breastCupName(top);
  return ratings.length > 1 ? `${ratings.length} rows of breasts, largest ${cup}` : `${cup} breasts`;
}

function hasCuntSlot(b: PlayerBody): boolean {
  return b.genital1.kind === "cunt" || b.genital2.kind === "cunt";
}
function slotVirgin(b: PlayerBody): boolean {
  if (b.genital1.kind === "cunt") return b.genital1.virgin;
  if (b.genital2.kind === "cunt") return b.genital2.virgin;
  return true;
}
