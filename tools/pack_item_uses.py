"""Pack the allowlisted item rips into content/rippa/cocx/items/item_uses.md.

Reads tools/_item_rip/{mutations,reducto,ovi} (from tools/rip_cocx.py) and writes
one <<<PACK>>> whose entry ids match Inventory: item_use_<key>.

Drinks consume one on the entry scene. Reducto's menu and "Never mind" do not.
A chosen part scene consumes one. Ovi's entry refuses (and keeps the bottle)
when there is no vagina; otherwise it consumes and continues into the drink.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RIP = ROOT / "tools" / "_item_rip"
OUT = ROOT / "content" / "rippa" / "cocx" / "items" / "item_uses.md"

# (folder, ripped id) -> library id
RENAME = {
    ("mutations", "incubi_draft__True"): "item_use_incubid",
    ("mutations", "incubi_draft__False"): "item_use_p_draft",
    ("mutations", "succubi_milk__True"): "item_use_sucmilk",
    ("mutations", "succubi_milk__False"): "item_use_p_s_mlk",
    ("mutations", "succubis_delight__True"): "item_use_sdelite",
    ("mutations", "lust_draft__False"): "item_use_l_draft",
    ("reducto", "use_item"): "item_use_reducto",
    ("ovi", "use_item"): "ovi_drink",
}

DRINK = {
    "item_use_incubid": "INCUBID",
    "item_use_p_draft": "P_DRAFT",
    "item_use_sucmilk": "SUCMILK",
    "item_use_p_s_mlk": "P_S_MLK",
    "item_use_sdelite": "SDELITE",
    "item_use_l_draft": "L_DRAFT",
}

# Part scenes spend the salve. The menu, Never mind, and the dose picker do not.
PARTS = {
    "reducto_breasts",
    "reducto_cock",
    "reducto_cock__pick_place__1",
    "shrink_horns",
}

FM_KEYS = ("id", "npc", "image", "gates", "effects", "choices", "next", "source", "todo")


def load(path: Path) -> tuple[dict, str]:
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        raise SystemExit(f"{path}: missing front matter")
    fm: dict = {}
    for line in m.group(1).split("\n"):
        if not line.strip():
            continue
        k, v = line.split(": ", 1)
        fm[k] = json.loads(v)
    return fm, m.group(2).strip()


def dump(fm: dict, body: str) -> str:
    lines = [f"{k}: {json.dumps(fm.get(k), ensure_ascii=False)}" for k in FM_KEYS]
    return "---\n" + "\n".join(lines) + "\n---\n" + body.strip() + "\n"


def mapped(folder: str, goto: str, ids: set[str]) -> str:
    if not isinstance(goto, str) or goto.startswith("@"):
        return goto
    if goto not in ids:
        return goto
    return RENAME.get((folder, goto), goto)


def main() -> None:
    scenes: list[tuple[dict, str]] = []
    for folder in ("mutations", "reducto", "ovi"):
        directory = RIP / folder
        files = [p for p in sorted(directory.glob("*.md")) if not p.name.startswith("_")]
        ids = {p.stem for p in files}
        for path in files:
            fm, body = load(path)
            old = fm["id"]
            if folder == "ovi" and old == "can_use":
                continue

            def fix(g: str, folder: str = folder, ids: set[str] = ids) -> str:
                return mapped(folder, g, ids)

            fm["id"] = RENAME.get((folder, old), old)
            fm["choices"] = [{**c, "goto": fix(c.get("goto", ""))} for c in fm.get("choices") or []]
            if isinstance(fm.get("next"), str):
                fm["next"] = fix(fm["next"])
            body = re.sub(
                r"\[do goto ([^\]\s]+)\]",
                lambda m, fix=fix: "[do goto " + fix(m.group(1)) + "]",
                body,
            )
            sid = fm["id"]
            if sid in DRINK:
                body = f"[do fx consumeItem('{DRINK[sid]}', 1)]" + body
            if sid in PARTS:
                prefix = "[do fx consumeItem('REDUCTO', 1)]"
                # The nested breast shrink never became its own screen; one dose shrinks the row.
                if sid == "reducto_breasts":
                    prefix += "[do fx growTits(-1)]"
                body = prefix + body
            scenes.append((fm, body))

    wrapper = {
        "id": "item_use_ovielix",
        "npc": "ovi",
        "image": None,
        "gates": [],
        "effects": [],
        "choices": [],
        "next": None,
        "source": "CoCX-0.8.62:classes/classes/Items/Consumables/OvipositionElixir.as:canUse",
        "todo": 0,
    }
    wrapper_body = (
        "[if (!hasVagina())]You pop the cork and prepare to drink the stuff, but the smell "
        "nearly makes you gag. You cork it hastily."
        "[else][do fx consumeItem('OVIELIX', 1)][do goto ovi_drink][/if]"
    )
    scenes.append((wrapper, wrapper_body))

    parts = ["<<<PACK>>>"]
    for fm, body in scenes:
        parts.append("<<<SCENE>>>\n" + dump(fm, body).rstrip("\n"))
    text = "\n".join(parts) + "\n"
    if "\r" in text:
        raise SystemExit("pack contains CR")
    OUT.write_bytes(text.encode("utf-8"))
    print(f"wrote {OUT} scenes={len(scenes)} bytes={OUT.stat().st_size}")


if __name__ == "__main__":
    main()
