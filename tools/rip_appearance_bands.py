"""Rip Appearance.as BREAST_CUP_NAMES + descriptor band tables into cocx_data packets.

Usage:
  python tools/rip_appearance_bands.py "A:\\Claude x Grok\\CoCX\\CoCX-master" --out content/cocx_data
"""
from __future__ import annotations

import argparse
import json
import os
import re
from collections import OrderedDict


# First-word bands used by the Character tab (Appearance.as picks randomly inside each band).
HIP_BANDS = [
    {"max": 1, "label": "boyish"},
    {"max": 4, "label": "slender"},
    {"max": 6, "label": "well-formed"},
    {"max": 10, "label": "ample"},
    {"max": 15, "label": "curvy"},
    {"max": 20, "label": "child-bearing"},
    {"max": None, "label": "inhumanly-wide"},
]
BUTT_BANDS = [
    {"max": 1, "label": "very small"},
    {"max": 4, "label": "tight"},
    {"max": 6, "label": "regular"},
    {"max": 8, "label": "shapely"},
    {"max": 10, "label": "large"},
    {"max": 13, "label": "jiggling"},
    {"max": 16, "label": "voluminous"},
    {"max": 20, "label": "huge"},
    {"max": None, "label": "colossal"},
]
HAIR_LENGTH_BANDS = [
    {"max": 0, "label": "bald"},
    {"max": 1, "label": "shaved"},
    {"max": 3, "label": "short"},
    {"max": 6, "label": "shaggy"},
    {"max": 10, "label": "shoulder-length"},
    {"max": 16, "label": "long"},
    {"max": 26, "label": "very long"},
    {"max": 40, "label": "ass-length"},
    {"max": None, "label": "obscenely long"},
]

# Creature / Player fields the sheet and stills read as coc_*.
BODY_FIELDS = OrderedDict(
    (name, {"coc": f"coc_{name}", "kind": kind, "default": default})
    for name, kind, default in [
        ("hairColor", "string", "brown"),
        ("hairLength", "number", 1),
        ("hairType", "string", "normal"),
        ("skinTone", "string", "light"),
        ("skinType", "string", "plain"),
        ("eyeColor", "string", "brown"),
        ("eyeType", "string", "human"),
        ("earType", "string", "human"),
        ("faceType", "string", "human"),
        ("tongueType", "string", "human"),
        ("hornType", "string", "none"),
        ("hornCount", "number", 0),
        ("wingType", "string", "none"),
        ("tailType", "string", "none"),
        ("tailCount", "number", 0),
        ("armType", "string", "human"),
        ("lowerBody", "string", "human"),
        ("legCount", "number", 2),
        ("femininity", "number", 50),
        ("tone", "number", 50),
        ("thickness", "number", 50),
        ("tallness", "number", 69),
        ("hips", "number", 2),
        ("butt", "number", 2),
        ("balls", "number", 2),
        ("ballSize", "number", 1),
        ("nipplesPierced", "number", 0),
        ("nippleLength", "number", 0.25),
        ("breastRows", "number", 1),
        ("armorName", "string", "comfortable clothes"),
        ("weaponName", "string", "fists"),
        ("race", "string", "human"),
        ("hoursSinceCum", "number", 0),
        ("cumMultiplier", "number", 1),
        ("analCapacity", "number", 20),
        ("naked", "boolean", False),
    ]
)


def rip_cups(appearance_as: str) -> list[str]:
    text = open(appearance_as, encoding="utf-8", errors="replace").read()
    m = re.search(r"BREAST_CUP_NAMES\s*:\s*Array\s*=\s*\[(.*?)\];", text, re.S)
    if not m:
        raise SystemExit("BREAST_CUP_NAMES not found in Appearance.as")
    return re.findall(r'"([^"]+)"', m.group(1))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("cocx_root")
    ap.add_argument("--out", default="content/cocx_data")
    a = ap.parse_args()
    appearance = os.path.join(a.cocx_root, "classes", "classes", "Appearance.as")
    cups = rip_cups(appearance)
    os.makedirs(a.out, exist_ok=True)
    bands = {
        "source": "CoCX Appearance.as BREAST_CUP_NAMES + Character-tab first-word bands",
        "breastCups": cups,
        "hips": HIP_BANDS,
        "butt": BUTT_BANDS,
        "hairLength": HAIR_LENGTH_BANDS,
    }
    json.dump(bands, open(os.path.join(a.out, "appearance_bands.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    json.dump(
        {"source": "sheet/still coc_* field list", "fields": BODY_FIELDS},
        open(os.path.join(a.out, "body_fields.json"), "w", encoding="utf-8"),
        indent=1,
        ensure_ascii=False,
    )
    print(f"wrote appearance_bands.json ({len(cups)} cups) and body_fields.json ({len(BODY_FIELDS)} fields) -> {a.out}")


if __name__ == "__main__":
    main()
