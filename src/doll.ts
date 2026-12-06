/**
 * Paper-doll compositor. Layers live under public/doll/.
 * The slot hookup is base, bust step (1..16), and a nipple overlay.
 * Mannequin v5 is not in this repo: its sheet and slot names are unnamed,
 * so this doll stays until that path is named.
 * If assets fail to load, callers keep using stills as the visual fallback.
 */
import type { GameState } from "./types";

const BASE_URL = "doll/base_rgba.png";

export function bustStepFromState(state: GameState): number {
  const fromBreasts = state.body.breasts?.map((r) => r.rating) ?? [];
  const rows = fromBreasts.length ? fromBreasts : state.body.breastRows.length ? state.body.breastRows : [0];
  const cup = Math.max(0, ...rows);
  // Map cup rating → ladder step. Flat = 1 (empty overlay). Cap at 16.
  if (cup <= 0) return 1;
  return Math.max(2, Math.min(16, Math.round(cup) + 1));
}

/** Nipple layer key from bust step / nipple length. */
export function nippleLayerKey(state: GameState): "flat" | "c" | "big" | "g" | null {
  const step = bustStepFromState(state);
  if (step <= 1) return null; // flat chest: no nip overlay in proto
  const len = state.body.nipples?.length ?? (Number(state.body.fields.coc_nippleLength) || 0.25);
  if (step <= 4 || len < 0.5) return "c";
  if (step <= 9 || len < 1.5) return "big";
  return "g";
}

export function dollLayerUrls(state: GameState): {
  base: string;
  bust: string;
  nip: string | null;
  step: number;
} {
  const step = bustStepFromState(state);
  const nipKey = nippleLayerKey(state);
  return {
    base: BASE_URL,
    bust: `doll/bust/bust_${String(step).padStart(2, "0")}.png`,
    nip: nipKey ? `doll/nipples/nip_${nipKey}.png` : null,
    step,
  };
}

/** Preload base + current bust (+ nip if any); resolves false if a required image errors. */
export function preloadDollLayers(state: GameState): Promise<boolean> {
  const { base, bust, nip } = dollLayerUrls(state);
  const load = (src: string) =>
    new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  const urls = nip ? [base, bust, nip] : [base, bust];
  return Promise.all(urls.map(load)).then((oks) => oks.every(Boolean));
}
