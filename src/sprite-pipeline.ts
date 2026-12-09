/**
 * Sprite sizes + post-chain helpers.
 *
 * Comfy generates on the checkpoint's own grid (see stillGenSize):
 *   NovaPixel / Pony character 832×1216, location 1024×1024.
 *   Anima character 928×1664, location 1328×1328.
 * Character layers: chroma-key → box-average down to 104×152 and 208×304
 * (exact ÷8 and ÷4 of 832×1216) → snap to the character palette (no dither)
 * → reapply alpha. Location stills box-fit into the panel so the whole
 * place is visible. Map icons stay 16×16. Older 72×128 / 144×256 files
 * still display at their own pixel size. Paper doll is out of scope.
 */

/** Illustrious portrait bucket. 104×152 is ÷8, 208×304 is ÷4. */
export const MASTER_SIZE = { w: 832, h: 1216 } as const;
export const SPRITE_1X = { w: 104, h: 152 } as const;
export const SPRITE_2X = { w: 208, h: 304 } as const;
/** Square place tile. 256×256 is ÷4 of the 1024×1024 location bucket. */
export const LOCATION_STILL = { w: 256, h: 256 } as const;
export const MAP_ICON_SIZE = { w: 16, h: 16 } as const;
/** Location panel heights (multiples of 128). */
export const LOCATION_PANEL_HEIGHTS = [256, 384] as const;

/** Pixel size encoded in a sprite filename, else `fallback`. */
export function spriteSizeFromPath(path: string, fallback: { w: number; h: number }): { w: number; h: number } {
  const known = [SPRITE_1X, SPRITE_2X, { w: 72, h: 128 }, { w: 144, h: 256 }, LOCATION_STILL];
  for (const s of known) {
    if (path.includes(`${s.w}x${s.h}`)) return { w: s.w, h: s.h };
  }
  return fallback;
}

export type ChromaBg = "green" | "magenta";

export const CHROMA_RGB: Record<ChromaBg, readonly [number, number, number]> = {
  green: [0, 255, 0],
  magenta: [255, 0, 255],
};

/** Prompt weight tags for character generation (not RemBG). */
export function chromaBackgroundTags(bg: ChromaBg): string[] {
  const color = bg === "magenta" ? "magenta" : "green";
  return [`(${color} background:1.3)`, "simple background"];
}

/**
 * Per-character bg field. Green-coded characters (skin/body is green) use
 * magenta so the key color is not part of the figure.
 * Explicit `bg` wins; else `greenCoded` → magenta; else fallback/green.
 */
export function resolveChromaBg(opts: {
  bg?: ChromaBg | string | null;
  greenCoded?: boolean;
  fallback?: ChromaBg;
}): ChromaBg {
  const raw = typeof opts.bg === "string" ? opts.bg.trim().toLowerCase() : "";
  if (raw === "magenta" || raw === "green") return raw;
  if (opts.greenCoded) return "magenta";
  return opts.fallback === "magenta" || opts.fallback === "green" ? opts.fallback : "green";
}

export interface PaletteFile {
  id: string;
  colors: string[];
}

export function parseHexColor(hex: string): [number, number, number] | null {
  const h = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function loadPaletteColors(palette: PaletteFile | { colors: string[] }): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (const c of palette.colors) {
    const rgb = parseHexColor(c);
    if (rgb) out.push(rgb);
  }
  return out;
}

/** Squared distance in RGB. */
function dist2(a: [number, number, number], b: [number, number, number]): number {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return dr * dr + dg * dg + db * db;
}

export function nearestPaletteColor(
  rgb: [number, number, number],
  palette: [number, number, number][],
): [number, number, number] {
  if (!palette.length) return rgb;
  let best = palette[0]!;
  let bestD = dist2(rgb, best);
  for (let i = 1; i < palette.length; i++) {
    const p = palette[i]!;
    const d = dist2(rgb, p);
    if (d < bestD) {
      best = p;
      bestD = d;
    }
  }
  return best;
}

export interface RgbaBuffer {
  width: number;
  height: number;
  /** length = width * height * 4 */
  data: Uint8ClampedArray;
}

/** True when pixel is within tolerance of the chroma key (RGB). */
export function isChromaPixel(
  r: number,
  g: number,
  b: number,
  key: readonly [number, number, number],
  tolerance = 48,
): boolean {
  return Math.abs(r - key[0]) <= tolerance && Math.abs(g - key[1]) <= tolerance && Math.abs(b - key[2]) <= tolerance;
}

/** Chroma-key → alpha on a full-size buffer (mutates alpha channel). */
export function chromaKeyToAlpha(buf: RgbaBuffer, bg: ChromaBg, tolerance = 48): void {
  const key = CHROMA_RGB[bg];
  const { data } = buf;
  for (let i = 0; i < data.length; i += 4) {
    if (isChromaPixel(data[i]!, data[i + 1]!, data[i + 2]!, key, tolerance)) {
      data[i + 3] = 0;
    } else if (data[i + 3]! === 0) {
      /* keep existing transparency */
    } else {
      data[i + 3] = 255;
    }
  }
}

function chebyshev(r: number, g: number, b: number, key: readonly [number, number, number]): number {
  return Math.max(Math.abs(r - key[0]), Math.abs(g - key[1]), Math.abs(b - key[2]));
}

/**
 * Cut a flat backdrop that touches the image edge.
 * Generated plates are often a muted color, not pure chroma green, so a fixed
 * key misses them. Samples the border, and flood-fills pixels close to that
 * color. A varied border (a real scene) is left alone.
 * Returns true when any pixel was cleared.
 */
export function keyPlateToAlpha(buf: RgbaBuffer, pad = 16, maxSpread = 40): boolean {
  const { width, height, data } = buf;
  if (width < 2 || height < 2) return false;
  const rs: number[] = [];
  const gs: number[] = [];
  const bs: number[] = [];
  const take = (x: number, y: number) => {
    const i = (y * width + x) * 4;
    if (data[i + 3]! < 16) return;
    rs.push(data[i]!);
    gs.push(data[i + 1]!);
    bs.push(data[i + 2]!);
  };
  for (let x = 0; x < width; x++) {
    take(x, 0);
    take(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    take(0, y);
    take(width - 1, y);
  }
  if (rs.length < 8) return false;
  const median = (arr: number[]) => {
    const s = [...arr].sort((a, b) => a - b);
    return s[s.length >> 1]!;
  };
  const key: [number, number, number] = [median(rs), median(gs), median(bs)];
  let spread = 0;
  for (let i = 0; i < rs.length; i++) {
    const d = chebyshev(rs[i]!, gs[i]!, bs[i]!, key);
    if (d > spread) spread = d;
  }
  if (spread > maxSpread) return false;
  const tol = spread + pad;
  const seen = new Uint8Array(width * height);
  const q = new Int32Array(width * height);
  let qh = 0;
  let qt = 0;
  const tryPush = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const p = y * width + x;
    if (seen[p]) return;
    const i = p * 4;
    if (chebyshev(data[i]!, data[i + 1]!, data[i + 2]!, key) > tol) return;
    seen[p] = 1;
    q[qt++] = p;
  };
  for (let x = 0; x < width; x++) {
    tryPush(x, 0);
    tryPush(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    tryPush(0, y);
    tryPush(width - 1, y);
  }
  const limit = Math.floor(width * height * 0.92);
  if (qt > limit) return false;
  while (qh < qt) {
    const p = q[qh++]!;
    const x = p % width;
    const y = (p - x) / width;
    data[p * 4 + 3] = 0;
    tryPush(x - 1, y);
    tryPush(x + 1, y);
    tryPush(x, y - 1);
    tryPush(x, y + 1);
    if (qt > limit) {
      for (let i = 0; i < qh; i++) data[q[i]! * 4 + 3] = 255;
      return false;
    }
  }
  return qt > 0;
}

/**
 * Area-average resize. Transparent pixels are skipped so a keyed fringe
 * does not tint the figure. A destination pixel that is less than half
 * opaque becomes fully transparent; otherwise alpha is 255.
 */
export function boxDownscale(src: RgbaBuffer, dw: number, dh: number): RgbaBuffer {
  const out = new Uint8ClampedArray(Math.max(0, dw) * Math.max(0, dh) * 4);
  const { width: sw, height: sh, data } = src;
  if (dw < 1 || dh < 1 || sw < 1 || sh < 1) return { width: Math.max(0, dw), height: Math.max(0, dh), data: out };
  for (let y = 0; y < dh; y++) {
    const y0 = (y * sh) / dh;
    const y1 = ((y + 1) * sh) / dh;
    const iy0 = Math.floor(y0);
    const iy1 = Math.min(sh, Math.ceil(y1));
    for (let x = 0; x < dw; x++) {
      const x0 = (x * sw) / dw;
      const x1 = ((x + 1) * sw) / dw;
      const ix0 = Math.floor(x0);
      const ix1 = Math.min(sw, Math.ceil(x1));
      let wr = 0;
      let wg = 0;
      let wb = 0;
      let wa = 0;
      let cover = 0;
      for (let sy = iy0; sy < iy1; sy++) {
        const wy = Math.min(sy + 1, y1) - Math.max(sy, y0);
        if (wy <= 0) continue;
        for (let sx = ix0; sx < ix1; sx++) {
          const wx = Math.min(sx + 1, x1) - Math.max(sx, x0);
          if (wx <= 0) continue;
          const area = wx * wy;
          cover += area;
          const i = (sy * sw + sx) * 4;
          const a = data[i + 3]!;
          if (a === 0) continue;
          const aw = area * (a / 255);
          wr += data[i]! * aw;
          wg += data[i + 1]! * aw;
          wb += data[i + 2]! * aw;
          wa += aw;
        }
      }
      const di = (y * dw + x) * 4;
      if (cover <= 0 || wa * 2 < cover) continue;
      out[di] = Math.round(wr / wa);
      out[di + 1] = Math.round(wg / wa);
      out[di + 2] = Math.round(wb / wa);
      out[di + 3] = 255;
    }
  }
  return { width: dw, height: dh, data: out };
}

/** Largest size that fits in maxW×maxH, keeping aspect, never upscaling. */
export function fittedSize(
  srcW: number,
  srcH: number,
  maxW: number,
  maxH: number,
): { w: number; h: number } {
  const sw = Math.max(1, srcW);
  const sh = Math.max(1, srcH);
  const scale = Math.min(Math.max(1, maxW) / sw, Math.max(1, maxH) / sh, 1);
  return { w: Math.max(1, Math.round(sw * scale)), h: Math.max(1, Math.round(sh * scale)) };
}

/** Nearest-neighbor resize (preserves alpha). */
export function nearestNeighborScale(src: RgbaBuffer, dw: number, dh: number): RgbaBuffer {
  const out = new Uint8ClampedArray(dw * dh * 4);
  const xRatio = src.width / dw;
  const yRatio = src.height / dh;
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(src.height - 1, Math.floor(y * yRatio));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(src.width - 1, Math.floor(x * xRatio));
      const si = (sy * src.width + sx) * 4;
      const di = (y * dw + x) * 4;
      out[di] = src.data[si]!;
      out[di + 1] = src.data[si + 1]!;
      out[di + 2] = src.data[si + 2]!;
      out[di + 3] = src.data[si + 3]!;
    }
  }
  return { width: dw, height: dh, data: out };
}

/**
 * Snap opaque pixels to palette (no dither). Transparent pixels keep RGB
 * untouched and alpha 0; after snap, alpha is reapplied from the pre-snap mask.
 */
export function snapToPalette(buf: RgbaBuffer, palette: [number, number, number][]): void {
  if (!palette.length) return;
  const { data } = buf;
  const alpha = new Uint8Array(buf.width * buf.height);
  for (let p = 0, i = 0; i < data.length; i += 4, p++) {
    alpha[p] = data[i + 3]!;
  }
  for (let p = 0, i = 0; i < data.length; i += 4, p++) {
    if (alpha[p]! === 0) {
      data[i + 3] = 0;
      continue;
    }
    const snapped = nearestPaletteColor([data[i]!, data[i + 1]!, data[i + 2]!], palette);
    data[i] = snapped[0];
    data[i + 1] = snapped[1];
    data[i + 2] = snapped[2];
    data[i + 3] = alpha[p]!;
  }
}

export interface ProcessCharacterResult {
  masterKeyed: RgbaBuffer;
  sprite1x: RgbaBuffer;
  sprite2x: RgbaBuffer;
}

/**
 * Full character post chain on an RGBA master (Illustrious 832×1216,
 * Anima 928×1664, or any other on-grid master):
 * chroma key → box-average to 104×152 and 208×304 → palette snap → reapply alpha.
 */
export function processCharacterLayer(
  master: RgbaBuffer,
  bg: ChromaBg,
  palette: [number, number, number][],
  tolerance = 48,
): ProcessCharacterResult {
  const keyed: RgbaBuffer = {
    width: master.width,
    height: master.height,
    data: new Uint8ClampedArray(master.data),
  };
  chromaKeyToAlpha(keyed, bg, tolerance);

  const sprite1x = boxDownscale(keyed, SPRITE_1X.w, SPRITE_1X.h);
  const sprite2x = boxDownscale(keyed, SPRITE_2X.w, SPRITE_2X.h);
  snapToPalette(sprite1x, palette);
  snapToPalette(sprite2x, palette);

  return { masterKeyed: keyed, sprite1x, sprite2x };
}

/** Largest integer scale that fits a sprite into a panel height (and optional width). */
export function integerScaleForPanel(
  spriteH: number,
  panelH: number,
  spriteW = 0,
  panelW = Infinity,
): number {
  const byH = Math.floor(panelH / spriteH);
  const byW = spriteW > 0 && Number.isFinite(panelW) ? Math.floor(panelW / spriteW) : byH;
  return Math.max(1, Math.min(byH, byW));
}
