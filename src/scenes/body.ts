/**
 * Player body for ripped scenes + Character tab / stills / paper-doll slots.
 *
 * Free fields `coc_*` are seeded from content/cocx_data/body_fields.json.
 * Typed parts mirror a thin Creature.as slice (cocks, vaginas, breasts, ass,
 * nipples, skin, tail). Appearance.as string builders re-rip against this later.
 */
import bodyFieldsJson from "../../content/cocx_data/body_fields.json";
import {
  assholeDescript,
  breastDescript,
  cockDescript,
  multiCockDescript,
  nippleDescript,
  vaginaDescript,
} from "./appearance_descript";

export type GenitalKind = "cock" | "cunt" | "none";

export interface GenitalSlot {
  kind: GenitalKind;
  count: number;
  virgin: boolean;
  [key: string]: string | number | boolean;
}

export interface Cock {
  length: number;
  thickness: number;
  /** CoC CockTypesEnum name: HUMAN, HORSE, DOG, DEMON, TENTACLE, ... */
  type: string;
  knot: boolean;
}

/** Thin vagina row (Creature.vaginas). */
export interface Vagina {
  type: string;
  virgin: boolean;
  wetness: number;
  looseness: number;
  clitLength: number;
}

/** Ass capacity / looseness (Creature.ass). */
export interface Ass {
  analWetness: number;
  analLooseness: number;
}

/** Nipple state (length lives in coc_nippleLength too for scene effects). */
export interface Nipples {
  /** normal | lipple | nunt — specialty types after base silhouette. */
  type: "normal" | "lipple" | "nunt";
  length: number;
  pierced: number;
}

/** Breast row (Creature.breastRows[i]). Rating is cup ladder index. */
export interface BreastRow {
  rating: number;
  lactation: number;
  fucked: boolean;
}

/** Skin (Creature.skin). Tone/type also mirrored in coc_* for scene field ops. */
export interface Skin {
  tone: string;
  type: string;
  adj: string;
  desc: string;
}

/** Tail (Creature.tail). */
export interface Tail {
  type: string;
  count: number;
  venom: number;
  recharge: number;
}

export interface PlayerBody {
  genital1: GenitalSlot;
  genital2: GenitalSlot;
  cocks: Cock[];
  vaginas: Vagina[];
  ass: Ass;
  nipples: Nipples;
  breasts: BreastRow[];
  skin: Skin;
  tail: Tail;
  /**
   * Cup ratings only — kept in sync with `breasts` for older helpers / doll.
   * Prefer `breasts[i].rating` for new code.
   */
  breastRows: number[];
  /** player.coc_* numbers and anything `field` effects write. */
  fields: Record<string, number | string | boolean>;
}

type BodyFieldDef = { coc: string; kind: string; default: string | number | boolean };
const BODY_FIELD_DEFS = (bodyFieldsJson as { fields: Record<string, BodyFieldDef> }).fields;

/** Seed coc_* from the ripped body_fields packet. */
export function seedFieldsFromPacket(): Record<string, number | string | boolean> {
  const out: Record<string, number | string | boolean> = {};
  for (const def of Object.values(BODY_FIELD_DEFS)) {
    out[def.coc] = def.default;
  }
  return out;
}

/** Keep breastRows numeric mirror in sync with typed breasts. */
export function syncBreastRows(b: PlayerBody): void {
  b.breastRows = b.breasts.map((r) => r.rating);
}

/** CoC's default new character: one 5.5" human cock, balls, flat chest. */
export function defaultBody(): PlayerBody {
  const fields = seedFieldsFromPacket();
  const breasts: BreastRow[] = [{ rating: 0, lactation: 0, fucked: false }];
  return {
    genital1: { kind: "cock", count: 1, virgin: true },
    genital2: { kind: "none", count: 0, virgin: true },
    cocks: [{ length: 5.5, thickness: 1, type: "HUMAN", knot: false }],
    vaginas: [],
    ass: { analWetness: 0, analLooseness: 0 },
    nipples: {
      type: "normal",
      length: Number(fields.coc_nippleLength) || 0.25,
      pierced: Number(fields.coc_nipplesPierced) || 0,
    },
    breasts,
    skin: {
      tone: String(fields.coc_skinTone ?? "light"),
      type: String(fields.coc_skinType ?? "plain"),
      adj: "",
      desc: "skin",
    },
    tail: {
      type: String(fields.coc_tailType ?? "none"),
      count: Number(fields.coc_tailCount) || 0,
      venom: 0,
      recharge: 0,
    },
    breastRows: breasts.map((r) => r.rating),
    fields,
  };
}

function cockAt(b: PlayerBody, i: number): Cock | undefined {
  return b.cocks[Math.max(0, Math.floor(i))];
}

/** Helper functions the rip calls from conditions and `[$ ...]` tags. */
export function bodyHelper(b: PlayerBody, name: string, args: (number | string | boolean | null | undefined)[]): number | string | boolean | undefined {
  const n0 = Number(args[0] ?? 0);
  switch (name) {
    case "cockLength":
      return cockAt(b, n0)?.length ?? 0;
    case "cockThickness":
      return cockAt(b, n0)?.thickness ?? 0;
    case "cockArea": {
      const c = cockAt(b, n0);
      return c ? c.length * c.thickness : 0;
    }
    case "hasKnot":
      return cockAt(b, n0)?.knot ?? false;
    case "cockType":
      return cockAt(b, n0)?.type ?? "";
    case "cockThatFits": {
      const idx = b.cocks.findIndex((c) => c.length * c.thickness <= n0);
      return idx;
    }
    case "biggestCockIndex": {
      let best = -1;
      let area = -1;
      b.cocks.forEach((c, i) => {
        if (c.length * c.thickness > area) {
          area = c.length * c.thickness;
          best = i;
        }
      });
      return Math.max(0, best);
    }
    case "biggestTitSize":
      return b.breasts.length ? Math.max(...b.breasts.map((r) => r.rating)) : b.breastRows.length ? Math.max(...b.breastRows) : 0;
    case "vaginaWetness":
      return b.vaginas[Math.max(0, Math.floor(n0))]?.wetness ?? 0;
    case "vaginaLooseness":
      return b.vaginas[Math.max(0, Math.floor(n0))]?.looseness ?? 0;
    case "analLooseness":
      return b.ass.analLooseness;
    case "analWetness":
      return b.ass.analWetness;
    case "cumQ": {
      // PLACEHOLDER: CoC's cumQ() depends on balls, ball size, cum multiplier and perks.
      const balls = Number(b.fields.coc_balls ?? 0);
      const size = Number(b.fields.coc_ballSize ?? 1);
      const mult = Number(b.fields.coc_cumMultiplier ?? 1);
      return Math.round((balls > 0 ? balls * size * 25 : 10) * mult);
    }
    case "desc":
      return describe(b, String(args[0] ?? ""), n0Arg(args[1]));
  }
  return undefined;
}

function n0Arg(v: unknown): number {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

/** Appearance-backed descriptors for `[$ desc('part', i)]`. */
export function describe(b: PlayerBody, part: string, i = 0): string {
  switch (part) {
    case "cock":
      return cockDescript(b, i);
    case "cocks":
      return multiCockDescript(b);
    case "breasts":
      return breastDescript(b);
    case "vagina":
      return vaginaDescript(b, i);
    case "asshole":
      return assholeDescript(b);
    case "nipple":
    case "nipples":
      return nippleDescript(b);
    default:
      return part;
  }
}

/**
 * Bare descriptor tags like `[vagina]` or `[weapon]`.
 * `monster` and `weapon` are filled from the scene context by the runner.
 */
export const PLACEHOLDER_TAGS: Record<string, (b: PlayerBody) => string> = {
  cock: (b) => describe(b, "cock", 0),
  cocks: (b) => describe(b, "cocks", 0),
  oneCock: (b) => `one of your ${describe(b, "cocks", 0)}`,
  EachCock: (b) => (b.cocks.length > 1 ? "each of your cocks" : "your cock"),
  cockHead: () => "cock-head",
  balls: () => "balls",
  sack: () => "sack",
  vagina: (b) => describe(b, "vagina", 0),
  clit: () => "clit",
  asshole: (b) => describe(b, "asshole", 0),
  butt: () => "butt",
  hips: () => "hips",
  legs: () => "legs",
  feet: () => "feet",
  hair: () => "hair",
  skin: (b) => String(b.skin?.desc || "skin"),
  chest: (b) => describe(b, "breasts", 0),
  breasts: (b) => describe(b, "breasts", 0),
  allbreasts: (b) => describe(b, "breasts", 0),
  nipple: (b) => describe(b, "nipple", 0),
  nipples: (b) => describe(b, "nipples", 0),
  armor: (b) => String(b.fields.coc_armorName ?? "clothes"),
  armorName: (b) => String(b.fields.coc_armorName ?? "clothes"),
};
