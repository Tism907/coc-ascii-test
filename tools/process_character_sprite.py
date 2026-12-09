#!/usr/bin/env python3
"""Character-layer post chain (replaces RemBG for new assets).

Order:
  1. Chroma-key background on the full master (Illustrious 832×1216, Anima 928×1664)
  2. Box-average downscale to 104×152 and 208×304 (transparent pixels skipped)
  3. Snap to that character's palette file (no dither)
  4. Reapply alpha

Usage:
  python tools/process_character_sprite.py master.png --id imp --bg green \\
    --palette public/palettes/imp.json --out public/sprites
"""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

from PIL import Image

CHROMA = {
    "green": (0, 255, 0),
    "magenta": (255, 0, 255),
    # Old white-bg masters (pre-chroma pipeline).
    "white": (255, 255, 255),
}
SPRITE_1X = (104, 152)
SPRITE_2X = (208, 304)


def load_palette(path: Path) -> list[tuple[int, int, int]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    colors = data.get("colors") if isinstance(data, dict) else data
    out: list[tuple[int, int, int]] = []
    for c in colors:
        h = str(c).strip().lstrip("#")
        if len(h) != 6:
            continue
        out.append((int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)))
    if not out:
        raise SystemExit(f"No colors in palette {path}")
    return out


def chroma_to_alpha(img: Image.Image, bg: str | None, tol: int) -> Image.Image:
    rgba = img.convert("RGBA")
    if bg is None or bg == "none":
        # Old RemBG / already-transparent masters: keep alpha, force binary-ish.
        px = rgba.load()
        w, h = rgba.size
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                px[x, y] = (r, g, b, 0 if a < 16 else 255)
        return rgba
    key = CHROMA[bg]
    px = rgba.load()
    w, h = rgba.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if all(abs(v - k) <= tol for v, k in zip((r, g, b), key)):
                px[x, y] = (r, g, b, 0)
            elif a > 0:
                px[x, y] = (r, g, b, 255)
    return rgba


def box_downscale(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    """Area average. Skip alpha 0 so a keyed fringe does not tint the figure."""
    rgba = img.convert("RGBA")
    sw, sh = rgba.size
    dw, dh = size
    src = rgba.load()
    out = Image.new("RGBA", size)
    dst = out.load()
    for y in range(dh):
        y0 = y * sh / dh
        y1 = (y + 1) * sh / dh
        iy0 = math.floor(y0)
        iy1 = min(sh, math.ceil(y1))
        for x in range(dw):
            x0 = x * sw / dw
            x1 = (x + 1) * sw / dw
            ix0 = math.floor(x0)
            ix1 = min(sw, math.ceil(x1))
            wr = wg = wb = wa = cover = 0.0
            for sy in range(iy0, iy1):
                wy = min(sy + 1, y1) - max(sy, y0)
                if wy <= 0:
                    continue
                for sx in range(ix0, ix1):
                    wx = min(sx + 1, x1) - max(sx, x0)
                    if wx <= 0:
                        continue
                    area = wx * wy
                    cover += area
                    r, g, b, a = src[sx, sy]
                    if a == 0:
                        continue
                    aw = area * (a / 255)
                    wr += r * aw
                    wg += g * aw
                    wb += b * aw
                    wa += aw
            if cover <= 0 or wa * 2 < cover:
                dst[x, y] = (0, 0, 0, 0)
            else:
                dst[x, y] = (round(wr / wa), round(wg / wa), round(wb / wa), 255)
    return out


def snap_palette(img: Image.Image, palette: list[tuple[int, int, int]]) -> Image.Image:
    rgba = img.convert("RGBA")
    px = rgba.load()
    w, h = rgba.size
    alpha = [[px[x, y][3] for x in range(w)] for y in range(h)]

    def nearest_color(rgb: tuple[int, int, int]) -> tuple[int, int, int]:
        best = palette[0]
        best_d = None
        for p in palette:
            d = sum((a - b) ** 2 for a, b in zip(rgb, p))
            if best_d is None or d < best_d:
                best = p
                best_d = d
        return best

    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            a = alpha[y][x]
            if a == 0:
                px[x, y] = (r, g, b, 0)
                continue
            nr, ng, nb = nearest_color((r, g, b))
            px[x, y] = (nr, ng, nb, a)
    return rgba


def process(master: Path, palette_path: Path, bg: str | None, tol: int, out_dir: Path, cid: str) -> None:
    img = Image.open(master)
    keyed = chroma_to_alpha(img, bg, tol)
    s1 = snap_palette(box_downscale(keyed, SPRITE_1X), load_palette(palette_path))
    s2 = snap_palette(box_downscale(keyed, SPRITE_2X), load_palette(palette_path))
    out_dir.mkdir(parents=True, exist_ok=True)
    p1 = out_dir / f"{cid}-{SPRITE_1X[0]}x{SPRITE_1X[1]}.png"
    p2 = out_dir / f"{cid}-{SPRITE_2X[0]}x{SPRITE_2X[1]}.png"
    s1.save(p1)
    s2.save(p2)
    print(f"Wrote {p1}")
    print(f"Wrote {p2}")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("master", type=Path, help="Full-size character master (chroma bg)")
    ap.add_argument("--id", required=True, help="Character / monster id")
    ap.add_argument("--palette", type=Path, help="palettes/<id>.json (default public/palettes/<id>.json)")
    ap.add_argument("--bg", choices=[*CHROMA, "none"], default="green",
                    help="Chroma key, or 'none' for old RemBG/transparent masters")
    ap.add_argument("--tol", type=int, default=48)
    ap.add_argument("--out", type=Path, default=Path("public/sprites"))
    args = ap.parse_args()
    palette = args.palette or Path("public/palettes") / f"{args.id}.json"
    if not palette.is_file():
        raise SystemExit(f"Missing palette {palette} — run tools/extract_palette.py first")
    bg = None if args.bg == "none" else args.bg
    process(args.master, palette, bg, args.tol, args.out, args.id)


if __name__ == "__main__":
    main()
