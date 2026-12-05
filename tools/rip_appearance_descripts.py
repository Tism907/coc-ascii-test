"""Rip CoCX Appearance.as descriptor function bodies into a packet.

Extracts public static function names + first-line doc / signature for the
string builders the scene tags need. Full AS→TS port of each body is still
hand work; this packet lists what to wire and copies cockNoun / breastCup
tables where they are simple arrays.

Usage:
  python tools/rip_appearance_descripts.py "A:\\Claude x Grok\\CoCX\\CoCX-master" --out content/cocx_data
"""
from __future__ import annotations

import argparse
import json
import os
import re
from collections import OrderedDict

FN_RE = re.compile(
    r"public\s+static\s+function\s+(\w+)\s*\(([^)]*)\)\s*:\s*(\w+)",
)

# Descriptors scenes / character sheet care about first.
PRIORITY = [
    "cockDescript", "cockNoun", "vaginaDescript", "assholeDescript",
    "nippleDescription", "hipDescription", "buttDescription", "buttDescriptionShort",
    "ballsDescription", "sackDescript", "clitDescription", "hairDescription",
    "breastCup", "allBreastsDescript", "biggestBreastSizeDescript", "breastSize",
    "multiCockDescript", "multiCockDescriptLight", "tailDescript", "wingsDescript",
    "eyesDescript", "earsDescript", "tongueDescription", "feetsAndInches",
]


def rip_breast_cups(text: str) -> list:
    m = re.search(r"BREAST_CUP_NAMES\s*:\s*Array\s*=\s*\[(.*?)\]\s*;", text, re.S)
    if not m:
        return []
    return re.findall(r'"([^"]*)"', m.group(1))


def rip_cock_nouns(text: str) -> dict:
    """Best-effort: CockTypesEnum.XXX → noun from cockNoun switch-like blocks."""
    out = OrderedDict()
    # Matches: case CockTypesEnum.HUMAN: return "cock";
    for m in re.finditer(
        r"case\s+CockTypesEnum\.(\w+)\s*:\s*return\s*\"([^\"]+)\"",
        text,
    ):
        out[m.group(1)] = m.group(2)
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("cocx_root")
    ap.add_argument("--out", default="content/cocx_data")
    a = ap.parse_args()
    path = os.path.join(a.cocx_root, "classes", "classes", "Appearance.as")
    text = open(path, encoding="utf-8", errors="replace").read()
    funcs = OrderedDict()
    for m in FN_RE.finditer(text):
        name, params, ret = m.group(1), m.group(2), m.group(3)
        funcs[name] = {"params": params.strip(), "returns": ret, "priority": name in PRIORITY}
    payload = {
        "source": "CoCX Appearance.as",
        "priority": PRIORITY,
        "functions": funcs,
        "breastCups": rip_breast_cups(text),
        "cockNouns": rip_cock_nouns(text),
    }
    os.makedirs(a.out, exist_ok=True)
    outp = os.path.join(a.out, "appearance_descripts.json")
    json.dump(payload, open(outp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    pri = sum(1 for v in funcs.values() if v["priority"])
    print(f"wrote {outp} funcs={len(funcs)} priority={pri} cups={len(payload['breastCups'])} nouns={len(payload['cockNouns'])}")


if __name__ == "__main__":
    main()
