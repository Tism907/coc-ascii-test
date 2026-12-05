#!/usr/bin/env python3
"""Extract ~20 colors from an approved master still into palettes/<id>.json.

Usage:
  python tools/extract_palette.py play/sprites/imp.png --id imp --out public/palettes
  python tools/extract_palette.py path/to/master.png --id goblin --colors 20 --bg green
"""
from __future__ import annotations

import argparse
import json
from collections import Counter
from pathlib import Path

from PIL import Image

CHROMA = {
    "green": (0, 255, 0),
    "magenta": (255, 0, 255),
    "white": (255, 255, 255),
    "none": None,
}


def hex_of(rgb: tuple[int, int, int]) -> str:
    return "#{:02x}{:02x}{:02x}".format(*rgb)


def is_chroma(rgb: tuple[int, int, int], key: tuple[int, int, int] | None, tol: int) -> bool:
    if key is None:
        return False
    return all(abs(a - b) <= tol for a, b in zip(rgb, key))


def quantize(rgb: tuple[int, int, int], bits: int = 4) -> tuple[int, int, int]:
    """Bucket colors so near-neighbors collapse before ranking."""
    shift = 8 - bits
    mask = (0xFF >> shift) << shift
    return (rgb[0] & mask, rgb[1] & mask, rgb[2] & mask)


def extract_colors(
    img: Image.Image,
    n: int,
    bg: str,
    tol: int,
) -> list[str]:
    rgba = img.convert("RGBA")
    key = CHROMA.get(bg)
    counts: Counter[tuple[int, int, int]] = Counter()
    pixels = list(rgba.getdata())
    for r, g, b, a in pixels:
        if a < 16:
            continue
        rgb = (r, g, b)
        if is_chroma(rgb, key, tol):
            continue
        counts[quantize(rgb)] += 1
    if not counts:
        # Fall back to all opaque-ish pixels without chroma filter.
        for r, g, b, a in pixels:
            if a >= 16:
                counts[quantize((r, g, b))] += 1
    ranked = [c for c, _ in counts.most_common(n * 3)]
    # Spread picks: greedy farthest-point from already chosen.
    chosen: list[tuple[int, int, int]] = []
    for cand in ranked:
        if not chosen:
            chosen.append(cand)
            continue
        if len(chosen) >= n:
            break
        mind = min(sum((a - b) ** 2 for a, b in zip(cand, prev)) for prev in chosen)
        # Prefer distinct hues; keep top-frequency ones that aren't too close.
        if mind >= 40 * 40 or len(chosen) < max(4, n // 4):
            chosen.append(cand)
    while len(chosen) < n and ranked:
        for cand in ranked:
            if cand not in chosen:
                chosen.append(cand)
            if len(chosen) >= n:
                break
        break
    # Midpoint restore: use bucket center-ish (bucket base is fine for pixel art).
    return [hex_of(c) for c in chosen[:n]]


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("image", type=Path, help="Approved master PNG")
    ap.add_argument("--id", required=True, help="Character / monster id (palette file name)")
    ap.add_argument("--out", type=Path, default=Path("public/palettes"), help="Output directory")
    ap.add_argument("--colors", type=int, default=20, help="Target palette size (~20)")
    ap.add_argument("--bg", choices=list(CHROMA), default="none", help="Ignore chroma key pixels")
    ap.add_argument("--tol", type=int, default=48, help="Chroma match tolerance")
    args = ap.parse_args()

    img = Image.open(args.image)
    colors = extract_colors(img, args.colors, args.bg, args.tol)
    args.out.mkdir(parents=True, exist_ok=True)
    out = args.out / f"{args.id}.json"
    payload = {
        "id": args.id,
        "colors": colors,
        "source": str(args.image).replace("\\", "/"),
        "count": len(colors),
    }
    out.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {out} ({len(colors)} colors)")


if __name__ == "__main__":
    main()
