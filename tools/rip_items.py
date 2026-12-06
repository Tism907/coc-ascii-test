"""Rip CoCX item library constants into content/cocx_data/items.json.

Handles the common CoCX patterns:
  public const KEY: Type = mk("id", "short", "long", value, ...)
  public const KEY: Type = new Type("id", "short", ..., value, ...)
  public const KEY: Type = new SubClass();   # id/name from key only

Does not write use scenes. The eight loop items live in
content/rippa/cocx/items/item_uses.md (tools/pack_item_uses.py). Pass
--stubs to overwrite that pack with one-line placeholders.

Usage:
  python tools/rip_items.py "A:\\Claude x Grok\\CoCX\\CoCX-master" --out content/cocx_data
"""
from __future__ import annotations

import argparse
import json
import os
import re
from collections import OrderedDict

LIBS = [
    ("consumable", "ConsumableLib.as"),
    ("useable", "UseableLib.as"),
    ("weapon", "WeaponLib.as"),
    ("armor", "ArmorLib.as"),
    ("shield", "ShieldLib.as"),
    ("undergarment", "UndergarmentLib.as"),
    ("jewelry", "JewelryLib.as"),
    ("misc", "MiscItemLib.as"),
    ("weapon_range", "WeaponRangeLib.as"),
    ("head_jewelry", "HeadJewelryLib.as"),
    ("necklace", "NecklaceLib.as"),
    ("misc_jewelry", "MiscJewelryLib.as"),
]

# A few well-known TF consumables as example use-effect scenes.
EXAMPLE_USE = ("INCUBID", "SUCMILK", "SDELITE", "P_DRAFT", "P_S_MLK", "L_DRAFT", "OVIELIX", "REDUCTO")

CONST_HEAD = re.compile(
    r"public\s+const\s+(\w+)\s*:\s*(\w+)\s*=\s*(.+?)(?=\n\s*(?:public\s+const|private\s+|public\s+function|protected\s+|/\*\*|$))",
    re.S,
)
MK_RE = re.compile(
    r'\bmk\(\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*(-?\d+(?:\.\d+)?)',
)
NEW_STRS = re.compile(
    r'new\s+(\w+)\(\s*"([^"]*)"\s*,\s*"([^"]*)"(?:\s*,\s*"([^"]*)")?(?:\s*,\s*"([^"]*)")?',
)
VALUE_RE = re.compile(r',\s*(-?\d+(?:\.\d+)?)\s*(?:,|\))')


def num(s: str):
    return float(s) if "." in s else int(s)


def parse_decl(key: str, typ: str, rhs: str, kind: str) -> dict:
    rhs = rhs.strip()
    m = MK_RE.search(rhs)
    if m:
        return {
            "id": m.group(1) or key,
            "name": m.group(2),
            "longName": m.group(3),
            "type": typ,
            "kind": kind,
            "value": num(m.group(4)),
            "ctor": "mk",
            "useEffect": f"todo('item_use:{key}')" if kind == "consumable" else None,
        }
    nm = NEW_STRS.search(rhs)
    if nm:
        iid = nm.group(2) or key
        name = nm.group(3) or key
        vals = VALUE_RE.findall(rhs)
        value = None
        if vals:
            ints = [num(v) for v in vals]
            value = ints[-1] if kind in ("weapon", "armor", "shield", "weapon_range") else ints[0]
            if kind == "weapon" and len(ints) >= 2:
                value = ints[-1]
        return {
            "id": iid,
            "name": name,
            "longName": nm.group(4) or name,
            "type": typ,
            "kind": kind,
            "value": value,
            "ctor": nm.group(1),
            "useEffect": f"todo('item_use:{key}')" if kind == "consumable" else None,
        }
    return {
        "id": key,
        "name": key,
        "longName": key,
        "type": typ,
        "kind": kind,
        "value": None,
        "ctor": typ,
        "useEffect": f"todo('item_use:{key}')" if kind == "consumable" else None,
    }


def rip_lib(path: str, kind: str) -> OrderedDict:
    text = open(path, encoding="utf-8", errors="replace").read()
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    out = OrderedDict()
    for m in CONST_HEAD.finditer(text):
        key, typ, rhs = m.group(1), m.group(2), m.group(3)
        if key == "DEFAULT_VALUE":
            continue
        if rhs.lstrip().startswith("//"):
            continue
        out[key] = parse_decl(key, typ, rhs, kind)
    return out


def write_example_pack(items: OrderedDict, scenes_dir: str) -> int:
    os.makedirs(scenes_dir, exist_ok=True)
    parts = ["<<<PACK>>>"]
    n = 0
    for key in EXAMPLE_USE:
        it = items.get(key)
        if not it:
            continue
        sid = f"item_use_{key.lower()}"
        name = it.get("longName") or it.get("name") or key
        parts.append("<<<SCENE>>>")
        parts.append(
            f'{{"id":"{sid}","npc":"items","source":"ConsumableLib.{key}"}}\n'
            f'{{"choices":[{{"label":"Back","goto":"@camp"}}]}}\n'
            f"\n"
            f"You drink {name}.\n"
            f"[do fx todo('item_use:{key}')]\n"
            f"[do fx consumeItem('{key}', 1)]\n"
        )
        n += 1
    path = os.path.join(scenes_dir, "item_uses.md")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(parts) + "\n")
    return n


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("cocx_root")
    ap.add_argument("--out", default="content/cocx_data")
    ap.add_argument("--scenes", default="content/rippa/cocx/items")
    ap.add_argument("--no-scenes", action="store_true", help="kept so older calls stay valid")
    ap.add_argument("--stubs", action="store_true", help="overwrite item_uses.md with one-line placeholders")
    a = ap.parse_args()
    items_dir = os.path.join(a.cocx_root, "classes", "classes", "Items")
    all_items = OrderedDict()
    counts = {}
    for kind, fname in LIBS:
        path = os.path.join(items_dir, fname)
        if not os.path.isfile(path):
            counts[kind] = 0
            continue
        chunk = rip_lib(path, kind)
        counts[kind] = len(chunk)
        for k, v in chunk.items():
            all_items[k] = v
    os.makedirs(a.out, exist_ok=True)
    payload = {"source": "CoCX Item *Lib.as", "counts": counts, "items": all_items}
    outp = os.path.join(a.out, "items.json")
    json.dump(payload, open(outp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    stubs = write_example_pack(all_items, a.scenes) if a.stubs else 0
    print(f"wrote {outp} total={len(all_items)} example_scenes={stubs} {counts}")


if __name__ == "__main__":
    main()
