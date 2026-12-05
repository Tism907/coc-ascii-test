#!/usr/bin/env python3
"""
rip_cocx_all.py - rip the whole CoCX scene tree (classes/classes/Scenes) in one go.

Builds on rip_cocx.py (same parser and translation tables) and adds:
  - a class index: every scene class, its member vars (kitsuneScene:KitsuneScene ...)
    and SceneLib's static members, so calls like SceneLib.impScene.impVictory() or
    kitsuneScene.winKitsuneImpFight() resolve to real scene ids across files
  - namespaced ids: "<class_snake>.<function_snake>" (e.g. imp_scene.imp_victory)
  - per-file error isolation (a file that won't parse is reported, the rest still rip)
  - packed output: one file per class, content/rippa/cocx/<Scenes subdir>/<Class>.md,
    scenes separated by "<<<SCENE>>>" lines (src/scenes/library.ts splits them)
  - data tables in content/cocx_data/: flags.json, perks.json, status_effects.json,
    monsters.json (constructor stats + the scene each monster's defeated()/won() opens)

Output goes to <out>/rippa/cocx_full (packs) and <out>/cocx_data (tables).
Usage:
  python tools/rip_cocx_all.py "A:\\Claude x Grok\\CoCX\\CoCX-master" --out content
"""
import argparse, json, os, re, sys, time, traceback
from collections import OrderedDict, Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rip_cocx as base
from rip_cocx import snake, dotted, js

SKIP_DIRS = ("Scenes/Combat/", "Scenes/API/")
SKIP_FILES = {"Changelog.as", "DebugMenu.as", "TestMenu.as", "Achievements.as", "SceneLib.as"}
SCENEY = {"outputText", "addButton", "addButtonIfTrue", "doNext", "startCombat", "menu",
          "cleanupAfterCombat", "clearOutput", "rawOutputText"}
MEMBER_RE = re.compile(r"(?:public|private|protected|internal)?\s*(?:static\s+)?(?:var|const)\s+(\w+)\s*:\s*(\w+)")
GETTER_RE = re.compile(r"function\s+get\s+(\w+)\s*\(\s*\)\s*:\s*(\w+)")
CLASS_RE = re.compile(r"class\s+(\w+)(?:\s+extends\s+(\w+))?")


def walk_calls(node, out):
    """Collect dotted call names anywhere inside an AST node."""
    if isinstance(node, tuple):
        if node and node[0] == "call":
            d = dotted(node[1])
            if d:
                out.add(d.split(".")[-1])
        for x in node:
            walk_calls(x, out)
    elif isinstance(node, list):
        for x in node:
            walk_calls(x, out)
    elif isinstance(node, base.FuncDecl):
        walk_calls(node.body, out)


def is_monster(cr):
    if re.search(r"class\s+\w+\s+extends\s+(?:\w*Monster|\w*Boss|Imp|Goblin|Kitsune|Naga|Harpy)\b", cr.src):
        return True
    return "initStrTouSpeInte" in cr.src or re.search(r"override\s+(?:protected|public)\s+function\s+performCombatAction", cr.src) is not None


class World:
    def __init__(self):
        self.classes = OrderedDict()   # class name -> ClassRipper
        self.scenelib = {}             # SceneLib member -> class name
        self.decl_owner = {}           # id(FuncDecl) -> class name
        self.pending = []
        self.helpers = OrderedDict()   # helper id -> compiled expression
        self.helper_state = {}
        self.errors = []

    def request(self, cls, fname, bindings, parent, decl):
        cr = self.classes[cls]
        sid = cr.scene_id(fname, bindings, parent)
        if sid not in cr.scenes and all(p[1] != sid for p in self.pending):
            self.pending.append((cls, sid, fname, bindings or {}, parent, decl))
        return sid

    def resolve(self, cls, d):
        """Resolve a dotted callee to (class, FuncDecl) or None."""
        parts = d.split(".")
        if parts and parts[0] == "this":
            parts = parts[1:]
        if not parts:
            return None
        cr = self.classes.get(cls)
        if len(parts) == 1:
            k = cls
            seen = set()
            while k in self.classes and k not in seen:  # walk scene-class inheritance
                seen.add(k)
                f = self.classes[k].funcs.get(parts[0])
                if f:
                    return k, f
                k = self.classes[k].parent_cls
            return None
        if parts[0] == "SceneLib":
            parts = parts[1:]
            cur = self.scenelib.get(parts[0]) if parts else None
        elif cr and parts[0] in cr.members:
            cur = cr.members[parts[0]]
        else:
            cur = self.scenelib.get(parts[0])
        if cur is None:
            return None
        for p in parts[1:-1]:
            c = self.classes.get(cur)
            if not c or p not in c.members:
                return None
            cur = c.members[p]
        c = self.classes.get(cur)
        if not c:
            return None
        f = c.funcs.get(parts[-1])
        return (cur, f) if f else None


base.TEXT_CALLS.setdefault("sMultiCockDesc", lambda a: "[$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')]")
base.TEXT_CALLS.setdefault("SMultiCockDesc", lambda a: "[$ (cockTotal() > 1 ? 'One of your cocks' : 'Your cock')]")
base.TEXT_CALLS.setdefault("multiCockDescriptLight", lambda a: "[cocks]")


class Bail(Exception):
    pass


VALUE_TYPES = {"String", "Boolean", "int", "Number", "uint"}
HELPER_MAX = 6000  # chars; bigger compiled helpers are dropped (left as todo)


class ClassRipper(base.Ripper):
    def __init__(self, path, rel, npc, world):
        self.world = world
        super().__init__(path, rel, npc)
        m = CLASS_RE.search(self.src)
        self.cls = m.group(1) if m else os.path.basename(path)[:-3]
        self.parent_cls = m.group(2) if m else None
        self.prefix = snake(self.cls)
        self.members = {}
        for mm in MEMBER_RE.finditer(self.src):
            self.members.setdefault(mm.group(1), mm.group(2))
        self.consts = {}
        for mm in re.finditer(r"(?:static\s+)?const\s+(\w+)\s*:\s*(?:int|Number|uint)\s*=\s*(-?\d+(?:\.\d+)?)\s*;", self.src):
            self.consts.setdefault(mm.group(1), mm.group(2))
        for mm in GETTER_RE.finditer(self.src):
            self.members.setdefault(mm.group(1), mm.group(2))

    def scene_id(self, fname, bindings=None, parent=None):
        local = snake(fname) if parent is None else f"{parent.split('.', 1)[-1]}__{snake(fname)}"
        if bindings:
            local += "__" + "_".join(re.sub(r"\W", "", str(v)) for v in bindings.values())
        return f"{self.prefix}.{local}"

    def request(self, fname, bindings=None, parent=None, decl=None):
        owner = self.world.decl_owner.get(id(decl), self.cls) if decl is not None else self.cls
        if decl is not None and parent is not None:
            owner = self.cls  # nested functions belong to the class that declares them
        return self.world.request(owner, fname, bindings, parent, decl)

    def call_target(self, c, fe):
        d = dotted(fe)
        if d is None:
            return None
        if d in base.TO_CAMP:
            return ("camp",)
        if d in c.local_funcs:
            return ("scene", d, c.fid, c.local_funcs[d])
        r = self.world.resolve(self.cls, d)
        if r:
            cls, decl = r
            return ("scene", decl.name, None, decl)
        if "." in d and (d.startswith("SceneLib.") or d.split(".")[0] in ("camp", "combat", "inventory")):
            return ("ext", d)
        return None

    # ---- value helpers: non-void functions with no scene output -> one expression (helpers.json)
    def helper_id(self, decl):
        return f"{self.prefix}.{decl.name}"

    def helper_for(self, cls, decl):
        """Return the helper id for decl if it compiles, else None. Results cached on the world."""
        key = (cls, decl.name)
        w = self.world
        if key in w.helper_state:
            st = w.helper_state[key]
            return st if st else None
        hid = w.classes[cls].helper_id(decl)
        if decl.ret not in VALUE_TYPES:
            w.helper_state[key] = False
            return None
        calls = set()
        walk_calls(decl.body, calls)
        if calls & SCENEY:
            w.helper_state[key] = False
            return None
        w.helper_state[key] = hid  # optimistic, so recursive helpers resolve
        owner = w.classes[cls]
        c = base.Ctx(owner, hid, decl, {})
        params, defaults = [], []
        for pname, default in decl.params:
            params.append(pname)
            c.locals[pname] = f"arg.{pname}"
        for pname, default in decl.params:
            defaults.append(owner.cond(c, default) if default is not None else None)
        try:
            body = owner.cstmts(c, list(decl.body[1]))
            body = body if body is not None else ("false" if decl.ret == "Boolean" else "''" if decl.ret == "String" else "0")
            if len(body) > HELPER_MAX:
                raise Bail
        except (Bail, RecursionError):
            w.helper_state[key] = False
            return None
        w.helpers[hid] = OrderedDict(params=params, defaults=defaults, expr=body, todo=c.todo,
                                     source=f"{base.SRC_TAG}:{owner.rel}:{decl.line}")
        return hid

    def cstmts(self, c, stmts):
        i = 0
        while i < len(stmts):
            st = stmts[i]
            k = st[0]
            if k == "return":
                return self.cond(c, st[1]) if st[1] is not None else "0"
            if k == "var":
                c.locals[st[1]] = self.cond(c, st[2]) if st[2] is not None else "0"
            elif k == "block":
                stmts = list(st[1]) + list(stmts[i + 1:])
                i = 0
                continue
            elif k == "expr" and st[1][0] == "assign" and st[1][2][0] == "name" and st[1][2][1] in c.locals:
                op, name = st[1][1], st[1][2][1]
                v = self.cond(c, st[1][3])
                old = c.locals[name]
                c.locals[name] = v if op == "=" else f"({old} {op[0]} {v})" if op in ("+=", "-=", "*=", "/=") else self.todo(c, name)
            elif k == "expr" and st[1][0] == "call" and (dotted(st[1][1]) or "") in ("trace", "CoC_Settings.error"):
                pass
            elif k == "if":
                rest = list(stmts[i + 1:])
                saved = dict(c.locals)
                cnd = self.cond(c, st[1])
                c.locals = dict(saved)
                a = self.cstmts(c, [st[2]] + rest)
                c.locals = dict(saved)
                b = self.cstmts(c, ([st[3]] if st[3] else []) + rest)
                c.locals = saved
                if a is None and b is None:
                    return None
                dflt = "0"
                out = f"({cnd} ? {a if a is not None else dflt} : {b if b is not None else dflt})"
                if len(out) > HELPER_MAX:
                    raise Bail
                return out
            elif k == "func" or (k == "raw" and st[1] in ("break", "continue")):
                pass
            else:
                raise Bail
            i += 1
        return None

    def helper_call(self, c, d, args):
        if d in c.local_funcs:
            return None
        r = self.world.resolve(self.cls, d)
        if not r:
            return None
        hid = self.helper_for(r[0], r[1])
        if not hid:
            return None
        A = [self.cond(c, a) for a in args]
        return f"fn({', '.join([js(hid)] + A)})"

    # ---- extra translations for the whole tree (base imp rip untouched)
    FX_BARE = {"advanceMinutes", "fatigue", "HPChange", "EventParser.gameOver", "explorer.stopExploring",
               "player.trainStat", "player.createKeyItem", "player.removeKeyItem", "player.knockUpForce",
               "pregnancy.knockUpForce", "player.addKeyValue", "player.modThickness", "player.modTone",
               "player.addStatusValue", "player.changeStatusValue", "player.sexReward"}
    SKIP_BARE = {"trace", "CoC_Settings.error", "hideUpDown", "mainView.setMenuButton", "setTimeout"}

    def expr_stmt(self, c, e, cond, text, eff):
        if e[0] == "call":
            d = dotted(e[1]) or ""
            args = e[2]
            if d in self.SKIP_BARE:
                return
            if d in ("dynStats", "player.dynStats"):  # drop the "scale" option pair, keep the stats
                a2, i = [], 0
                while i < len(args):
                    if args[i][0] == "str" and args[i][1] in ("scale", "max", "noBimbo") and i + 1 < len(args):
                        i += 2
                        continue
                    a2.append(args[i])
                    i += 1
                return super().expr_stmt(c, ("call", e[1], a2), cond, text, eff)
            if d == "EngineCore.outputText":
                return super().expr_stmt(c, ("call", ("name", "outputText"), args), cond, text, eff)
            if d == "doYesNo" and len(args) >= 2:
                self.add_choice(c, "Yes", self.goto_of(c, args[0]), cond, None)
                self.add_choice(c, "No", self.goto_of(c, args[1]), cond, None)
                return
            if d in ("simpleChoices", "choices"):
                for i in range(0, len(args) - 1, 2):
                    lbl = self.const(c, args[i])
                    if args[i + 1][0] == "null" or not lbl:
                        continue
                    self.add_choice(c, lbl, self.goto_of(c, args[i + 1]), cond, None)
                return
            if d in self.FX_BARE or (d.startswith("player.") and d.count(".") == 1
                                      and d[7:] not in base.PLAYER_METHODS and self.world.resolve(self.cls, d) is None
                                      and not d[7:].startswith(("has", "is"))):
                name = d.split(".")[-1]
                eff.append(f"fx {name}({', '.join(self.cond(c, a) for a in args)})")
                return
        return super().expr_stmt(c, e, cond, text, eff)

    def call_value(self, c, e):
        d = dotted(e[1]) or ""
        args = e[2]
        if d and not d.startswith(("player.", "monster.", "Math.")):
            h = self.helper_call(c, d, args)
            if h:
                return h
        m = re.match(r"player\.statusEffectv([1-4])$", d)
        if m and args:
            key = (dotted(args[0]) or "").split(".")[-1]
            return f"statusv({js(key)}, {m.group(1)})"
        if d == "player.isRace" and args:
            key = (dotted(args[0]) or "").split(".")[-1]
            return f"isRace({js(key)}, {self.cond(c, args[1]) if len(args) > 1 else 1})"
        if d in ("player.biggestCockArea", "player.wetness", "player.biggestCockLength", "player.smallestCockArea"):
            return f"{d[7:]}({', '.join(self.cond(c, a) for a in args)})"
        if d.split(".")[-1] == "mf" and len(args) == 2 and d in ("mf", "player.mf", "player2.mf"):
            return f"(isMale() ? {self.cond(c, args[0])} : {self.cond(c, args[1])})"
        if d in ("int", "Math.ceil") and args:
            return f"floor({self.cond(c, args[0])})" if d == "int" else f"ceil({self.cond(c, args[0])})"
        return super().call_value(c, e)

    def cond(self, c, e):
        if e[0] == "name":
            n = e[1]
            if n not in c.locals:
                if n in self.consts:
                    return self.consts[n]
                if n == "recalling":
                    return "false"  # scene-hunter replay mode: never on in the proto
                if n not in self.members or n in self.funcs:  # getter-style helper: get phoukaForm():int
                    r = self.world.resolve(self.cls, n)
                    if r and not r[1].params:
                        hid = self.helper_for(r[0], r[1])
                        if hid:
                            return f"fn({js(hid)})"
        return super().cond(c, e)

    def member(self, c, d):
        if d.startswith("player2."):
            d = "player." + d[8:]
        if d in ("pregnancy.isPregnant", "pregnancy.event", "pregnancy.type", "pregnancy.incubation"):
            # NPC's own PregnancyStore: kept as flags npcpreg.<class>.* (0 until NPC pregnancy is simulated)
            p = d.split(".")[1]
            return f"(flag.npcpreg.{self.prefix}.type != 0)" if p == "isPregnant" else f"flag.npcpreg.{self.prefix}.{p}"
        if d == "player.short":
            return "player.name"
        r = super().member(c, d)
        if r is not None:
            return r
        parts = d.split(".")
        if len(parts) == 2 and parts[0] in ("armors", "weapons", "weaponsrange", "shields", "undergarments",
                                            "headjewelries", "necklaces", "jewelries", "miscjewelries", "vehicles",
                                            "flyingSwords", "CampStatsAndResources"):
            return js(parts[1])
        if len(parts) == 2 and parts[0] in self.world.classes and parts[1] in self.world.classes[parts[0]].consts:
            return self.world.classes[parts[0]].consts[parts[1]]
        if d in ("model.time.hours", "time.hours", "CoC.instance.model.time.hours"):
            return "time.hours"
        if d in ("model.time.days", "time.days", "CoC.instance.model.time.days"):
            return "time.days"
        # plain player property read (tailType, lowerBody, armorDef, pregnancyType ...): read from player state
        if re.match(r"player\.[A-Za-z_]\w*(\.[A-Za-z_]\w*)?$", d):
            return d
        return None

    def is_new_screen(self, c, tgt):
        decl = tgt[3]
        if not decl or not decl.body[1]:
            return False
        first = decl.body[1][0]
        return first[0] == "expr" and first[1][0] == "call" and dotted(first[1][1]) == "clearOutput"


COC_PARSER_BOOLS = {"isTaur", "isNaga", "isPregnant", "isGoo", "isBiped", "hasCock", "hasVagina", "hasBalls",
                    "hasBreasts", "isMale", "isFemale", "isHerm", "isGenderless", "isLactating", "hasTail",
                    "hasKnot", "hasSheath", "isDrider", "isScylla", "isAlraune", "hasFuckableNipples"}


COND_TOK = re.compile(r"""\s+|[A-Za-z_$][\w$.]*|\d+(?:\.\d+)?|"(?:\\.|[^"\\\[\]])*"|'(?:\\.|[^'\\\[\]])*'|==|!=|<=|>=|&&|\|\||[()!<>+\-*/%,?:]""")


def cond_ok(t):
    i = 0
    while i < len(t):
        m = COND_TOK.match(t, i)
        if not m or m.end() == i:
            return False
        i = m.end()
    return True


def fix_native_ifs(text):
    """CoC's own parser tags ([if (isTaur = true)a|b]) use '=' for equality and bare names for checks."""
    out, i = [], 0
    while True:
        j = text.find("[if (", i)
        if j < 0:
            out.append(text[i:])
            return "".join(out)
        k, depth = j + 4, 0
        while k < len(text):
            depth += (text[k] == "(") - (text[k] == ")")
            k += 1
            if depth == 0:
                break
        cond = text[j + 4:k]
        if not cond.startswith("(todo(") and "roll(" not in cond:
            cond = cond.replace("=>", ">=").replace("=<", "<=")
            cond = re.sub(r"(?<![=!<>])=(?!=)", "==", cond)
            inner = cond[1:-1].strip()
            ok = cond_ok(inner)
            if not ok or inner.startswith(("=", "&", "|")):
                cond = "(todo(" + json.dumps(inner.replace("[", "(").replace("]", ")").replace('"', "'")) + "))"
        cond = re.sub(r"\b(" + "|".join(COC_PARSER_BOOLS) + r")\b(?!\s*\()", r"\1()", cond)
        out.append(text[i:j + 4] + cond)
        i = k


def pack_text(cr):
    out = []
    rows = []
    for sid, c in cr.scenes.items():
        text = fix_native_ifs(cr.render_text(c.text))
        # [$ (c ? "[vagina]" : "[ass]")] -> [if (c)][vagina][else][ass][/if]  (tags inside strings don't expand)
        text = re.sub(r'\[\$ \((.+?) \? "([^"\]]*(?:\[[^"\]]*\][^"\]]*)*)" : "([^"\]]*(?:\[[^"\]]*\][^"\]]*)*)"\)\]',
                      r"[if (\1)]\2[else]\3[/if]", text)
        text = re.sub(r"<b>(.*?)</b>", r"**\1**", text, flags=re.S)
        text = re.sub(r"<i>(.*?)</i>", r"*\1*", text, flags=re.S)
        seen, choices = set(), []
        for ch in c.choices:
            key = (ch["label"], ch["goto"], ch.get("if"))
            if key not in seen:
                seen.add(key)
                choices.append(ch)
        fm = OrderedDict([
            ("id", sid), ("npc", cr.npc), ("image", c.image), ("gates", []),
            ("effects", c.effects), ("choices", choices), ("next", c.next),
            ("source", f"{base.SRC_TAG}:{cr.rel}:{c.func.line}"), ("todo", c.todo),
        ])
        out.append("<<<SCENE>>>\n---\n" + "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in fm.items())
                   + "\n---\n" + text.strip() + "\n")
        rows.append((sid, c.todo, len(text), c.todos))
    return "<<<PACK>>>\n" + "\n".join(out), rows


# ------------------------------------------------------------------ data tables
def rip_flags(path):
    flags = OrderedDict()
    for m in re.finditer(r"public static const (\w+)\s*:\s*int\s*=\s*(\d+)\s*;(?:[ \t]*//[ \t]*(.*))?", open(path, encoding="utf-8", errors="replace").read()):
        flags[m.group(1)] = {"id": int(m.group(2)), "note": (m.group(3) or "").strip()[:200]}
    return flags


def rip_perks(path):
    src = open(path, encoding="utf-8", errors="replace").read()
    perks = OrderedDict()
    for m in re.finditer(r'public static const (\w+)\s*:\s*\w+\s*=\s*mk\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*((?:"(?:[^"\\]|\\.)*"\s*\+?\s*)+)', src):
        desc = "".join(re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(4)))
        perks[m.group(1)] = {"id": m.group(2), "name": m.group(3), "desc": base.unquote('"' + desc + '"')}
    # mk() calls whose description isn't a plain string literal: keep id/name, desc best-effort
    for m in re.finditer(r'public static const (\w+)\s*:\s*\w+\s*=\s*mk\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"([^;]*)', src):
        if m.group(1) not in perks:
            lits = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(4))
            perks[m.group(1)] = {"id": m.group(2), "name": m.group(3), "desc": base.unquote('"' + "".join(lits) + '"')}
    # perks with their own class: public static const X:FooPerk = new FooPerk();  -> Perks/FooPerk.as super(id, name, desc[, longDesc])
    pdir = os.path.join(os.path.dirname(path), "Perks")
    for m in re.finditer(r"public static const (\w+)\s*:\s*\w+\s*=\s*new\s+(\w+)\s*\(", src):
        if m.group(1) in perks:
            continue
        f = os.path.join(pdir, m.group(2) + ".as")
        if not os.path.exists(f):
            perks[m.group(1)] = {"id": m.group(1), "name": m.group(1), "desc": f"(class {m.group(2)} not ripped)"}
            continue
        cs = open(f, encoding="utf-8", errors="replace").read()
        sm = re.search(r"super\(([^;]*)\);", cs, re.S)
        lits = re.findall(r'"((?:[^"\\]|\\.)*)"', sm.group(1)) if sm else []
        lits = [base.unquote('"' + x + '"') for x in lits]
        name = lits[1] if len(lits) > 1 else m.group(1)
        desc = next((x for x in lits[2:] if x), "")
        perks[m.group(1)] = {"id": lits[0] if lits else m.group(1), "name": name, "desc": desc}
    return perks


def rip_status(path):
    src = open(path, encoding="utf-8", errors="replace").read()
    return OrderedDict((m.group(1), {"name": m.group(2)}) for m in
                       re.finditer(r'public static const (\w+)\s*:\s*\w+\s*=\s*mk\(\s*"((?:[^"\\]|\\.)*)"', src))


def rip_monster(cr, world):
    """Constructor stats + defeat/win scene ids for classes extending a Monster type."""
    src = cr.src
    m = re.search(r"public function " + re.escape(cr.cls) + r"\s*\([^)]*\)\s*(?::\s*\w+)?\s*\{", src)
    if not m:
        return None
    # constructor body by brace matching
    i, depth = m.end(), 1
    while i < len(src) and depth:
        depth += (src[i] == "{") - (src[i] == "}")
        i += 1
    body = src[m.end():i]

    def num_list(fn):
        mm = re.search(fn + r"\(([^)]*)\)", body)
        if not mm:
            return None
        vals = []
        for x in mm.group(1).split(","):
            try:
                vals.append(float(x.strip()))
            except ValueError:
                vals.append(x.strip())
        return vals

    def assign(name):
        mm = re.search(r"this\." + name + r"\s*=\s*([^;]+);", body)
        return mm.group(1).strip() if mm else None

    def strval(name):
        mm = re.search(r'this\.' + name + r'\s*=\s*"((?:[^"\\]|\\.)*)"', body)
        return base.unquote('"' + mm.group(1) + '"') if mm else None

    stats = num_list("initStrTouSpeInte")
    if stats is None and "short" not in body:
        return None
    lsc = num_list("initLibSensCor")
    cocks = [num_list_str for num_list_str in re.findall(r"createCock\(([^)]*)\)", body)]
    out = OrderedDict(
        cls=cr.cls, source=f"{base.SRC_TAG}:{cr.rel}", short=strval("short"), a=strval("a"),
        long=strval("long"), str_tou_spe_inte=stats, lib_sens_cor=lsc, level=assign("level"),
        lust=assign("lust"), bonusHP=assign("bonusHP"), bonusLust=assign("bonusLust"), gems=assign("gems"),
        weaponName=strval("weaponName"), armorName=strval("armorName"), cocks=cocks,
    )
    for hook in ("defeated", "won"):
        f = cr.funcs.get(hook)
        ids = []
        if f:
            calls = []

            def collect(n):
                if isinstance(n, tuple):
                    if n and n[0] == "call":
                        d = dotted(n[1])
                        if d:
                            calls.append(d)
                    for x in n:
                        collect(x)
                elif isinstance(n, list):
                    for x in n:
                        collect(x)
            collect(f.body)
            for d in calls:
                r = world.resolve(cr.cls, d)
                if r:
                    ids.append(world.classes[r[0]].scene_id(r[1].name))
        out[hook] = ids
    return out


# ------------------------------------------------------------------ main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root")
    ap.add_argument("--out", default="content")
    a = ap.parse_args()
    root = a.root
    scenes_dir = os.path.join(root, "classes", "classes", "Scenes")
    t0 = time.time()
    world = World()

    # SceneLib statics
    sl = open(os.path.join(scenes_dir, "SceneLib.as"), encoding="utf-8", errors="replace").read()
    for mm in re.finditer(r"public static var (\w+)\s*:\s*(\w+)", sl):
        world.scenelib[mm.group(1)] = mm.group(2)

    # parse every scene class
    for dp, _, fs in os.walk(scenes_dir):
        for f in sorted(fs):
            if not f.endswith(".as") or f in SKIP_FILES:
                continue
            path = os.path.join(dp, f)
            rel = os.path.relpath(path, root).replace("\\", "/")
            if any(s in rel for s in SKIP_DIRS):
                continue
            npc = snake(f[:-3])
            try:
                cr = ClassRipper(path, rel, npc, world)
            except Exception as e:
                world.errors.append({"file": rel, "stage": "parse", "error": f"{type(e).__name__}: {e}"})
                continue
            if cr.cls in world.classes:  # same class name in two packages: keep both, second gets a suffix
                cr.cls = cr.cls + "_" + snake(os.path.basename(dp))
                cr.prefix = snake(cr.cls)
            world.classes[cr.cls] = cr
            for fd in cr.funcs.values():
                world.decl_owner[id(fd)] = cr.cls
    print(f"parsed {len(world.classes)} classes ({len(world.errors)} failed) in {time.time()-t0:.1f}s", flush=True)

    # roots: every scene-like public/private function of every class
    for cls, cr in world.classes.items():
        cr.scenes = OrderedDict()
        if is_monster(cr):
            continue  # monster AI/attack code is combat engine, not scenes (stats go to monsters.json)
        for name, fd in cr.funcs.items():
            if name in (cr.cls, "defeated", "won", "performCombatAction") or name.startswith(("get ", "set ")):
                continue
            calls = set()
            walk_calls(fd.body, calls)
            if calls & SCENEY:
                world.request(cls, name, None, None, fd)

    done = 0
    while world.pending:
        cls, sid, fname, bindings, parent, decl = world.pending.pop(0)
        cr = world.classes[cls]
        func = decl or cr.funcs.get(fname)
        if func is None:
            continue
        try:
            cr.scenes[sid] = cr.build(sid, func, bindings, parent)
        except RecursionError:
            world.errors.append({"file": cr.rel, "stage": "build", "error": f"{sid}: recursion"})
        except Exception as e:
            world.errors.append({"file": cr.rel, "stage": "build", "error": f"{sid}: {type(e).__name__}: {e}"})
        done += 1
        if done % 2000 == 0:
            print(f"  {done} scenes...", flush=True)
    print(f"built {done} scenes in {time.time()-t0:.1f}s", flush=True)

    # write packs
    rippa = os.path.join(a.out, "rippa", "cocx_full")
    os.makedirs(rippa, exist_ok=True)
    all_rows, per_class, todo_counter = [], [], Counter()
    all_ids = set()
    packs = OrderedDict()
    for cls, cr in world.classes.items():
        if not cr.scenes:
            continue
        txt, rows = pack_text(cr)
        sub = cr.rel.split("Scenes/", 1)[1].split("/")
        group = sub[0] if len(sub) > 1 else "Core"
        if group in ("Areas", "NPCs", "Places", "Dungeons") and len(sub) > 2:
            group += "_" + sub[1]  # split the big folders one level further
        packs.setdefault(group, []).append(txt.replace("<<<PACK>>>\n", "", 1))
        per_class.append((cr.rel, cls, len(rows), sum(r[1] for r in rows)))
        for r in rows:
            all_ids.add(r[0])
            for t in r[3]:
                todo_counter[re.sub(r"\(.*", "(…)", t)[:70]] += 1
        all_rows += rows

    for group, parts in packs.items():
        open(os.path.join(rippa, group + ".md"), "w", encoding="utf-8").write("<<<PACK>>>\n" + "\n".join(parts))

    # dangling gotos (targets not ripped) -> report
    dangling = Counter()
    for cls, cr in world.classes.items():
        for c in cr.scenes.values():
            for ch in c.choices:
                g = ch["goto"]
                if not g.startswith("@") and g not in all_ids:
                    dangling[g] += 1

    # data tables
    data = os.path.join(a.out, "cocx_data")
    os.makedirs(data, exist_ok=True)
    cc = os.path.join(root, "classes", "classes")
    tables = {
        "flags.json": rip_flags(os.path.join(cc, "GlobalFlags", "kFLAGS.as")),
        "perks.json": rip_perks(os.path.join(cc, "PerkLib.as")),
        "status_effects.json": rip_status(os.path.join(cc, "StatusEffects.as")),
    }
    monsters = OrderedDict()
    for cls, cr in world.classes.items():
        if "initStrTouSpeInte" in cr.src or ("extends" in cr.src and "this.short" in cr.src):
            try:
                mon = rip_monster(cr, world)
            except Exception as e:
                world.errors.append({"file": cr.rel, "stage": "monster", "error": str(e)})
                mon = None
            if mon:
                monsters[cls] = mon
    tables["monsters.json"] = monsters
    tables["helpers.json"] = world.helpers
    for name, t in tables.items():
        json.dump(t, open(os.path.join(data, name), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    # Appearance / body field packets (Character tab + stills).
    try:
        from rip_appearance_bands import rip_cups, BODY_FIELDS, HIP_BANDS, BUTT_BANDS, HAIR_LENGTH_BANDS
        appearance = os.path.join(cc, "Appearance.as")
        cups = rip_cups(appearance) if os.path.isfile(appearance) else []
        json.dump(
            {"source": "CoCX Appearance.as", "breastCups": cups, "hips": HIP_BANDS, "butt": BUTT_BANDS, "hairLength": HAIR_LENGTH_BANDS},
            open(os.path.join(data, "appearance_bands.json"), "w", encoding="utf-8"),
            indent=1,
            ensure_ascii=False,
        )
        json.dump(
            {"source": "sheet/still coc_* field list", "fields": BODY_FIELDS},
            open(os.path.join(data, "body_fields.json"), "w", encoding="utf-8"),
            indent=1,
            ensure_ascii=False,
        )
    except Exception as e:
        world.errors.append({"file": "Appearance.as", "stage": "appearance_bands", "error": str(e)})

    total_todo = sum(r[1] for r in all_rows)
    idx = ["# CoCX full rip", "", f"Source: `{base.SRC_TAG}` classes/classes/Scenes (ripped by tools/rip_cocx_all.py)", "",
           f"- Classes with scenes: {len(per_class)}",
           f"- Scenes: {len(all_rows)}",
           f"- Unconverted spots (todo): {total_todo}",
           f"- Files that failed: {len(world.errors)} (see _errors.json)",
           f"- Choices pointing at scenes that were not ripped: {sum(dangling.values())} ({len(dangling)} targets)",
           f"- Value helpers compiled: {len(world.helpers)} (content/cocx_data/helpers.json)",
           f"- Data tables: flags {len(tables['flags.json'])}, perks {len(tables['perks.json'])}, status effects {len(tables['status_effects.json'])}, monsters {len(monsters)}",
           "", "## Most common unconverted calls", "", "| count | call |", "|---|---|"]
    idx += [f"| {n} | `{k.replace('|', '/')}` |" for k, n in todo_counter.most_common(60)]
    idx += ["", "## Per class", "", "| file | scenes | todo |", "|---|---|---|"]
    idx += [f"| {rel} | {n} | {t} |" for rel, cls, n, t in sorted(per_class)]
    open(os.path.join(rippa, "_index.md"), "w", encoding="utf-8").write("\n".join(idx) + "\n")
    json.dump({"errors": world.errors, "dangling": dangling.most_common()}, open(os.path.join(rippa, "_errors.json"), "w"), indent=1)
    print("\n".join(idx[:10]))
    print(f"total {time.time()-t0:.1f}s")


if __name__ == "__main__":
    sys.setrecursionlimit(20000)
    main()
