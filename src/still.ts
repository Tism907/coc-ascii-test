/**
 * Dual-layer scene stills for the Location panel.
 *
 * Default stack: NovaPixel IL v3 (Illustrious checkpoint).
 * Character 832×1216, location 1024×1024. Anima uses Qwen-Image buckets.
 * Character layers use a chroma-key background (green, or magenta when the
 * character is green-coded) and an offline post chain — not runtime RemBG.
 * RemBG remains available only for old assets (`useRembg: true`).
 *
 * Alternate stack: Anima + aziib pixel LoRA @ 0.85 (`stack: "anima"`).
 * Pony CheckpointLoaderSimple remains via `stack: "pony"`.
 *
 * ComfyUI must allow the page's origin:
 *   python main.py --enable-cors-header "*"
 *
 * Settings live in localStorage under "stillSettings".
 */
import type { GameState } from "./types";
import { cupName, field, genderWord } from "./scenes/descriptors";
import {
  chromaBackgroundTags,
  resolveChromaBg,
  type ChromaBg,
} from "./sprite-pipeline";

export type StillStack = "novapixel" | "anima" | "pony";
export type StillLayer = "location" | "character";

export interface StillSettings {
  endpoint: string;
  stack: StillStack;
  /** Illustrious / Pony checkpoint (stack=novapixel|pony). */
  checkpoint: string;
  /** Anima UNET / CLIP / VAE / LoRA names (stack=anima alternate). */
  animaUnet: string;
  animaClip: string;
  animaVae: string;
  animaLora: string;
  animaLoraStrength: number;
  /** Legacy RemBG for old assets only. Default off for new chroma-key pipeline. */
  useRembg: boolean;
  rembgNode: string;
  rembgSessionNode: string;
  rembgModel: string;
  steps: number;
  cfg: number;
  sampler: string;
  scheduler: string;
  /** Illustrious / NovaPixel booru prefix (not Anima). */
  prefix: string;
  /** Anima-only style prefix used when stack=anima. */
  animaPrefix: string;
  style: string;
  negative: string;
  locationNegative: string;
  /** Default chroma key for character prompts. */
  chromaBg: ChromaBg;
}

/** Comfy CLIPLoader `type` for Anima's Qwen text encoder (not stable_diffusion). */
export const ANIMA_CLIP_TYPE = "qwen_image";

/** Default still model: NovaPixel IL v3. */
export const NOVAPIXEL_CHECKPOINT = "NovaPixelILV3.safetensors";

/** Illustrious-style booru prefix (NovaPixel). Not the Anima/aziib prefix. */
export const NOVAPIXEL_PREFIX =
  "masterpiece, best quality, amazing quality, pixel art, crisp pixels, limited palette, flat colors";

export const ANIMA_PREFIX =
  "masterpiece, best quality, aziib pixel style, pixel art, crisp pixel clusters, limited palette";

export const DEFAULT_STILL: StillSettings = {
  endpoint: "http://127.0.0.1:8188",
  stack: "novapixel",
  checkpoint: NOVAPIXEL_CHECKPOINT,
  animaUnet: "unholyDesireMixDarkSerenity_v20Anima2b.safetensors",
  animaClip: "qwen_3_06b_base.safetensors",
  animaVae: "qwen_image_vae.safetensors",
  animaLora: "Anima\\Style\\aziib pixel style anima.safetensors",
  animaLoraStrength: 0.85,
  useRembg: false,
  rembgNode: "ImageRemoveBackground+",
  rembgSessionNode: "RemBGSession+",
  rembgModel: "isnet-anime: anime illustrations",
  steps: 28,
  cfg: 6.5,
  sampler: "euler_ancestral",
  scheduler: "normal",
  prefix: NOVAPIXEL_PREFIX,
  animaPrefix: ANIMA_PREFIX,
  style: "pixel art, flat colors, clean lineart",
  negative:
    "worst quality, low quality, child, loli, shota, teen, young, underage, petite child, " +
    "lowres, bad anatomy, bad hands, extra limbs, extra fingers, deformed, blurry, watermark, text, signature",
  locationNegative:
    "worst quality, low quality, 1girl, 1boy, person, people, human, character, face, portrait, " +
    "child, loli, shota, teen, young, underage, watermark, text, signature",
  chromaBg: "green",
};

const KEY = "stillSettings";
export function loadStillSettings(): StillSettings {
  try {
    return { ...DEFAULT_STILL, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<StillSettings>) };
  } catch {
    return { ...DEFAULT_STILL };
  }
}
export function saveStillSettings(s: StillSettings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: settings last for this page only */
  }
}

/** Active positive prefix for the current stack. */
export function stillPrefix(settings: StillSettings = DEFAULT_STILL): string {
  return settings.stack === "anima" ? settings.animaPrefix : settings.prefix;
}

/** Booru-style tags for each place. Add a row when an area is wired in. */
export const LOCATION_TAGS: Record<string, string> = {
  camp: "campsite, campfire, bedroll, wasteland, glowing portal in background, dusk",
  forest: "dense forest, tall trees, dappled light",
  lake: "lakeshore, calm water, reeds",
  desert: "desert, sand dunes, harsh sun",
  mountain: "rocky mountain path, cliffs",
  plains: "open plains, tall grass, wide sky",
  swamp: "swamp, murky water, hanging moss",
  bog: "bog, mist, twisted trees",
  teladre: "walled desert city street, market stalls",
  bazaar: "night bazaar, lanterns, tents",
  wilds: "open wasteland, scrub brush, distant hills",
};

const CUP_TAG = (r: number) =>
  r <= 0 ? "flat chest" : r <= 2 ? "small breasts" : r <= 4 ? "medium breasts" : r <= 9 ? "large breasts" : r <= 19 ? "huge breasts" : "gigantic breasts";

/** Booru noun for a non-human Cock.type. HUMAN is just "penis". */
const COCK_TYPE_TAG: Record<string, string> = {
  HORSE: "horse penis",
  DOG: "canine penis",
  WOLF: "canine penis",
  FOX: "canine penis",
  CAT: "feline penis",
  LIZARD: "reptilian penis",
  DRAGON: "dragon penis",
  DEMON: "demon penis",
  TENTACLE: "tentacles",
  ANEMONE: "tentacles",
  KANGAROO: "kangaroo penis",
  BEE: "bee penis",
  PIG: "pig penis",
  AVIAN: "avian penis",
  RHINO: "rhino penis",
};

function cockSizeTag(length: number): string {
  if (length < 4) return "small penis";
  if (length < 8) return "penis";
  if (length < 12) return "large penis";
  if (length < 18) return "huge penis";
  return "hyper penis";
}

function cockTypeTag(type: string): string {
  const key = type.toUpperCase();
  if (!key || key === "HUMAN") return "";
  return COCK_TYPE_TAG[key] ?? `${type.toLowerCase()} penis`;
}

function bandTag(v: number, bands: [number, string][], last: string): string {
  for (const [max, tag] of bands) if (v < max) return tag;
  return last;
}

/** Cup ratings. Typed breast rows win when they are set; otherwise the numeric mirror. */
function chestRatings(b: GameState["body"]): number[] {
  const typed = b.breasts?.length ? b.breasts.map((r) => r.rating) : [];
  const mirror = b.breastRows.length ? b.breastRows : [0];
  const typedMax = typed.length ? Math.max(...typed) : 0;
  return typedMax > 0 ? typed : mirror;
}

/** Tags describing the player (numeric adult age tags always included). */
export function playerTags(state: GameState): string[] {
  const b = state.body;
  const num = (k: string) => Number(field(b, k)) || 0;
  const str = (k: string) => String(field(b, k));
  const g = genderWord(b);
  const fem = num("femininity");
  const tags: string[] = [];
  const girl = g === "female" || g === "herm" || (g === "genderless" && fem >= 50);
  tags.push(
    girl ? "1girl" : "1boy",
    g === "herm" ? "futanari" : "",
    "solo",
    "adult",
    "25 years old",
    girl ? "mature female" : "mature male",
  );
  if (g === "male" && fem >= 70) tags.push("otoko no ko, feminine");
  if (g === "female" && fem < 30) tags.push("tomboy");
  tags.push(str("race") === "human" ? "human" : `${str("race")} girl`.replace(" girl", g === "male" ? " boy" : " girl"));
  tags.push(bandTag(num("tallness"), [[60, "short"], [76, ""], [96, "tall"]], "giant").trim());
  tags.push(bandTag(num("tone"), [[30, "soft body"], [70, ""]], "muscular").trim());
  tags.push(bandTag(num("thickness"), [[30, "slim"], [70, ""]], "thick thighs, plump").trim());
  const hl = num("hairLength");
  tags.push(`${str("hairColor")} hair`, hl <= 0 ? "bald" : hl < 3 ? "very short hair" : hl < 10 ? "medium hair" : hl < 26 ? "long hair" : "very long hair");
  tags.push(`${str("eyeColor")} eyes`);
  if (str("skinTone") !== "light") tags.push(`${str("skinTone")} skin`);
  if (str("skinType") !== "plain") tags.push(str("skinType"));
  if (str("earType") !== "human") tags.push(`${str("earType")} ears`);
  if (str("hornType") !== "none") tags.push(`${str("hornType")} horns`);
  if (str("wingType") !== "none") tags.push(`${str("wingType")} wings`);
  if (str("tailType") !== "none") tags.push(num("tailCount") > 1 ? `multiple tails, ${str("tailType")} tail` : `${str("tailType")} tail`);
  const lower = str("lowerBody");
  if (lower !== "human") tags.push(lower === "naga" ? "lamia, snake tail" : lower === "taur" ? "centaur" : `${lower} legs`);
  const ratings = chestRatings(b);
  const topCup = Math.max(0, ...ratings);
  if (g !== "male" || topCup > 0) {
    tags.push(CUP_TAG(topCup));
    if (topCup > 0) tags.push(`${cupName(topCup)} breasts`);
  }
  if (ratings.length > 1 && topCup > 0) tags.push("multiple breast rows");
  if (b.breasts?.some((r) => r.lactation > 0)) tags.push("lactating");
  if (b.nipples?.type === "lipple") tags.push("lipples");
  else if (b.nipples?.type === "nunt") tags.push("nunts");
  const hips = num("hips");
  if (hips >= 10) tags.push("wide hips");
  if (num("butt") >= 10) tags.push("large ass");
  const cor = state.stats.cor;
  if (cor >= 80) tags.push("heavily corrupted");
  else if (cor >= 40) tags.push("corrupted");
  const hasCock = b.genital1.kind === "cock" || b.genital2.kind === "cock";
  const hasCunt = b.genital1.kind === "cunt" || b.genital2.kind === "cunt";
  if (hasCock) {
    const cocks = b.cocks.length ? b.cocks : [];
    if (cocks.length === 0) tags.push("penis");
    for (const c of cocks) {
      tags.push(cockSizeTag(c.length));
      const kind = cockTypeTag(c.type);
      if (kind) tags.push(kind);
      if (c.knot) tags.push("knotted");
    }
    if (cocks.length > 1) tags.push("multiple penises");
    if (num("balls") > 0) {
      const ballSize = num("ballSize") || 1;
      tags.push(ballSize >= 5 ? "huge testicles" : ballSize >= 3 ? "large testicles" : "testicles");
    }
  }
  if (hasCunt) {
    const virgin = b.vaginas.length ? b.vaginas.every((v) => v.virgin) : (b.genital1.kind === "cunt" ? b.genital1.virgin : b.genital2.virgin);
    if (virgin) tags.push("virgin");
    tags.push("pussy");
  }
  let odd = 0;
  if (hasCock && b.cocks.some((c) => c.type && c.type.toUpperCase() !== "HUMAN")) odd += 1;
  if (lower !== "human") odd += 1;
  if (str("hornType") !== "none") odd += 1;
  if (str("wingType") !== "none") odd += 1;
  if (ratings.length > 1 && topCup > 0) odd += 1;
  if (odd >= 3) tags.push("monstrous body");
  return tags.filter((t) => t && t.trim());
}

export interface StillPrompt {
  positive: string;
  negative: string;
}

export interface CharacterPromptOpts {
  /** Per-character chroma bg override (`appearance.bg`). */
  bg?: ChromaBg | string | null;
  /** True when the figure itself is green-coded → force magenta key. */
  greenCoded?: boolean;
}

/** Scenery-only prompt for the location background layer. Canvas from settings. */
export function locationPrompt(location: string, settings: StillSettings = loadStillSettings()): StillPrompt {
  const place = LOCATION_TAGS[location.toLowerCase()] ?? location;
  const parts = [stillPrefix(settings), "no humans, empty scene, environment, scenery, wide shot", place, settings.style];
  return { positive: parts.filter(Boolean).join(", "), negative: settings.locationNegative };
}

/** Character-only prompt with chroma-key bg for the offline post chain. */
export function characterPrompt(
  state: GameState,
  settings: StillSettings = loadStillSettings(),
  opts: CharacterPromptOpts = {},
): StillPrompt {
  const parts = [stillPrefix(settings), ...playerTags(state), "nude", "genitals visible"];
  const other = state.battle?.enemyName ?? (state.scene ? String(state.flags["monster.name"] ?? state.scene.npc ?? "") : "");
  if (other) parts.push(`with ${other}`, state.battle ? "fighting stance, battle" : "");
  const bg = resolveChromaBg({
    bg: opts.bg,
    greenCoded: opts.greenCoded,
    fallback: settings.chromaBg,
  });
  parts.push("full body", "standing", ...chromaBackgroundTags(bg), settings.style);
  return { positive: parts.filter(Boolean).join(", "), negative: settings.negative };
}

/** Combined prompt (legacy / copy helper). Prefer locationPrompt + characterPrompt. */
export function stillPrompt(state: GameState, location: string, settings: StillSettings = loadStillSettings()): StillPrompt {
  const loc = locationPrompt(location, settings);
  const ch = characterPrompt(state, settings);
  return {
    positive: `${ch.positive}, ${LOCATION_TAGS[location.toLowerCase()] ?? location}`,
    negative: `${ch.negative}, ${loc.negative}`,
  };
}

function baseName(path: string): string {
  return path.split(/[\\/]/).pop() ?? path;
}

/**
 * True when a CheckpointLoaderSimple pick is actually an Anima / Qwen diffusion
 * UNET (no embedded CLIP). Loading these via the Pony/NovaPixel graph yields CLIP=None.
 */
export function isUnetOnlyCheckpoint(ckpt: string, st: StillSettings = DEFAULT_STILL): boolean {
  const b = baseName(ckpt).toLowerCase();
  const animaUnet = baseName(st.animaUnet).toLowerCase();
  if (b === animaUnet) return true;
  if (/anima2b|unholydesiremixdarkserenity/i.test(b)) return true;
  if (/^anima[\\/]/i.test(ckpt) && /anima2b|unholydesire/i.test(b)) return true;
  return false;
}

/**
 * Latent size for a layer. Illustrious / Pony stay on the SDXL 64-grid near 1MP.
 * Anima uses the Qwen-Image buckets (divisible by 16, not the SDXL grid).
 */
export function stillGenSize(st: StillSettings, layer: StillLayer): { w: number; h: number } {
  if (resolveStillStack(st) === "anima") {
    return layer === "character" ? { w: 928, h: 1664 } : { w: 1328, h: 1328 };
  }
  return layer === "character" ? { w: 832, h: 1216 } : { w: 1024, h: 1024 };
}

/** Stack actually used for the graph (Pony/NovaPixel + UNET-only ckpt → Anima). */
export function resolveStillStack(st: StillSettings): StillStack {
  if ((st.stack === "pony" || st.stack === "novapixel") && isUnetOnlyCheckpoint(st.checkpoint, st)) return "anima";
  return st.stack;
}

function checkpointGraph(
  p: StillPrompt,
  st: StillSettings,
  seed: number,
  rembg: boolean,
  prefix: string,
  size: { w: number; h: number },
): Record<string, unknown> {
  const g: Record<string, unknown> = {
    "4": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: st.checkpoint } },
    "5": { class_type: "EmptyLatentImage", inputs: { width: size.w, height: size.h, batch_size: 1 } },
    "6": { class_type: "CLIPTextEncode", inputs: { text: p.positive, clip: ["4", 1] } },
    "7": { class_type: "CLIPTextEncode", inputs: { text: p.negative, clip: ["4", 1] } },
    "3": {
      class_type: "KSampler",
      inputs: {
        seed, steps: st.steps, cfg: st.cfg, sampler_name: st.sampler, scheduler: st.scheduler, denoise: 1,
        model: ["4", 0], positive: ["6", 0], negative: ["7", 0], latent_image: ["5", 0],
      },
    },
    "8": { class_type: "VAEDecode", inputs: { samples: ["3", 0], vae: ["4", 2] } },
  };
  if (rembg) attachRembg(g, "8", st);
  else g["9"] = { class_type: "SaveImage", inputs: { filename_prefix: prefix, images: ["8", 0] } };
  return g;
}

function animaGraph(
  p: StillPrompt,
  st: StillSettings,
  seed: number,
  rembg: boolean,
  size: { w: number; h: number },
): Record<string, unknown> {
  // Qwen/Anima: separate UNET + CLIP(type=qwen_image) + VAE. LoraLoader clip out → encode.
  const g: Record<string, unknown> = {
    "1": { class_type: "UNETLoader", inputs: { unet_name: st.animaUnet, weight_dtype: "default" } },
    "2": { class_type: "CLIPLoader", inputs: { clip_name: st.animaClip, type: ANIMA_CLIP_TYPE } },
    "11": { class_type: "VAELoader", inputs: { vae_name: st.animaVae } },
    "10": {
      class_type: "LoraLoader",
      inputs: {
        model: ["1", 0], clip: ["2", 0], lora_name: st.animaLora,
        strength_model: st.animaLoraStrength, strength_clip: st.animaLoraStrength,
      },
    },
    "6": { class_type: "CLIPTextEncode", inputs: { clip: ["10", 1], text: p.positive } },
    "7": { class_type: "CLIPTextEncode", inputs: { clip: ["10", 1], text: p.negative } },
    "5": { class_type: "EmptyLatentImage", inputs: { width: size.w, height: size.h, batch_size: 1 } },
    "3": {
      class_type: "KSampler",
      inputs: {
        seed, steps: st.steps, cfg: st.cfg, sampler_name: st.sampler, scheduler: st.scheduler, denoise: 1,
        model: ["10", 0], positive: ["6", 0], negative: ["7", 0], latent_image: ["5", 0],
      },
    },
    "8": { class_type: "VAEDecode", inputs: { samples: ["3", 0], vae: ["11", 0] } },
  };
  if (rembg) attachRembg(g, "8", st);
  else g["9"] = { class_type: "SaveImage", inputs: { filename_prefix: "coc_still_loc", images: ["8", 0] } };
  return g;
}

/** RemBG session → remove bg → invert mask → JoinImageWithAlpha → SaveImage (legacy only). */
function attachRembg(g: Record<string, unknown>, imageNode: string, st: StillSettings): void {
  g["20"] = {
    class_type: st.rembgSessionNode,
    inputs: { model: st.rembgModel, providers: "CUDA" },
  };
  g["21"] = {
    class_type: st.rembgNode,
    inputs: { rembg_session: ["20", 0], image: [imageNode, 0] },
  };
  // ImageRemoveBackground+ mask: 1 = opaque. JoinImageWithAlpha expects inverted Comfy masks.
  g["22"] = { class_type: "InvertMask", inputs: { mask: ["21", 1] } };
  g["23"] = { class_type: "JoinImageWithAlpha", inputs: { image: ["21", 0], alpha: ["22", 0] } };
  g["9"] = { class_type: "SaveImage", inputs: { filename_prefix: "coc_still_char", images: ["23", 0] } };
}

/** Build the Comfy API graph for a layer. RemBG only when useRembg (old assets). */
export function comfyWorkflow(
  p: StillPrompt,
  st: StillSettings,
  seed: number,
  layer: StillLayer = "location",
): Record<string, unknown> {
  const rembg = layer === "character" && st.useRembg;
  const stack = resolveStillStack(st);
  const size = stillGenSize(st, layer);
  if (stack === "anima") return animaGraph(p, st, seed, rembg, size);
  const prefix = layer === "character" ? "coc_still_char" : "coc_still_loc";
  return checkpointGraph(p, st, seed, rembg, prefix, size);
}

/** Image checkpoints ComfyUI has (audio / 3D / UNET-only Anima dumps filtered out). */
export async function listCheckpoints(endpoint: string): Promise<string[]> {
  const base = endpoint.replace(/\/+$/, "");
  const r = await fetch(`${base}/object_info/CheckpointLoaderSimple`);
  if (!r.ok) throw new Error(`ComfyUI object_info failed (${r.status})`);
  const j = (await r.json()) as { CheckpointLoaderSimple?: { input?: { required?: { ckpt_name?: [string[]] } } } };
  const all = j.CheckpointLoaderSimple?.input?.required?.ckpt_name?.[0] ?? [];
  return all.filter((n) => !/^audio[\\/]|hunyuan/i.test(n) && !isUnetOnlyCheckpoint(n));
}

/** Keep the saved checkpoint if ComfyUI has it, else prefer NovaPixel, else Pony, else first. */
export function pickCheckpoint(saved: string, available: string[]): string {
  const usable = available.filter((a) => !isUnetOnlyCheckpoint(a));
  const pool = usable.length ? usable : available;
  if (pool.includes(saved) && !isUnetOnlyCheckpoint(saved)) return saved;
  const base = (x: string) => x.split(/[\\/]/).pop()!.toLowerCase();
  return (
    pool.find((a) => base(a) === base(saved) && !isUnetOnlyCheckpoint(a)) ??
    pool.find((a) => /novapixelilv3|novapixel/i.test(a)) ??
    pool.find((a) => /ponydiffusion/i.test(a)) ??
    pool.find((a) => /pony/i.test(a)) ??
    pool[0] ??
    saved
  );
}

function rembgHint(st: StillSettings): string {
  return `RemBG failed — install ComfyUI_essentials (nodes ${st.rembgSessionNode} / ${st.rembgNode}) and the rembg Python package. New assets use chroma-key post (tools/process_character_sprite.py); set useRembg only for old RemBG assets.`;
}

/** Queue the prompt, wait for it, return the image URL. Throws with a readable message. */
export async function renderStill(
  p: StillPrompt,
  st: StillSettings,
  onStatus: (s: string) => void = () => {},
  layer: StillLayer = "location",
): Promise<string> {
  const base = st.endpoint.replace(/\/+$/, "");
  const seed = Math.floor(Math.random() * 2 ** 32);
  const stack = resolveStillStack(st);
  const size = stillGenSize(st, layer);
  const label = `${layer} ${size.w}×${size.h}`;
  if ((st.stack === "pony" || st.stack === "novapixel") && stack === "anima") {
    onStatus("checkpoint is Anima UNET-only — using Anima stack (CLIP+VAE)…");
  }
  const workflow = comfyWorkflow(p, st, seed, layer);
  let res: Response;
  try {
    res = await fetch(`${base}/prompt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: workflow, client_id: "coc-ascii" }),
    });
  } catch {
    throw new Error(`Can't reach ComfyUI at ${base}. Is it running with --enable-cors-header "*"?`);
  }
  if (!res.ok) {
    const body = await res.text();
    let msg = body.slice(0, 300);
    try {
      const j = JSON.parse(body) as { error?: { message?: string }; node_errors?: Record<string, { errors?: { details?: string }[] }> };
      const details = Object.values(j.node_errors ?? {}).flatMap((n) => (n.errors ?? []).map((e) => e.details ?? "")).filter(Boolean);
      msg = [j.error?.message, ...details].filter(Boolean).join(" — ").slice(0, 300);
    } catch {
      /* not JSON */
    }
    if (layer === "character" && st.useRembg && /rembg|ImageRemoveBackground|RemBGSession/i.test(msg)) {
      throw new Error(rembgHint(st));
    }
    if (/clip input is invalid|does not contain a valid clip/i.test(msg)) {
      throw new Error(
        `ComfyUI CLIP is missing. NovaPixel/Pony need a full checkpoint (not an Anima UNET). Or set Stack to Anima. (${msg.slice(0, 180)})`,
      );
    }
    throw new Error(`ComfyUI refused the job (${res.status}): ${msg}`);
  }
  const { prompt_id } = (await res.json()) as { prompt_id: string };
  onStatus(`${label} queued…`);
  for (let i = 0; i < 600; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const h = (await (await fetch(`${base}/history/${prompt_id}`)).json()) as Record<
      string,
      {
        status?: { status_str?: string; messages?: unknown[] };
        outputs?: Record<string, { images?: { filename: string; subfolder: string; type: string }[] }>;
      }
    >;
    const job = h[prompt_id];
    if (job?.status?.status_str === "error") {
      const blob = JSON.stringify(job.status.messages ?? []).slice(0, 400);
      if (layer === "character" && st.useRembg && /rembg|ImageRemoveBackground|RemBGSession/i.test(blob)) {
        throw new Error(rembgHint(st));
      }
      if (/clip input is invalid|does not contain a valid clip/i.test(blob)) {
        throw new Error(
          "ComfyUI CLIP is None. Use Stack=Anima for Anima models, or pick NovaPixelILV3 / a full Pony SDXL checkpoint (not Anima\\…UNET).",
        );
      }
      throw new Error(`ComfyUI job failed: ${blob || "unknown error"}`);
    }
    const img = job?.outputs && Object.values(job.outputs).flatMap((o) => o.images ?? [])[0];
    if (img) {
      const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder, type: img.type });
      return `${base}/view?${q}`;
    }
    onStatus(`${label}… ${i + 1}s`);
  }
  throw new Error("ComfyUI took longer than 10 minutes.");
}
