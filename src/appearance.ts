/**
 * Appearance registry. EVERY PC / NPC render (overworld and battle) goes
 * through here. Each entry: id, glyph, color, optional sprite path, optional
 * portrait path.
 *
 * Lookup order for an actor: its own id (e.g. "feral-2"), then its kind id
 * ("pc", "imp", "feral"). The map uses sprite if it loaded, else the glyph.
 * The battle view uses portrait if it loaded, else sprite, else the glyph.
 *
 * Authoring sizes (locked): map sprites are 16x16; battle portraits are
 * 128 px tall (proportional width). The battle view shows portraits at
 * 256 (2x) when the viewport allows, else 128 (1x).
 *
 * Swap at runtime with no code edits:
 *   - edit appearance.json next to the HTML, then press R (or the "Reload look" button)
 *   - "Load JSON..." button (works from file:// double-click too)
 *   - window.setAppearance("imp", { glyph: "I", sprite: "sprites/imp.png", portrait: "sprites/imp-portrait.png" })
 */
import { GLYPH, PALETTE } from "./palette";

export interface AppearanceEntry {
  id: string;
  glyph: string;
  color: string;
  /** 16x16 map icon, path relative to the HTML, e.g. "sprites/imp.png". Empty = glyph on the map. */
  sprite?: string;
  /** 128-px-tall battle portrait (proportional width). Empty = fall back to sprite, then glyph. */
  portrait?: string;
  /** Display name used in the battle view and log. Optional. */
  name?: string;
}

export type AppearancePatch = Partial<Omit<AppearanceEntry, "id">>;

export const APPEARANCE_JSON_PATH = "appearance.json";

function defaults(): AppearanceEntry[] {
  return [
    { id: "pc", glyph: GLYPH.PLAYER, color: PALETTE.PLAYER, sprite: "", portrait: "", name: "You" },
    { id: "imp", glyph: GLYPH.IMP, color: PALETTE.IMP, sprite: "", portrait: "", name: "Imp" },
    { id: "feral", glyph: GLYPH.FERAL, color: PALETTE.FERAL, sprite: "", portrait: "", name: "Feral imp" },
  ];
}

const registry = new Map<string, AppearanceEntry>();
/** sprite path -> load status. A path that failed stays "bad" until it is set again. */
const spriteStatus = new Map<string, "loading" | "ok" | "bad">();
let version = 0;

function resetRegistry(): void {
  registry.clear();
  for (const e of defaults()) registry.set(e.id, e);
}
resetRegistry();

/** Bumps whenever the registry changes. Renderers can use it as a cache key. */
export function appearanceVersion(): number {
  return version;
}

const SAFE_COLOR = /^[#a-zA-Z0-9(),.%\s-]{1,40}$/;

function cleanColor(c: unknown, fallback: string): string {
  return typeof c === "string" && SAFE_COLOR.test(c) ? c : fallback;
}

function cleanGlyph(g: unknown, fallback: string): string {
  if (typeof g !== "string") return fallback;
  const first = Array.from(g.trim())[0];
  return first ?? fallback;
}

function cleanSprite(s: unknown): string {
  return typeof s === "string" ? s.trim() : "";
}

/** Merge a patch into an entry (creating it if new). Returns the stored entry. */
export function setAppearance(id: string, patch: AppearancePatch): AppearanceEntry {
  const prev = registry.get(id);
  const base: AppearanceEntry = prev ?? { id, glyph: "?", color: PALETTE.LOG_DEFAULT, sprite: "", portrait: "" };
  const next: AppearanceEntry = {
    id,
    glyph: patch.glyph !== undefined ? cleanGlyph(patch.glyph, base.glyph) : base.glyph,
    color: patch.color !== undefined ? cleanColor(patch.color, base.color) : base.color,
    sprite: patch.sprite !== undefined ? cleanSprite(patch.sprite) : base.sprite,
    portrait: patch.portrait !== undefined ? cleanSprite(patch.portrait) : base.portrait,
    name: patch.name !== undefined ? String(patch.name) : base.name,
  };
  registry.set(id, next);
  for (const path of [next.sprite, next.portrait]) {
    if (path) {
      spriteStatus.delete(path);
      preloadSprite(path);
    }
  }
  version += 1;
  return next;
}

export function listAppearance(): AppearanceEntry[] {
  return [...registry.values()].map((e) => ({ ...e }));
}

export function resetAppearance(): void {
  resetRegistry();
  spriteStatus.clear();
  version += 1;
  for (const e of registry.values()) {
    if (e.sprite) preloadSprite(e.sprite);
    if (e.portrait) preloadSprite(e.portrait);
  }
}

/** Accepts { entries: [...] }, a bare array, or an { id: {glyph,...} } map. */
export function applyAppearanceJson(data: unknown): number {
  let list: Array<Record<string, unknown>> = [];
  if (Array.isArray(data)) {
    list = data as Array<Record<string, unknown>>;
  } else if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.entries)) {
      list = obj.entries as Array<Record<string, unknown>>;
    } else {
      list = Object.entries(obj)
        .filter(([k, v]) => k !== "version" && v && typeof v === "object")
        .map(([k, v]) => ({ id: k, ...(v as Record<string, unknown>) }));
    }
  }
  let n = 0;
  for (const raw of list) {
    if (!raw || typeof raw.id !== "string" || !raw.id) continue;
    setAppearance(raw.id, {
      glyph: raw.glyph as string | undefined,
      color: raw.color as string | undefined,
      sprite: raw.sprite as string | undefined,
      portrait: raw.portrait as string | undefined,
      name: raw.name as string | undefined,
    });
    n += 1;
  }
  return n;
}

/** Reset to built-in defaults, then apply appearance.json. Fails soft (keeps defaults). */
export async function reloadAppearanceFromJson(): Promise<{ ok: boolean; count: number; error?: string }> {
  try {
    const res = await fetch(`${APPEARANCE_JSON_PATH}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as unknown;
    resetAppearance();
    const count = applyAppearanceJson(data);
    return { ok: true, count };
  } catch (err) {
    return { ok: false, count: 0, error: err instanceof Error ? err.message : String(err) };
  }
}

/** Load pasted/picked JSON text (used by the Load JSON button, works on file://). */
export function loadAppearanceFromText(text: string): { ok: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(text) as unknown;
    resetAppearance();
    return { ok: true, count: applyAppearanceJson(data) };
  } catch (err) {
    return { ok: false, count: 0, error: err instanceof Error ? err.message : String(err) };
  }
}

/** Resolve an actor's look. Tries actorId first, then kindId. Always returns an entry. */
export function getAppearance(actorId: string, kindId: string): AppearanceEntry {
  const hit = registry.get(actorId) ?? registry.get(kindId);
  if (hit) return hit;
  // Stand-in for strip / arbitrary monsters.json kinds.
  if (kindId === "imp") {
    return { id: kindId, glyph: "i", color: PALETTE.IMP, sprite: "", portrait: "", name: "Imp" };
  }
  if (kindId === "feral") {
    return { id: kindId, glyph: "f", color: PALETTE.FERAL, sprite: "", portrait: "", name: "Feral imp" };
  }
  const glyph = (kindId.charAt(0) || "?").toUpperCase();
  return { id: kindId, glyph, color: PALETTE.IMP, sprite: "", portrait: "", name: kindId };
}

export function preloadSprite(path: string): void {
  if (!path || spriteStatus.has(path)) return;
  if (typeof Image === "undefined") return;
  spriteStatus.set(path, "loading");
  const img = new Image();
  img.onload = () => {
    spriteStatus.set(path, "ok");
    version += 1;
  };
  img.onerror = () => {
    spriteStatus.set(path, "bad");
  };
  img.src = path;
}

function usablePath(path: string | undefined): string | null {
  if (!path) return null;
  if (!spriteStatus.has(path)) preloadSprite(path);
  return spriteStatus.get(path) === "ok" ? path : null;
}

/** Map icon path, or null if none is set / it has not loaded / it failed. */
export function usableSprite(entry: AppearanceEntry): string | null {
  return usablePath(entry.sprite);
}

/** Battle image: portrait if loaded, else sprite, else null (caller uses the glyph). */
export function usableBattleImage(entry: AppearanceEntry): string | null {
  return usablePath(entry.portrait) ?? usablePath(entry.sprite);
}

export const PC_KIND_ID = "pc";

interface WindowApi {
  setAppearance?: typeof setAppearance;
  listAppearance?: typeof listAppearance;
  reloadAppearance?: typeof reloadAppearanceFromJson;
  resetAppearance?: typeof resetAppearance;
}

/** Console / test API: window.setAppearance(id, { glyph, color, sprite, portrait, name }). */
export function installAppearanceApi(): void {
  const w = window as unknown as WindowApi;
  w.setAppearance = setAppearance;
  w.listAppearance = listAppearance;
  w.reloadAppearance = reloadAppearanceFromJson;
  w.resetAppearance = resetAppearance;
}
