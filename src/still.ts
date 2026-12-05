/**
 * Dual-layer scene stills for the Location panel.
 *
 * Layer 1: location background (scenery only).
 * Layer 2: character on transparent background (Anima txt2img + RemBG).
 *
 * Default stack is Anima (UNET + CLIP + VAE + LoRA). Pony CheckpointLoaderSimple
 * remains available via settings.stack = "pony".
 *
 * ComfyUI must allow the page's origin:
 *   python main.py --enable-cors-header "*"
 * RemBG needs ComfyUI_essentials (`RemBGSession+`, `ImageRemoveBackground+`).
 *
 * Settings live in localStorage under "stillSettings".
 */
import type { GameState } from "./types";
import { field, genderWord } from "./scenes/descriptors";

export type StillStack = "anima" | "pony";
export type StillLayer = "location" | "character";

export interface StillSettings {
  endpoint: string;
  stack: StillStack;
  /** Pony checkpoint (stack=pony). */
  checkpoint: string;
  /** Anima UNET / CLIP / VAE / LoRA names. */
  animaUnet: string;
  animaClip: string;
  animaVae: string;
  animaLora: string;
  animaLoraStrength: number;
  rembgNode: string;
  rembgSessionNode: string;
  rembgModel: string;
  width: number;
  height: number;
  steps: number;
  cfg: number;
  sampler: string;
  scheduler: string;
  prefix: string;
  style: string;
  negative: string;
  locationNegative: string;
}

/** Comfy CLIPLoader `type` for Anima's Qwen text encoder (not stable_diffusion). */
export const ANIMA_CLIP_TYPE = "qwen_image";

export const DEFAULT_STILL: StillSettings = {
  endpoint: "http://127.0.0.1:8188",
  stack: "anima",
  checkpoint: "Pony 2026\\ponyDiffusionV6XL_v6StartWithThisOne.safetensors",
  animaUnet: "unholyDesireMixDarkSerenity_v20Anima2b.safetensors",
  animaClip: "qwen_3_06b_base.safetensors",
  animaVae: "qwen_image_vae.safetensors",
  animaLora: "Anima\\Style\\aziib pixel style anima.safetensors",
  animaLoraStrength: 0.85,
  rembgNode: "ImageRemoveBackground+",
  rembgSessionNode: "RemBGSession+",
  rembgModel: "isnet-anime: anime illustrations",
  width: 768,
  height: 1344,
  steps: 30,
  cfg: 4.5,
  sampler: "euler_ancestral",
  scheduler: "normal",
  prefix: "masterpiece, best quality, aziib pixel style, pixel art, crisp pixel clusters, limited palette",
  style: "pixel art, flat colors, clean lineart",
  negative:
    "worst quality, low quality, child, loli, shota, teen, young, underage, petite child, " +
    "lowres, bad anatomy, bad hands, extra limbs, extra fingers, deformed, blurry, watermark, text, signature",
  locationNegative:
    "worst quality, low quality, 1girl, 1boy, person, people, human, character, face, portrait, " +
    "child, loli, shota, teen, young, underage, watermark, text, signature",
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

function bandTag(v: number, bands: [number, string][], last: string): string {
  for (const [max, tag] of bands) if (v < max) return tag;
  return last;
}

/** Tags describing the player (adult tags always included). */
export function playerTags(state: GameState): string[] {
  const b = state.body;
  const num = (k: string) => Number(field(b, k)) || 0;
  const str = (k: string) => String(field(b, k));
  const g = genderWord(b);
  const fem = num("femininity");
  const tags: string[] = [];
  const girl = g === "female" || g === "herm" || (g === "genderless" && fem >= 50);
  tags.push(girl ? "1girl" : "1boy", g === "herm" ? "futanari" : "", "solo", "adult", girl ? "mature female" : "mature male");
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
  if (str("lowerBody") !== "human") tags.push(str("lowerBody") === "naga" ? "lamia, snake tail" : str("lowerBody") === "taur" ? "centaur" : `${str("lowerBody")} legs`);
  if (g !== "male" || b.breastRows.some((r) => r > 0)) tags.push(CUP_TAG(Math.max(0, ...b.breastRows)));
  const hips = num("hips");
  if (hips >= 10) tags.push("wide hips");
  if (num("butt") >= 10) tags.push("large ass");
  const naked = Boolean(b.fields.coc_naked);
  if (naked) {
    tags.push("nude");
    if (b.genital1.kind === "cock" || b.genital2.kind === "cock") tags.push("penis", ...(num("balls") > 0 ? ["testicles"] : []));
    if (b.genital1.kind === "cunt" || b.genital2.kind === "cunt") tags.push("pussy");
  } else {
    tags.push(str("armorName"));
  }
  return tags.filter((t) => t && t.trim());
}

export interface StillPrompt {
  positive: string;
  negative: string;
}

/** Scenery-only prompt for the location background layer. */
export function locationPrompt(location: string, settings: StillSettings = loadStillSettings()): StillPrompt {
  const place = LOCATION_TAGS[location.toLowerCase()] ?? location;
  const parts = [settings.prefix, "no humans, empty scene, environment, scenery, wide shot", place, settings.style];
  return { positive: parts.filter(Boolean).join(", "), negative: settings.locationNegative };
}

/** Character-only prompt (white/simple bg) for the RemBG overlay layer. */
export function characterPrompt(state: GameState, settings: StillSettings = loadStillSettings()): StillPrompt {
  const parts = [settings.prefix, ...playerTags(state)];
  const other = state.battle?.enemyName ?? (state.scene ? String(state.flags["monster.name"] ?? state.scene.npc ?? "") : "");
  if (other) parts.push(`with ${other}`, state.battle ? "fighting stance, battle" : "");
  parts.push("full body", "standing", "(white background:1.3)", "simple background", settings.style);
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
 * UNET (no embedded CLIP). Loading these via the Pony graph yields CLIP=None
 * on CLIPTextEncode (the failure on prompt 75fbee8d…).
 */
export function isUnetOnlyCheckpoint(ckpt: string, st: StillSettings = DEFAULT_STILL): boolean {
  const b = baseName(ckpt).toLowerCase();
  const animaUnet = baseName(st.animaUnet).toLowerCase();
  if (b === animaUnet) return true;
  // Common Anima diffusion dumps that show up under models/checkpoints/Anima/.
  if (/anima2b|unholydesiremixdarkserenity/i.test(b)) return true;
  if (/^anima[\\/]/i.test(ckpt) && /anima2b|unholydesire/i.test(b)) return true;
  return false;
}

/** Stack actually used for the graph (Pony + UNET-only ckpt → Anima). */
export function resolveStillStack(st: StillSettings): StillStack {
  if (st.stack === "pony" && isUnetOnlyCheckpoint(st.checkpoint, st)) return "anima";
  return st.stack;
}

function ponyGraph(p: StillPrompt, st: StillSettings, seed: number, rembg: boolean): Record<string, unknown> {
  const g: Record<string, unknown> = {
    "4": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: st.checkpoint } },
    "5": { class_type: "EmptyLatentImage", inputs: { width: st.width, height: st.height, batch_size: 1 } },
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
  else g["9"] = { class_type: "SaveImage", inputs: { filename_prefix: "coc_still_loc", images: ["8", 0] } };
  return g;
}

function animaGraph(p: StillPrompt, st: StillSettings, seed: number, rembg: boolean): Record<string, unknown> {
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
    "5": { class_type: "EmptyLatentImage", inputs: { width: st.width, height: st.height, batch_size: 1 } },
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

/** RemBG session → remove bg → invert mask → JoinImageWithAlpha → SaveImage. */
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

/** Build the Comfy API graph for a layer. Character layer always includes RemBG. */
export function comfyWorkflow(
  p: StillPrompt,
  st: StillSettings,
  seed: number,
  layer: StillLayer = "location",
): Record<string, unknown> {
  const rembg = layer === "character";
  const stack = resolveStillStack(st);
  return stack === "pony" ? ponyGraph(p, st, seed, rembg) : animaGraph(p, st, seed, rembg);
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

/** Keep the saved checkpoint if ComfyUI has it, else prefer a Pony model, else the first one. */
export function pickCheckpoint(saved: string, available: string[]): string {
  const usable = available.filter((a) => !isUnetOnlyCheckpoint(a));
  const pool = usable.length ? usable : available;
  if (pool.includes(saved) && !isUnetOnlyCheckpoint(saved)) return saved;
  const base = (x: string) => x.split(/[\\/]/).pop()!.toLowerCase();
  return (
    pool.find((a) => base(a) === base(saved) && !isUnetOnlyCheckpoint(a)) ??
    pool.find((a) => /ponydiffusion/i.test(a)) ??
    pool.find((a) => /pony/i.test(a)) ??
    pool[0] ??
    saved
  );
}

function rembgHint(st: StillSettings): string {
  return `RemBG failed — install ComfyUI_essentials (nodes ${st.rembgSessionNode} / ${st.rembgNode}) and the rembg Python package.`;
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
  if (st.stack === "pony" && stack === "anima") {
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
    if (layer === "character" && /rembg|ImageRemoveBackground|RemBGSession/i.test(msg)) {
      throw new Error(rembgHint(st));
    }
    if (/clip input is invalid|does not contain a valid clip/i.test(msg)) {
      throw new Error(
        `ComfyUI CLIP is missing. Pony needs a full SDXL checkpoint (not an Anima UNET). Or set Stack to Anima. (${msg.slice(0, 180)})`,
      );
    }
    throw new Error(`ComfyUI refused the job (${res.status}): ${msg}`);
  }
  const { prompt_id } = (await res.json()) as { prompt_id: string };
  onStatus(layer === "character" ? "character queued…" : "location queued…");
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
      if (layer === "character" && /rembg|ImageRemoveBackground|RemBGSession/i.test(blob)) {
        throw new Error(rembgHint(st));
      }
      if (/clip input is invalid|does not contain a valid clip/i.test(blob)) {
        throw new Error(
          "ComfyUI CLIP is None. Use Stack=Anima for Anima models, or pick a full Pony SDXL checkpoint (not Anima\\…UNET).",
        );
      }
      throw new Error(`ComfyUI job failed: ${blob || "unknown error"}`);
    }
    const img = job?.outputs && Object.values(job.outputs).flatMap((o) => o.images ?? [])[0];
    if (img) {
      const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder, type: img.type });
      return `${base}/view?${q}`;
    }
    onStatus(`${layer === "character" ? "character" : "location"}… ${i + 1}s`);
  }
  throw new Error("ComfyUI took longer than 10 minutes.");
}
