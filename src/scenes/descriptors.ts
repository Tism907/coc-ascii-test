/**
 * Player descriptors for the Character tab and the scene-still prompt.
 *
 * Bands and wording follow CoCX 0.8.62 Appearance.as (hipDescription, buttDescriptionShort,
 * BREAST_CUP_NAMES, hair length). CoC picks a random word inside each band; here the first word
 * of the band is used so the sheet doesn't flicker between frames.
 *
 * Cup / hip / butt / hair bands load from content/cocx_data/appearance_bands.json when present.
 * Body values live in state.body.fields as coc_<name>. Missing fields fall back to DEFAULTS.
 */
import bandsJson from "../../content/cocx_data/appearance_bands.json";
import type { GameState } from "../types";
import type { PlayerBody } from "./body";
import { flagTableSize, itemTableSize } from "./cocx_data";

type Band = { max: number | null; label: string };
type AppearanceBands = {
  breastCups: string[];
  hips: Band[];
  butt: Band[];
  hairLength: Band[];
};

const BANDS = bandsJson as AppearanceBands;

export const BREAST_CUP_NAMES = BANDS.breastCups.length
  ? BANDS.breastCups
  : [
      "flat", "A-cup", "B-cup", "C-cup", "D-cup", "DD-cup", "big DD-cup", "E-cup", "big E-cup", "EE-cup",
      "big EE-cup", "F-cup", "big F-cup", "FF-cup", "big FF-cup", "G-cup", "big G-cup", "GG-cup", "big GG-cup", "H-cup",
      "big H-cup", "HH-cup", "big HH-cup", "HHH-cup", "I-cup", "big I-cup", "II-cup", "big II-cup", "J-cup", "big J-cup",
    ];

export const DEFAULTS: Record<string, string | number> = {
  hairColor: "brown", hairLength: 1, hairType: "normal", skinTone: "light", skinType: "plain",
  eyeColor: "brown", eyeType: "human", earType: "human", faceType: "human", tongueType: "human",
  hornType: "none", hornCount: 0, wingType: "none", tailType: "none", tailCount: 0, armType: "human",
  lowerBody: "human", legCount: 2, femininity: 50, tone: 50, thickness: 50, tallness: 69, hips: 2, butt: 2,
  balls: 2, ballSize: 1, nippleLength: 0.25, armorName: "comfortable clothes", weaponName: "fists", race: "human",
};

export function field(b: PlayerBody, name: string): string | number {
  const v = b.fields[`coc_${name}`];
  return (typeof v === "string" || typeof v === "number" ? v : DEFAULTS[name]) ?? 0;
}
const n = (b: PlayerBody, k: string) => Number(field(b, k)) || 0;
const s = (b: PlayerBody, k: string) => String(field(b, k));

function bandLabel(v: number, bands: Band[], fallback: string): string {
  for (const b of bands) {
    if (b.max === null) return b.label;
    if (v <= b.max) return b.label;
  }
  return fallback;
}

export function feetInches(inches: number): string {
  const ft = Math.floor(inches / 12);
  const i = Math.round(inches % 12);
  return `${ft}'${i}"`;
}

export function hairDesc(b: PlayerBody): string {
  const len = n(b, "hairLength");
  if (len <= 0) return "bald";
  // Appearance.as uses open upper bounds (<); bands.json stores those as max = bound - epsilon via labels.
  const label =
    len < 1 ? "shaved" : len < 3 ? "short" : len < 6 ? "shaggy" : len < 10 ? "shoulder-length"
      : len < 16 ? "long" : len < 26 ? "very long" : len < 40 ? "ass-length" : "obscenely long";
  return `${label} ${s(b, "hairColor")} hair`;
}

export function hipDesc(b: PlayerBody): string {
  return `${bandLabel(n(b, "hips"), BANDS.hips, "inhumanly-wide")} hips`;
}

export function buttDesc(b: PlayerBody): string {
  return `${bandLabel(n(b, "butt"), BANDS.butt, "colossal")} butt`;
}

export function cupName(rating: number): string {
  return BREAST_CUP_NAMES[Math.max(0, Math.min(Math.floor(rating), BREAST_CUP_NAMES.length - 1))];
}

export function chestDesc(b: PlayerBody): string {
  const rows = b.breasts?.length ? b.breasts.map((r) => r.rating) : b.breastRows.length ? b.breastRows : [0];
  const top = Math.max(...rows);
  if (top <= 0) return rows.length > 1 ? `${rows.length} rows of flat chest` : "flat chest";
  return rows.length > 1 ? `${rows.length} rows of breasts, largest ${cupName(top)}` : `${cupName(top)} breasts`;
}

export function femininityDesc(b: PlayerBody): string {
  const f = n(b, "femininity");
  return f < 10 ? "hyper-masculine" : f < 20 ? "very masculine" : f < 30 ? "masculine" : f < 40 ? "handsome"
    : f < 50 ? "androgynous, slightly masculine" : f < 60 ? "androgynous, slightly feminine" : f < 70 ? "pretty"
    : f < 80 ? "feminine" : f < 90 ? "very feminine" : "hyper-feminine";
}

export function buildDesc(b: PlayerBody): string {
  const tone = n(b, "tone");
  const thick = n(b, "thickness");
  const t = tone < 20 ? "soft" : tone < 40 ? "smooth" : tone < 60 ? "fit" : tone < 80 ? "toned" : "ripped";
  const w = thick < 20 ? "lithe" : thick < 40 ? "slim" : thick < 60 ? "average" : thick < 80 ? "thick" : "massive";
  return `${t}, ${w} build`;
}

function cockDesc(b: PlayerBody, i: number): string {
  const c = b.cocks[i];
  if (!c) return "";
  const kind = c.type === "HUMAN" ? "" : `${c.type.toLowerCase()} `;
  return `${c.length}" ${kind}cock${c.knot ? " (knotted)" : ""}`;
}

export function genitalDesc(b: PlayerBody): string {
  const out: string[] = [];
  const hasCock = b.genital1.kind === "cock" || b.genital2.kind === "cock";
  const hasCunt = b.genital1.kind === "cunt" || b.genital2.kind === "cunt";
  if (hasCock && b.cocks.length) out.push(b.cocks.map((_, i) => cockDesc(b, i)).join(", "));
  const balls = n(b, "balls");
  if (hasCock && balls > 0) out.push(`${balls} balls (${n(b, "ballSize") || 1}")`);
  if (hasCunt) {
    if (b.vaginas.length) {
      out.push(b.vaginas.map((v) => (v.virgin ? "virgin pussy" : "pussy")).join(", "));
    } else {
      out.push(b.genital1.kind === "cunt" ? (b.genital1.virgin ? "virgin pussy" : "pussy") : b.genital2.virgin ? "virgin pussy" : "pussy");
    }
  }
  return out.length ? out.join("; ") : "none";
}

export function nippleDesc(b: PlayerBody): string {
  const len = b.nipples?.length ?? n(b, "nippleLength");
  const kind = b.nipples?.type ?? "normal";
  const size =
    len <= 0 ? "flat" : len < 0.5 ? "tiny" : len < 1 ? "prominent" : len < 2 ? "long" : "elongated";
  if (kind === "lipple") return `${size} lipples`;
  if (kind === "nunt") return `${size} nunts`;
  return `${size} nipples`;
}

/** CoC gender word from genitals. */
export function genderWord(b: PlayerBody): "male" | "female" | "herm" | "genderless" {
  const cock = b.genital1.kind === "cock" || b.genital2.kind === "cock";
  const cunt = b.genital1.kind === "cunt" || b.genital2.kind === "cunt";
  return cock && cunt ? "herm" : cock ? "male" : cunt ? "female" : "genderless";
}

function part(b: PlayerBody, k: string, noun: string): string {
  const v = s(b, k);
  return v === "human" || v === "none" ? (k === "earType" || k === "faceType" ? `human ${noun}` : "") : `${v} ${noun}`;
}

/** Rows for the Character tab, in sheet order. Empty rows are dropped. */
export function characterSheet(state: GameState): [string, string][] {
  const b = state.body;
  const horns = n(b, "hornCount");
  const tails = n(b, "tailCount");
  const g = genderWord(b);
  const name = String(state.flags["player.name"] ?? b.fields.coc_name ?? "Champion");
  const rows: [string, string][] = [
    ["Name", name],
    ["Race", s(b, "race")],
    ["Gender", g],
    ["Height", `${feetInches(n(b, "tallness"))} (${n(b, "tallness")}")`],
    ["Build", buildDesc(b)],
    ["Femininity", femininityDesc(b)],
    ["Face", `${femininityDesc(b)} ${part(b, "faceType", "face")}`.trim()],
    ["Hair", hairDesc(b)],
    ["Eyes", `${s(b, "eyeColor")} ${s(b, "eyeType") === "human" ? "" : s(b, "eyeType") + " "}eyes`],
    ["Ears", part(b, "earType", "ears") || "human ears"],
    ["Skin", `${s(b, "skinTone")} ${s(b, "skinType") === "plain" ? "skin" : s(b, "skinType")}`],
    ["Horns", s(b, "hornType") === "none" ? "" : `${horns > 1 ? horns + " " : ""}${s(b, "hornType")} horns`],
    ["Wings", part(b, "wingType", "wings")],
    ["Arms", part(b, "armType", "arms") || "human arms"],
    ["Chest", chestDesc(b)],
    ["Nipples", nippleDesc(b)],
    ["Hips", hipDesc(b)],
    ["Butt", `${state.body.fields.coc_analVirgin === false ? "" : "virgin "}${buttDesc(b)}`.trim()],
    ["Lower body", s(b, "lowerBody") === "human" ? "human legs" : `${s(b, "lowerBody")} lower body`],
    ["Tail", s(b, "tailType") === "none" ? "" : `${tails > 1 ? tails + " " : ""}${s(b, "tailType")} tail${tails > 1 ? "s" : ""}`],
    ["Genitals", genitalDesc(b)],
    ["Corruption", String(state.stats.cor)],
    ["Strength", String(state.stats.str)],
    ["Toughness", String(state.stats.tou)],
    ["Speed", String(state.stats.spe)],
    ["Smarts", String(state.stats.inte)],
    ["Libido", String(state.stats.lib)],
    ["Sensitivity", String(state.stats.sens)],
    ["Wearing", s(b, "armorName")],
    ["Wielding", s(b, "weaponName")],
    ["Data", `${flagTableSize()} kFLAGS · ${itemTableSize()} items in packet`],
  ];
  return rows.filter(([, v]) => v.trim() !== "");
}
