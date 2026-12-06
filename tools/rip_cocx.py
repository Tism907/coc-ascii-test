#!/usr/bin/env python3
"""
rip_cocx.py - CoCX (AS3) scene ripper for the ASCII proto.

Reads one CoCX scene class (e.g. ImpScene.as) and writes one scene file per
function into content/rippa/<npc>/, in the format src/scenes/scene.ts parses:

    ---
    id: "imp_victory"
    npc: "imps"
    image: null
    gates: []
    effects: [...]
    choices: [{"label": "Kill Him", "goto": "kill_imp"}, ...]
    next: null
    source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:22"
    todo: 0
    ---
    text with [if (cond)]...[else]...[/if] and [$ expr]

What it understands (everything else becomes a counted todo('...') that
evaluates false at runtime and is listed under the scene, never a silent false):
  - outputText(...) with string concatenation, ternaries and descript calls
  - if / else if / else, early `return`, local `var`s, nested functions
  - menu/addButton/addButtonIfTrue/addButtonDisabled, curry(f, v),
    sceneHunter.selectLossMenu/selectWinMenu, doNext, cleanupAfterCombat
  - dynStats, flags[kFLAGS.X] (=, +=, -=, ++, --), player.hasPerk/hasStatusEffect,
    body queries (hasCock, cockThatFits, biggestTitSize, ...), rand(n)
  - side effects the runner implements as `fx name(args)` (sexReward, cuntChange,
    knockUp, createPerk, ...)

Usage:
  python tools/rip_cocx.py <CoCX root> classes/classes/Scenes/Monsters/ImpScene.as --npc imps --out content/rippa
"""
import argparse, json, os, re, sys
from collections import OrderedDict

SRC_TAG = "CoCX-0.8.62"

# ============================================================ lexer
TOK = re.compile(r"""
  (?P<ws>[\s\x00-\x08\x0e-\x1f]+)
 |(?P<lc>//[^\n]*)
 |(?P<bc>/\*.*?\*/)
 |(?P<num>0x[0-9a-fA-F]+|\d+\.\d*|\.\d+|\d+)
 |(?P<str>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')
 |(?P<id>[A-Za-z_$][\w$]*)
 |(?P<op>===|!==|>>>=|<<=|>>=|>>>|\+\+|--|&&=|\|\|=|\+=|-=|\*=|/=|%=|\|=|&=|\^=|==|!=|<=|>=|&&|\|\||<<|>>|[{}()\[\];,.?:~!%^&*+\-=/<>|@])
""", re.S | re.X)


class T:
    __slots__ = ("k", "v", "line", "pos")

    def __init__(s, k, v, line, pos):
        s.k, s.v, s.line, s.pos = k, v, line, pos

    def __repr__(s):
        return f"{s.k}:{s.v}"


def lex(src):
    out, i, line = [], 0, 1
    while i < len(src):
        m = TOK.match(src, i)
        if not m:
            raise SyntaxError(f"lex error line {line}: {src[i:i+30]!r}")
        k = m.lastgroup
        v = m.group(k)
        if k not in ("ws", "lc", "bc"):
            out.append(T(k, v, line, i))
        line += v.count("\n")
        i = m.end()
    out.append(T("end", "", line, i))
    return out


def unquote(s):
    body = s[1:-1]
    return re.sub(r"\\(.)", lambda m: {"n": "\n", "t": "\t", "r": "", '"': '"', "'": "'", "\\": "\\"}.get(m.group(1), m.group(1)), body)


# ============================================================ AST
# expressions are tuples: ("num",v) ("str",s) ("name",n) ("mem",obj,name) ("idx",obj,e)
# ("call",fn,args) ("new",expr) ("un",op,a) ("post",op,a) ("bin",op,a,b) ("tern",c,a,b)
# ("assign",op,target,value) ("arr",[items]) ("func",FuncDecl) ("obj",)
# statements: ("block",[s]) ("if",c,then,else) ("var",name,expr|None) ("expr",e)
# ("return",e) ("func",FuncDecl) ("raw",text) ("switch",...)

class FuncDecl:
    def __init__(s, name, params, body, line):
        s.name, s.params, s.body, s.line = name, params, body, line
        s.ret = None


BIN_PREC = {
    "||": 1, "&&": 2, "|": 3, "^": 4, "&": 5,
    "==": 6, "!=": 6, "===": 6, "!==": 6,
    "<": 7, ">": 7, "<=": 7, ">=": 7, "is": 7, "as": 7, "in": 7, "instanceof": 7,
    "<<": 8, ">>": 8, ">>>": 8,
    "+": 9, "-": 9, "*": 10, "/": 10, "%": 10,
}
ASSIGN_OPS = {"=", "+=", "-=", "*=", "/=", "%=", "||=", "&&=", "|=", "&=", "^="}


class Parser:
    def __init__(s, toks, src):
        s.t, s.i, s.src = toks, 0, src

    def peek(s, o=0):
        return s.t[min(s.i + o, len(s.t) - 1)]

    def next(s):
        tok = s.t[s.i]
        s.i += 1
        return tok

    def at(s, v, k=None):
        tok = s.peek()
        return tok.v == v and (k is None or tok.k == k)

    def eat(s, v):
        if not s.at(v):
            tok = s.peek()
            raise SyntaxError(f"line {tok.line}: expected {v!r}, got {tok.v!r}")
        return s.next()

    def opt(s, v):
        if s.at(v):
            s.next()
            return True
        return False

    # ---------------- statements
    def skip_type(s):
        if s.opt(":"):
            if s.at("*="):  # "locals:*=null" lexes as *=
                s.peek().v = "="
                return
            if s.at("*"):
                s.next()
            else:
                s.next()
                while s.at(".") or s.at("<"):
                    if s.opt("."):
                        if s.at("<"):
                            s.skip_angle()
                        else:
                            s.next()
                    else:
                        s.skip_angle()

    def skip_angle(s):
        depth = 0
        while True:
            tok = s.next()
            if tok.v == "<":
                depth += 1
            elif tok.v == ">":
                depth -= 1
                if depth == 0:
                    return
            elif tok.v == ">>":
                depth -= 2
                if depth <= 0:
                    return

    def parse_function(s, line):
        name = s.next().v if s.peek().k == "id" and not s.at("(") else ""
        if name in ("get", "set") and s.peek().k == "id":
            name = s.next().v
        params = []
        if not s.at("("):  # CoCX typo: "function name:void {"
            s.skip_type()
            return FuncDecl(name, params, s.block(), line)
        s.eat("(")
        while not s.at(")"):
            while s.opt("."):
                pass
            pname = s.next().v
            s.skip_type()
            default = None
            if s.opt("="):
                default = s.assign()
            params.append((pname, default))
            if not s.opt(","):
                break
        s.eat(")")
        ret = s.peek(1).v if s.at(":") else None
        s.skip_type()
        body = s.block()
        f = FuncDecl(name, params, body, line)
        f.ret = ret
        return f

    def block(s):
        s.eat("{")
        out = []
        while not s.at("}"):
            out.append(s.stmt())
        s.eat("}")
        return ("block", out)

    def stmt(s):
        tok = s.peek()
        if tok.v == "{":
            return s.block()
        if tok.v == ";":
            s.next()
            return ("block", [])
        if tok.k == "id":
            if tok.v == "function":
                s.next()
                return ("func", s.parse_function(tok.line))
            if tok.v == "if":
                s.next()
                s.eat("(")
                c = s.expr()
                s.eat(")")
                th = s.stmt()
                el = None
                if s.at("else"):
                    s.next()
                    el = s.stmt()
                return ("if", c, th, el, tok.line)
            if tok.v in ("var", "const"):
                s.next()
                decls = []
                while True:
                    name = s.next().v
                    s.skip_type()
                    val = s.assign() if s.opt("=") else None
                    decls.append(("var", name, val))
                    if not s.opt(","):
                        break
                s.opt(";")
                return ("block", decls) if len(decls) > 1 else decls[0]
            if tok.v == "return":
                s.next()
                e = None if s.at(";") or s.at("}") else s.expr()
                s.opt(";")
                return ("return", e)
            if tok.v == "switch":
                return s.switch_stmt()
            if tok.v in ("for", "while", "do", "try"):
                return s.raw_stmt()
            if tok.v in ("break", "continue"):
                s.next()
                s.opt(";")
                return ("raw", tok.v)
        e = s.expr()
        s.opt(";")
        return ("expr", e, tok.line)

    def switch_stmt(s):
        """switch -> if/else-if chain (cases are assumed to end in break/return)."""
        line = s.next().line
        s.eat("(")
        subj = s.expr()
        s.eat(")")
        s.eat("{")
        cases = []  # (values|None, stmts)
        cur = None
        while not s.at("}"):
            if s.at("case"):
                s.next()
                v = s.expr()
                s.eat(":")
                if cur is not None and not cur[1]:
                    cur[0].append(v)  # fallthrough: case a: case b:
                else:
                    cur = ([v], [])
                    cases.append(cur)
            elif s.at("default"):
                s.next()
                s.eat(":")
                cur = (None, [])
                cases.append(cur)
            else:
                st = s.stmt()
                if st == ("raw", "break"):
                    continue
                cur[1].append(st)
        s.eat("}")
        chain = None
        for vals, stmts in reversed(cases):
            if vals is None:
                chain = ("block", stmts)
                continue
            cnd = None
            for v in vals:
                t = ("bin", "==", subj, v)
                cnd = t if cnd is None else ("bin", "||", cnd, t)
            chain = ("if", cnd, ("block", stmts), chain, line)
        return chain or ("block", [])

    def raw_stmt(s):
        start = s.peek()
        kw = s.next().v
        if kw == "for" and s.at("each"):
            s.next()
        # consume header (...) then body statement; for do: body then while(...)
        if kw == "do":
            s.stmt()
            s.eat("while")
            s.skip_parens()
            s.opt(";")
        elif kw == "try":
            s.block()
            while s.at("catch") or s.at("finally"):
                s.next()
                if s.at("("):
                    s.skip_parens()
                s.block()
        else:
            s.skip_parens()
            if kw == "switch":
                s.skip_braces()
            else:
                s.stmt()
        end = s.peek()
        return ("raw", s.src[start.pos:end.pos].strip(), start.line)

    def skip_parens(s):
        s.eat("(")
        d = 1
        while d:
            v = s.next().v
            d += (v == "(") - (v == ")")

    def skip_braces(s):
        s.eat("{")
        d = 1
        while d:
            v = s.next().v
            d += (v == "{") - (v == "}")

    # ---------------- expressions
    def expr(s):
        e = s.assign()
        while s.at(","):  # comma operator (rare)
            s.next()
            e = s.assign()
        return e

    def assign(s):
        lhs = s.ternary()
        if s.peek().v in ASSIGN_OPS and s.peek().k == "op":
            op = s.next().v
            return ("assign", op, lhs, s.assign())
        return lhs

    def ternary(s):
        c = s.binary(1)
        if s.opt("?"):
            a = s.assign()
            s.eat(":")
            b = s.assign()
            return ("tern", c, a, b)
        return c

    def binary(s, minp):
        a = s.unary()
        while True:
            tok = s.peek()
            p = BIN_PREC.get(tok.v)
            if p is None or p < minp or (tok.k == "id" and tok.v not in ("is", "as", "in", "instanceof")):
                return a
            s.next()
            if tok.v == "as":
                s.next()
                continue
            b = s.binary(p + 1)
            a = ("bin", tok.v, a, b)

    def unary(s):
        tok = s.peek()
        if tok.v in ("!", "-", "+", "~") and tok.k == "op":
            s.next()
            return ("un", tok.v, s.unary())
        if tok.v in ("++", "--"):
            s.next()
            return ("assign", "+=" if tok.v == "++" else "-=", s.unary(), ("num", 1))
        if tok.v in ("typeof", "delete", "void") and tok.k == "id":
            s.next()
            return ("un", tok.v, s.unary())
        return s.postfix()

    def postfix(s):
        e = s.primary()
        while True:
            if s.at("."):
                s.next()
                e = ("mem", e, s.next().v)
            elif s.at("["):
                s.next()
                i = s.expr()
                s.eat("]")
                e = ("idx", e, i)
            elif s.at("("):
                s.next()
                args = []
                while not s.at(")"):
                    args.append(s.assign())
                    if not s.opt(","):
                        break
                s.eat(")")
                e = ("call", e, args)
            elif s.peek().v in ("++", "--") and s.peek().k == "op":
                op = s.next().v
                e = ("assign", "+=" if op == "++" else "-=", e, ("num", 1))
            else:
                return e

    def primary(s):
        tok = s.next()
        if tok.k == "num":
            return ("num", float(int(tok.v, 16)) if tok.v.startswith("0x") else float(tok.v))
        if tok.k == "str":
            return ("str", unquote(tok.v))
        if tok.v == "(":
            e = s.expr()
            s.eat(")")
            return e
        if tok.v == "[":
            items = []
            while not s.at("]"):
                items.append(s.assign())
                if not s.opt(","):
                    break
            s.eat("]")
            return ("arr", items)
        if tok.v == "{":
            d = 1
            while d:
                v = s.next().v
                d += (v == "{") - (v == "}")
            return ("obj",)
        if tok.k == "id":
            if tok.v == "new":
                target = s.postfix_no_call()
                args = []
                if s.at("("):
                    s.next()
                    while not s.at(")"):
                        args.append(s.assign())
                        if not s.opt(","):
                            break
                    s.eat(")")
                return ("new", target, args)
            if tok.v == "function":
                return ("func", s.parse_function(tok.line))
            if tok.v in ("true", "false"):
                return ("bool", tok.v == "true")
            if tok.v in ("null", "undefined"):
                return ("null",)
            return ("name", tok.v)
        raise SyntaxError(f"line {tok.line}: unexpected {tok.v!r}")

    def postfix_no_call(s):
        e = ("name", s.next().v)
        while s.at("."):
            s.next()
            if s.at("<"):  # Vector.<T>
                s.skip_angle()
                continue
            e = ("mem", e, s.next().v)
        return e


def src_of(e):
    """Rebuild readable AS3-ish source for todo() labels."""
    k = e[0]
    if k == "num":
        v = e[1]
        return str(int(v)) if v == int(v) else str(v)
    if k == "str":
        return json.dumps(e[1])[:40]
    if k == "bool":
        return "true" if e[1] else "false"
    if k == "null":
        return "null"
    if k == "name":
        return e[1]
    if k == "mem":
        return f"{src_of(e[1])}.{e[2]}"
    if k == "idx":
        return f"{src_of(e[1])}[{src_of(e[2])}]"
    if k == "call":
        return f"{src_of(e[1])}({', '.join(src_of(a) for a in e[2])})"
    if k == "new":
        return f"new {src_of(e[1])}()"
    if k == "un":
        return f"{e[1]}{src_of(e[2])}"
    if k == "bin":
        return f"{src_of(e[2])} {e[1]} {src_of(e[3])}"
    if k == "tern":
        return f"{src_of(e[1])} ? {src_of(e[2])} : {src_of(e[3])}"
    if k == "assign":
        return f"{src_of(e[2])} {e[1]} {src_of(e[3])}"
    if k == "arr":
        return "[...]"
    return k


# ============================================================ translation tables
BREAST_CUPS = ["flat", "A", "B", "C", "D", "DD", "big DD", "E", "big E", "EE", "big EE", "F", "big F", "FF",
               "big FF", "G", "big G", "GG", "big GG", "H", "big H", "HH", "big HH", "HHH", "I", "big I", "II"]

# player.<prop> (no call) -> expr
PLAYER_PROPS = {
    "lust": "player.lust", "cor": "player.cor", "lib": "player.lib", "sens": "player.sens",
    "str": "player.str", "tou": "player.tou", "spe": "player.spe", "inte": "player.inte", "wis": "player.wis",
    "HP": "player.hp", "gems": "player.gems", "level": "player.level", "fatigue": "player.fatigue",
    "tallness": "player.tallness", "femininity": "player.femininity", "gender": "gender()",
    "balls": "balls()", "ballSize": "player.ballSize", "inHeat": "player.inHeat", "inRut": "player.inRut",
    "hunger": "player.hunger", "teaseLevel": "player.teaseLevel",
}
# player.<method>(args) -> helper(args)  (implemented in body.ts / runner.ts)
PLAYER_METHODS = {
    "hasCock", "hasVagina", "isTaur", "hasBalls", "cockThatFits", "biggestTitSize", "cumQ",
    "hasFuckableNipples", "canOvipositBee", "isGoblinoid", "isAlraune", "isLiliraune", "isNaga",
    "hasVisiblePregnancy", "canGetPregnant", "isPregnant", "vaginalCapacity", "analCapacity",
    "cockTotal", "biggestLactation", "lactationQ", "thickestCockThickness", "biggestCockIndex",
    "smallestCockIndex", "hasKnot", "hasBreasts", "totalNipples", "maxLust", "maxOverLust", "maxHP",
    "growCock", "longestCockLength", "lastGrow",
    "corruptionTolerance", "enemiesKillCount", "countCocksWithType", "findCockWithType", "bRows",
    "isLactating", "hasSheath", "isBiped", "hasTail", "isFemale", "isMale", "isHerm", "isGenderless",
    "cockArea", "cockLength", "cockThickness", "hasPartialCoat", "corruptionTolerance", "isGoo",
    "averageNipplesPerBreast", "hasMuzzle", "hasBeard",
}
# player.<method>(...) as a statement -> fx effect (runner.ts FX table)
PLAYER_FX = {
    "sexReward", "cuntChange", "buttChange", "knockUp", "orgasm", "createPerk", "removePerk",
    "createStatusEffect", "removeStatusEffect", "refillHunger", "boostLactation", "growTits",
    "slimeFeed", "milked", "takePhysDamage", "takeLustDamage", "HPChange", "addPerkValue",
    "purifyDemonBonus", "QueenOfTheForestDemonBonus", "addCurse", "destroyItems", "consumeItem",
    "dumpEggs", "addStatusValue", "changeStatusValue", "growCock",
}
DYN_STATS = {"str": "str", "tou": "tou", "spe": "spe", "int": "inte", "inte": "inte", "wis": "wis",
             "lib": "lib", "sen": "sens", "sens": "sens", "lus": "lust", "lust": "lust", "cor": "cor"}
TO_CAMP = {"cleanupAfterCombat", "camp.returnToCampUseOneHour", "camp.returnToCampUseTwoHours",
           "camp.returnToCampUseFourHours", "camp.returnToCampUseEightHours", "explorer.done",
           "SceneLib.camp.returnToCampUseOneHour", "combat.cleanupAfterCombatImpl",
           "SceneLib.combat.cleanupAfterCombatImpl", "playerMenu", "camp.returnToCamp"}
# text calls -> markup
TEXT_CALLS = {
    "cockDescript": lambda a: f"[$ desc('cock', {a[0] if a else '0'})]",
    "multiCockDescript": lambda a: "[cocks]", "multiCockDescriptLight": lambda a: "[cocks]",
    "vaginaDescript": lambda a: "[vag]", "clitDescript": lambda a: "[clit]",
    "assholeDescript": lambda a: "[asshole]", "ballsDescript": lambda a: "[balls]",
    "ballsDescriptLight": lambda a: "[balls]", "sackDescript": lambda a: "[sack]",
    "nippleDescript": lambda a: "[nipple]", "breastDescript": lambda a: "[breasts]",
    "allBreastsDescript": lambda a: "[allbreasts]", "chestDesc": lambda a: "[chest]",
    "hipDescript": lambda a: "[hips]", "buttDescript": lambda a: "[butt]",
    "hairDescript": lambda a: "[hair]", "faceDescript": lambda a: "[face]", "legs": lambda a: "[legs]",
    "feet": lambda a: "[feet]", "skin": lambda a: "[skin]",
    "biggestBreastSizeDescript": lambda a: "[breasts]", "eAssholeDescript": lambda a: "[monster asshole]",
    "eCockDescript": lambda a: "[monster cock]", "cockHead": lambda a: "[cockhead]",
    "skinDesc": lambda a: "[skin]", "hairDescription": lambda a: "[hair]",
}
COCK_NOUNS = {"HUMAN": "cock", "HORSE": "horse-cock", "DOG": "dog-cock", "DEMON": "demon-cock",
              "TENTACLE": "tentacle-cock", "CAT": "cat-cock", "LIZARD": "lizard-cock", "ANEMONE": "anemone-cock",
              "KANGAROO": "kangaroo-cock", "DRAGON": "dragon-cock", "BEE": "bee-cock", "PIG": "pig-cock",
              "AVIAN": "bird-cock", "FOX": "fox-cock", "WOLF": "wolf-cock"}
TEXT_PROPS = {"player.shieldName": "[shield]", "player.weaponName": "[weapon]", "player.armorName": "[armor]",
              "player.bodyColor": "[skin color]", "player.skinDesc": "[skin]", "player.hairColor": "[hair color]",
              "player.hairLength": "[$ player.hairLength]", "player.skinTone": "[skin color]",
              "player.legs": "[legs]", "player.feet": "[feet]"}
VAGINA_CONSTS = {"LOOSENESS_TIGHT": 0, "LOOSENESS_NORMAL": 1, "LOOSENESS_LOOSE": 2, "LOOSENESS_GAPING": 3,
                 "LOOSENESS_GAPING_WIDE": 4, "LOOSENESS_LEVEL_CLOWN_CAR": 5, "WETNESS_DRY": 0, "WETNESS_NORMAL": 1,
                 "WETNESS_WET": 2, "WETNESS_SLICK": 3, "WETNESS_DROOLING": 4, "WETNESS_SLAVERING": 5}
IGNORE_CALLS = {"clearOutput", "menu", "flushOutputTextToGUI", "spriteSelect", "sceneHunter.print",
                "statScreenRefresh", "showStats", "hideMenus", "mainView.hideMenuButton",
                "awardAchievement", "SceneLib.uniqueSexScene.pcUSSPreChecksV2", "images.showImage",
                "monster.createStatusEffect", "monster.removeStatusEffect", "saveContent",
                "mainView.statsView.showStatUp", "mainView.statsView.showStatDown", "endEncounter",
                "sceneHunter.other", "player.addStatusValue", "player.changeStatusValue"}


def snake(name):
    s = re.sub(r"(?<=[a-z0-9])([A-Z])", r"_\1", name)
    s = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1_\2", s)
    return re.sub(r"_+", "_", s).lower().strip("_")


def dotted(e):
    """'a.b.c' for ('mem',('mem',('name','a'),'b'),'c'), else None."""
    if e[0] == "name":
        d = e[1]
    elif e[0] == "mem":
        base = dotted(e[1])
        d = base and f"{base}.{e[2]}"
    else:
        return None
    if d and d.startswith("game.player."):
        return "player." + d[len("game.player."):]
    return d


def js(v):
    return json.dumps(v)


# ============================================================ scene builder
class Ctx:
    """Per-scene accumulation."""

    def __init__(s, rip, fid, func, bindings):
        s.rip, s.fid, s.func, s.bind = rip, fid, func, dict(bindings)
        s.locals = {}          # local var -> translated expr string
        s.local_funcs = {}     # nested function name -> FuncDecl
        s.todo = 0
        s.todos = []
        s.image = None
        s.next = None
        s.choices = []
        s.text = []            # list of str | ("if", cond, [..], [..])
        s.effects = []         # list of effect | {"op":"if",...}
        s.inline_depth = 0


class EffSink:
    """Effects are written into the text stream as ("do", effect) so they run in
    source order with the text (CoC is sequential: flags++ then `if (count >= 10)`)."""

    def __init__(s, items):
        s.items = items

    def append(s, e):
        s.items.append(("do", e))

    def __bool__(s):
        return True


class Ripper:
    def __init__(s, path, rel, npc):
        s.path, s.rel, s.npc = path, rel, npc
        s.src = open(path, encoding="utf-8", errors="replace").read().replace("\ufeff", "")
        s.funcs = OrderedDict()
        s.scenes = OrderedDict()
        s.pending = []
        s.parse_class()

    def parse_class(s):
        toks = lex(s.src)
        p = Parser(toks, s.src)
        # walk tokens, parse every `function name(` at class-member level
        while p.peek().k != "end":
            tok = p.peek()
            if tok.v == "function" and p.peek(1).k == "id":
                p.next()
                f = p.parse_function(tok.line)
                if f.name:
                    s.funcs[f.name] = f
            else:
                p.next()

    # ------------------------------------------------ ids
    def scene_id(s, fname, bindings=None, parent=None):
        base = snake(fname) if parent is None else f"{snake(parent)}__{snake(fname)}"
        if bindings:
            base += "__" + "_".join(re.sub(r"\W", "", str(v)) for v in bindings.values())
        return base

    def request(s, fname, bindings=None, parent=None, decl=None):
        sid = s.scene_id(fname, bindings, parent)
        if sid not in s.scenes and all(p[0] != sid for p in s.pending):
            s.pending.append((sid, fname, bindings or {}, parent, decl))
        return sid

    # ------------------------------------------------ driver
    def rip(s, roots, binds=None):
        binds = binds or {}
        for r in roots:
            specs = binds.get(r)
            if specs:
                for b in specs:
                    s.request(r, b)
            else:
                s.request(r)
        while s.pending:
            sid, fname, bindings, parent, decl = s.pending.pop(0)
            func = decl or s.funcs.get(fname)
            if func is None:
                continue
            s.scenes[sid] = s.build(sid, func, bindings, parent)
        return s.scenes

    def build(s, sid, func, bindings, parent):
        c = Ctx(s, sid, func, {})
        c.parent = parent
        # bind params: explicit bindings by position name, else defaults
        for idx, (pname, default) in enumerate(func.params):
            if pname in bindings:
                c.locals[pname] = s.lit(bindings[pname])
            elif default is not None:
                c.locals[pname] = s.cond(c, default)
            else:
                c.locals[pname] = "0"
        stmts = func.body[1]
        # hoist nested function declarations
        for st in stmts:
            if st[0] == "func":
                c.local_funcs[st[1].name] = st[1]
        s.block(c, stmts, cond=None, text=c.text, eff=EffSink(c.text))
        return c

    @staticmethod
    def lit(v):
        if isinstance(v, bool):
            return "true" if v else "false"
        if isinstance(v, (int, float)):
            return str(int(v)) if v == int(v) else str(v)
        return js(v)

    # ------------------------------------------------ statements
    def terminates(s, c, st):
        if st is None:
            return False
        k = st[0]
        if k == "return":
            return True
        if k == "block":
            return bool(st[1]) and s.terminates(c, st[1][-1])
        if k == "if":
            return s.terminates(c, st[2]) and s.terminates(c, st[3])
        if k == "expr":
            e = st[1]
            if e[0] == "call":
                tgt = s.call_target(c, e[1])
                if tgt and tgt[0] == "scene" and s.is_new_screen(c, tgt):
                    return True
        return False

    def block(s, c, stmts, cond, text, eff):
        stmts = list(stmts)
        i = 0
        while i < len(stmts):
            st = stmts[i]
            if st[0] == "if" and s.terminates(c, st[2]) and not s.terminates(c, st[3]):
                rest = stmts[i + 1:]
                else_part = (st[3][1] if st[3] and st[3][0] == "block" else ([st[3]] if st[3] else [])) + rest
                s.if_stmt(c, st[1], ("block", st[2][1] if st[2][0] == "block" else [st[2]]), ("block", else_part), cond, text, eff)
                return
            s.stmt(c, st, cond, text, eff)
            if s.terminates(c, st):
                return
            i += 1

    def if_stmt(s, c, cexpr, th, el, cond, text, eff):
        cc = s.cond(c, cexpr)
        if cc == "true":
            s.block(c, th[1] if th[0] == "block" else [th], cond, text, eff)
            return
        if cc == "false":
            if el:
                s.block(c, el[1] if el[0] == "block" else [el], cond, text, eff)
            return
        t_then, t_else = [], []
        both = cc if cond is None else f"({cond}) && ({cc})"
        neg = f"!({cc})" if cond is None else f"({cond}) && !({cc})"
        s.block(c, th[1] if th[0] == "block" else [th], both, t_then, EffSink(t_then))
        if el:
            s.block(c, el[1] if el[0] == "block" else [el], neg, t_else, EffSink(t_else))
        if t_then or t_else:
            text.append(("if", cc, t_then, t_else))

    def stmt(s, c, st, cond, text, eff):
        k = st[0]
        if k == "block":
            s.block(c, st[1], cond, text, eff)
        elif k == "if":
            s.if_stmt(c, st[1], st[2], st[3], cond, text, eff)
        elif k == "var":
            if st[2] is not None:
                if st[2][0] == "func":
                    c.local_funcs[st[1]] = st[2][1]
                elif st[2][0] == "call" and dotted(st[2][1]) == "player.growCock":
                    args = ", ".join(s.cond(c, a) for a in st[2][2])
                    eff.append(f"fx growCock({args})")
                    c.locals[st[1]] = "lastGrow()"
                else:
                    c.locals[st[1]] = s.cond(c, st[2])
        elif k == "func":
            c.local_funcs[st[1].name] = st[1]
        elif k == "return":
            if st[1] is not None and st[1][0] == "call":
                s.expr_stmt(c, st[1], cond, text, eff)
        elif k == "expr":
            s.expr_stmt(c, st[1], cond, text, eff)
        elif k == "raw":
            if st[1] not in ("break", "continue"):
                s.todo(c, st[1].split("\n")[0][:60])

    def todo(s, c, what):
        what = what.replace("[", "(").replace("]", ")").replace("\"", "'")  # brackets/quotes would end the [..] tag in the scene text
        c.todo += 1
        c.todos.append(what)
        return f"todo({js(what)})"

    # ------------------------------------------------ call targets
    def call_target(s, c, fe):
        """Classify a callee: ('scene', name, parent, decl) | ('camp',) | ('ext', dotted) | None."""
        d = dotted(fe)
        if d is None:
            return None
        if d in TO_CAMP:
            return ("camp",)
        if d in c.local_funcs:
            return ("scene", d, c.fid, c.local_funcs[d])
        base = d[5:] if d.startswith("this.") else d
        if base in s.funcs:
            return ("scene", base, None, None)
        if "." in d and (d.startswith("SceneLib.") or d.split(".")[0] in ("camp", "combat", "inventory")):
            return ("ext", d)
        return None

    def is_new_screen(s, c, tgt):
        decl = tgt[3] or s.funcs.get(tgt[1])
        if not decl or not decl.body[1]:
            return False
        first = decl.body[1][0]
        return first[0] == "expr" and first[1][0] == "call" and dotted(first[1][1]) == "clearOutput"

    def goto_of(s, c, e, bindings=None):
        """Translate a button/doNext target expression into a scene id or @camp."""
        if e[0] == "null":
            return "@camp"
        if e[0] == "call" and dotted(e[1]) == "curry" and e[2]:
            tgt = s.call_target(c, e[2][0])
            if tgt and tgt[0] == "scene":
                decl = tgt[3] or s.funcs.get(tgt[1])
                b = {}
                for (pname, _), av in zip(decl.params, e[2][1:]):
                    b[pname] = s.const(c, av)
                return s.request(tgt[1], b, tgt[2], tgt[3])
            return s.goto_of(c, e[2][0])
        if e[0] == "tern":
            # back == null ? cleanupAfterCombat : back
            return s.goto_of(c, e[2]) if e[2][0] != "name" or e[2][1] not in c.locals else s.goto_of(c, e[3])
        if e[0] == "func":
            sid = s.request(f"anon{e[1].line}", None, c.fid, e[1])
            return sid
        tgt = s.call_target(c, e)
        if tgt is None:
            if e[0] == "name" and e[1] in c.locals:
                return "@camp"
            return "@ext:" + (dotted(e) or src_of(e))
        if tgt[0] == "camp":
            return "@camp"
        if tgt[0] == "ext":
            return "@ext:" + tgt[1]
        return s.request(tgt[1], None, tgt[2], tgt[3])

    def const(s, c, e):
        if e[0] == "num":
            return int(e[1]) if e[1] == int(e[1]) else e[1]
        if e[0] == "str":
            return e[1]
        if e[0] == "bool":
            return e[1]
        return src_of(e)

    # ------------------------------------------------ expression statements
    def expr_stmt(s, c, e, cond, text, eff):
        k = e[0]
        if k == "assign":
            s.assignment(c, e, eff)
            return
        if k == "tern":
            # cond ? a() : b()
            s.if_stmt(c, e[1], ("block", [("expr", e[2], 0)]), ("block", [("expr", e[3], 0)]), cond, text, eff)
            return
        if k != "call":
            s.todo(c, src_of(e)[:60])
            return
        fe, args = e[1], e[2]
        if fe[0] == "mem" and fe[1][0] == "call":
            # builder chains: addButton(...).hint(..).disableIf(c, ..).disable(..)
            disable = []
            node = e
            while node[0] == "call" and node[1][0] == "mem" and node[1][1][0] == "call":
                meth = node[1][2]
                if meth == "disableIf" and node[2]:
                    disable.append(node[2][0])
                elif meth == "disable":
                    disable.append(("bool", True))
                elif meth not in ("hint", "icon", "requireLust", "requireCock", "requireVagina"):
                    pass
                node = node[1][1]
            inner_d = dotted(node[1]) or ""
            inner_name = inner_d.split(".")[-1]
            if inner_name in ("addButton", "addButtonIfTrue") and len(node[2]) >= 3:
                extra = None
                for de in disable:
                    neg = ("un", "!", de)
                    extra = neg if extra is None else ("bin", "&&", extra, neg)
                if extra is not None:
                    a = list(node[2])
                    if inner_name == "addButtonIfTrue" and len(a) >= 5:
                        a[4] = ("bin", "&&", a[4], extra)
                        s.button(c, inner_name, a, cond)
                    else:
                        s.button(c, "addButtonIfTrue", [a[0], a[1], a[2], ("str", ""), extra], cond)
                else:
                    s.button(c, inner_name, node[2], cond)
                return
        d = dotted(fe) or ""
        name = d.split(".")[-1]
        if d in IGNORE_CALLS or name in ("clearOutput", "menu", "spriteSelect", "print"):
            return
        if d == "outputText" or d == "rawOutputText":
            if args:
                if args[0][0] == "call" and dotted(args[0][1]) == "images.showImage":
                    c.image = c.image or s.const(c, args[0][2][0]) if args[0][2] else c.image
                    return
                text.extend(s.text_expr(c, args[0]))
            return
        if name in ("addButton", "addButtonIfTrue", "addButtonDisabled", "button"):
            s.button(c, name, args, cond)
            return
        if name in ("selectLossMenu", "selectWinMenu") and args and args[0][0] == "arr":
            for row in args[0][1]:
                if row[0] != "arr" or len(row[1]) < 3:
                    continue
                items = row[1]
                lbl = s.const(c, items[1])
                cnd = s.cond(c, items[4]) if len(items) > 4 else None
                s.add_choice(c, lbl, s.goto_of(c, items[2]), cond, cnd)
            if len(args) > 1:
                text.extend(s.text_expr(c, args[1]))
            return
        if d == "doNext" and args:
            g = s.goto_of(c, args[0])
            if cond is None:
                c.next = g
            else:
                eff.append(f"goto {g}")
            return
        if d == "dynStats" or d == "player.dynStats":
            for i in range(0, len(args) - 1, 2):
                key = s.const(c, args[i])
                if not isinstance(key, str):
                    continue
                op = "+="
                if key.endswith("="):
                    key, op = key[:-1], "="
                stat = DYN_STATS.get(key.rstrip("+-*"))
                val = s.cond(c, args[i + 1])
                if stat:
                    eff.append(f"stat {stat} {op} {val}")
                elif key.rstrip("+-*") == "hunger":
                    eff.append(f"field stat_hunger {op} {val}")
                else:
                    s.todo(c, f"dynStats {key}")
            return
        if d == "startCombat" and args:
            eff.append(f"combat {src_of(args[0]).replace('new ', '').replace('()', '')}")
            return
        if d.startswith("player.") and name in PLAYER_FX:
            eff.append(f"fx {name}({', '.join(s.cond(c, a) for a in args)})")
            return
        if d in ("inventory.takeItem", "SceneLib.inventory.takeItem") and args:
            key = dotted(args[0])
            eff.append(f"fx takeItem({js(key.split('.')[-1])})" if key else f"fx takeItem({s.cond(c, args[0])})")
            if len(args) > 1:
                g = s.goto_of(c, args[1])
                if cond is None:
                    c.next = g
                else:
                    eff.append(f"goto {g}")
            return
        tgt = s.call_target(c, fe)
        if tgt is not None:
            if tgt[0] == "camp":
                eff.append("goto @camp")
                return
            if tgt[0] == "scene":
                decl = tgt[3] or s.funcs.get(tgt[1])
                if not s.is_new_screen(c, tgt) and c.inline_depth < 3 and decl is not c.func:
                    # same-screen helper: inline it (menus, shared paragraphs)
                    saved = dict(c.locals)
                    for (pname, default), av in zip(decl.params, args):
                        c.locals[pname] = s.cond(c, av)
                    for pname, default in decl.params[len(args):]:
                        c.locals[pname] = s.cond(c, default) if default is not None else "0"
                    for st in decl.body[1]:
                        if st[0] == "func":
                            c.local_funcs.setdefault(st[1].name, st[1])
                    c.inline_depth += 1
                    s.block(c, decl.body[1], cond, text, eff)
                    c.inline_depth -= 1
                    c.locals = saved
                    return
                b = {}
                for (pname, _), av in zip(decl.params, args):
                    cv = s.const(c, av)
                    if isinstance(cv, (int, float, bool)) or (av[0] == "str"):
                        b[pname] = cv
                eff.append(f"goto {s.request(tgt[1], b or None, tgt[2], tgt[3])}")
                return
            eff.append(f"goto @ext:{tgt[1]}")
            return
        s.todo(c, src_of(e)[:60])

    def assignment(s, c, e, eff):
        op, target, value = e[1], e[2], e[3]
        flag = s.flag_name(target)
        if flag:
            eff.append(f"flag {flag} {op if op in ('=', '+=', '-=') else '='} {s.cond(c, value)}")
            return
        if target[0] == "name" and op == "=" and value[0] == "call" and dotted(value[1]) == "player.growCock":
            args = ", ".join(s.cond(c, a) for a in value[2])
            eff.append(f"fx growCock({args})")
            c.locals[target[1]] = "lastGrow()"
            return
        if target[0] == "name" and target[1] in c.locals:
            if op == "=":
                c.locals[target[1]] = s.cond(c, value)
            else:
                c.locals[target[1]] = f"({c.locals[target[1]]} {op[0]} {s.cond(c, value)})"
            return
        src_t = src_of(target)
        if op in ("+=", "-="):
            val = s.cond(c, value)
            signed = val if op == "+=" else f"-({val})"
            if "vaginalLooseness" in src_t:
                eff.append(f"fx looseness('vag', {signed})")
                return
            if "analLooseness" in src_t:
                eff.append(f"fx looseness('ass', {signed})")
                return
            if "breastRating" in src_t:
                eff.append(f"fx growTits({signed})")
                return
            if "cockLength" in src_t:
                eff.append(f"fx growCock(0, {signed})")
                return
        d = dotted(target)
        if d and d.startswith("player.") and d[7:] in PLAYER_PROPS and PLAYER_PROPS[d[7:]].startswith("player."):
            eff.append(f"stat {d[7:]} {op if op in ('=', '+=', '-=') else '='} {s.cond(c, value)}")
            return
        # player.vaginas[0].virgin = false
        if target[0] == "mem" and target[2] == "virgin":
            eff.append("fx loseVirginity('cunt')")
            return
        s.todo(c, src_of(e)[:60])

    def flag_name(s, e):
        if e[0] == "idx" and dotted(e[1]) == "flags":
            k = dotted(e[2]) or ""
            if k.startswith("kFLAGS."):
                return k[7:]
        return None

    def button(s, c, d, args, cond):
        if d == "addButtonDisabled" or len(args) < 3:
            return
        label_e, fn_e = args[1], args[2]
        cnd = None
        if d == "addButtonIfTrue" and len(args) >= 5:
            cnd = s.cond(c, args[4])
        goto = s.goto_of(c, fn_e)
        if label_e[0] == "tern":
            lc = s.cond(c, label_e[1])
            a, b = s.const(c, label_e[2]), s.const(c, label_e[3])
            s.add_choice(c, a, goto, cond, f"({lc})" + (f" && ({cnd})" if cnd else ""))
            s.add_choice(c, b, goto, cond, f"!({lc})" + (f" && ({cnd})" if cnd else ""))
            return
        s.add_choice(c, s.const(c, label_e), goto, cond, cnd)

    def add_choice(s, c, label, goto, cond, cnd):
        parts = [p for p in (cond, cnd) if p and p != "true"]
        ch = {"label": str(label), "goto": goto}
        if parts:
            ch["if"] = " && ".join(f"({p})" for p in parts)
        if "false" in [p.strip("() ") for p in parts]:
            return
        c.choices.append(ch)

    # ------------------------------------------------ text
    def text_expr(s, c, e):
        """Concatenation expression -> list of text items."""
        k = e[0]
        if k == "str":
            return [e[1]]
        if k == "bin" and e[1] == "+":
            return s.text_expr(c, e[2]) + s.text_expr(c, e[3])
        if k == "tern":
            return [("if", s.cond(c, e[1]), s.text_expr(c, e[2]), s.text_expr(c, e[3]))]
        if k == "num":
            return [s.lit(e[1])]
        if k == "call":
            d = dotted(e[1]) or ""
            name = d.split(".")[-1]
            fn = TEXT_CALLS.get(name)
            if fn:
                return [fn([s.cond(c, a) for a in e[2]])]
            if d == "images.showImage":
                if e[2]:
                    c.image = c.image or s.const(c, e[2][0])
                return []
            if d == "Appearance.cockNoun" and e[2]:
                k2 = (dotted(e[2][0]) or "").split(".")[-1]
                if k2 in COCK_NOUNS:
                    return [COCK_NOUNS[k2]]
                return [f"[$ cockNoun({s.cond(c, e[2][0])})]"]
            if d == "num2Text" and e[2]:
                return [f"[$ {s.cond(c, e[2][0])}]"]
            if d == "player.mf" and len(e[2]) == 2:
                return [("if", "gender() != 2", s.text_expr(c, e[2][0]), s.text_expr(c, e[2][1]))]
        d = dotted(e)
        if d in TEXT_PROPS:
            return [TEXT_PROPS[d]]
        if d in ("monster.short", "monster.a", "monster.capitalA"):
            return {"monster.short": ["[monster]"], "monster.a": ["the "], "monster.capitalA": ["The "]}[d]
        if d == "player.short":
            return ["[name]"]
        expr = s.cond(c, e)
        return [f"[$ {expr}]"]

    @staticmethod
    def render_text(items):
        out = []
        for it in items:
            if isinstance(it, str):
                out.append(it)
            elif it[0] == "do":
                out.append(f"[do {it[1]}]")
            else:
                _, cc, a, b = it
                ra, rb = Ripper.render_text(a), Ripper.render_text(b)
                if not ra and not rb:
                    continue
                out.append(f"[if ({cc})]{ra}" + (f"[else]{rb}" if rb else "") + "[/if]")
        return "".join(out)

    # ------------------------------------------------ conditions / values
    def cond(s, c, e):
        k = e[0]
        if k == "num":
            return s.lit(e[1])
        if k == "str":
            return js(e[1])
        if k == "bool":
            return "true" if e[1] else "false"
        if k == "null":
            return "null"
        if k == "un":
            if e[1] == "!":
                inner = s.cond(c, e[2])
                return "false" if inner == "true" else "true" if inner == "false" else f"!({inner})"
            if e[1] == "-":
                return f"-({s.cond(c, e[2])})"
            return s.cond(c, e[2])
        if k == "bin":
            op = e[1]
            if op in ("is", "in", "instanceof"):
                return s.todo(c, src_of(e)[:60])
            a, b = s.cond(c, e[2]), s.cond(c, e[3])
            if op == "&&":
                if "false" in (a, b):
                    return "false"
                if a == "true":
                    return b
                if b == "true":
                    return a
            if op == "||":
                if "true" in (a, b):
                    return "true"
                if a == "false":
                    return b
                if b == "false":
                    return a
            if op in ("&", "|", "^", "<<", ">>", ">>>"):
                return s.todo(c, src_of(e)[:60])
            return f"({a} {op} {b})"
        if k == "tern":
            return f"({s.cond(c, e[1])} ? {s.cond(c, e[2])} : {s.cond(c, e[3])})"
        if k == "assign":
            return s.todo(c, src_of(e)[:60])
        flag = s.flag_name(e)
        if flag:
            return f"flag.{flag}"
        if k == "name":
            n = e[1]
            if n in c.locals:
                return c.locals[n]
            return s.todo(c, n)
        if k == "mem":
            d = dotted(e)
            if d:
                r = s.member(c, d)
                if r is not None:
                    return r
            # player.cocks[i].cockLength / breastRows[i].breastRating / vaginas[i].virgin
            if e[1][0] == "idx":
                base, idx = dotted(e[1][1]), s.cond(c, e[1][2])
                prop = e[2]
                if base == "player.cocks":
                    m = {"cockLength": "cockLength", "cockThickness": "cockThickness", "cockType": "cockType",
                         "knotMultiplier": "knotMultiplier"}.get(prop)
                    if m:
                        return f"{m}({idx})"
                if base == "player.breastRows":
                    m = {"breastRating": "breastRating", "lactationMultiplier": "lactationMultiplier",
                         "nipplesPerBreast": "nipplesPerBreast", "fuckable": "fuckableNipples"}.get(prop)
                    if m:
                        return f"{m}({idx})"
                if base == "player.vaginas":
                    m = {"virgin": "isVirgin", "vaginalWetness": "vaginalWetness", "vaginalLooseness": "vaginalLooseness"}.get(prop)
                    if m:
                        return f"{m}({idx})"
            return s.todo(c, src_of(e)[:60])
        if k == "call":
            return s.call_value(c, e)
        if k == "idx":
            return s.todo(c, src_of(e)[:60])
        return s.todo(c, src_of(e)[:60])

    def member(s, c, d):
        if d.startswith("player."):
            p = d[7:]
            if p in ("shieldName", "weaponName", "armorName", "hairLength", "clitLength", "bodyColor",
                     "corruptionTolerance"):
                return d
            if p == "ass.analLooseness":
                return "analLooseness()"
            if p in ("pregnancyType", "pregnancy2Type"):
                return "flag.preg.type" if p == "pregnancyType" else "flag.preg2.type"
            if p == "pregnancyIncubation":
                return "flag.preg.incubation"
            if p in PLAYER_PROPS:
                return PLAYER_PROPS[p]
            if p == "cocks.length":
                return "cockTotal()"
            if p == "vaginas.length":
                return "vaginaCount()"
            if p == "breastRows.length":
                return "breastRows()"
            if p == "biggestTitSize":
                return None
            return None
        if d.startswith("monster."):
            p = d[8:]
            return {"HP": "monster.hp", "lust": "monster.lust", "short": "monster.name",
                    "level": "monster.level", "lustVuln": "monster.lustVuln"}.get(p)
        if d.startswith("CockTypesEnum."):
            return js(d.split(".")[1])
        if d.startswith("PregnancyStore."):
            return js(d.split(".")[1])
        if d.startswith("PerkLib.") or d.startswith("StatusEffects."):
            return js(d.split(".")[1])
        if d.startswith("useables.") or d.startswith("consumables.") or d.startswith("shields."):
            return js(d.split(".")[1])
        if d.startswith("kFLAGS."):
            return js(d[7:])
        if d.startswith("VaginaClass.") and d[12:] in VAGINA_CONSTS:
            return str(VAGINA_CONSTS[d[12:]])
        if d in ("CoC.instance.inCombat", "inCombat"):
            return "combat.active"
        if d in ("player.shieldName", "player.weaponName", "player.armorName"):
            return d.replace("player.", "player.")
        if d == "player.ass.analLooseness":
            return "analLooseness()"
        if d in ("player.hairLength", "player.clitLength"):
            return d
        if d in ("Races.IMP",):
            return js("IMP")
        return None

    def call_value(s, c, e):
        fe, args = e[1], e[2]
        d = dotted(fe) or ""
        A = [s.cond(c, a) for a in args]
        if d in ("rand", "Utils.rand") and args:
            site = f"{c.fid}#{c.todo + len(c.choices)}:{getattr(c, 'roll_n', 0)}"
            c.roll_n = getattr(c, "roll_n", 0) + 1
            return f"roll({js(site)}, {A[0]})"
        if d in ("Appearance.breastCupInverse",) and args and args[0][0] == "str":
            cup = args[0][1]
            return str(BREAST_CUPS.index(cup)) if cup in BREAST_CUPS else s.todo(c, src_of(e))
        if d.startswith("player."):
            m = d[7:]
            if m == "hasPerk" and args:
                key = dotted(args[0]) or ""
                return f"perk.{key.split('.')[-1]}"
            if m == "hasStatusEffect" and args:
                key = dotted(args[0]) or ""
                return f"status.{key.split('.')[-1]}"
            if m == "hasItem" and args:
                key = dotted(args[0]) or ""
                return f"item.{key.split('.')[-1]}"
            if m == "hasKeyItem" and args:
                return f"keyItem({A[0]})"
            if m in ("perkv1", "perkv2", "perkv3", "perkv4") and args:
                key = dotted(args[0]) or ""
                return f"perkv('{key.split('.')[-1]}', {m[-1]})"
            if m == "isRaceCached" and args:
                return f"isRace({A[0]}, {A[1] if len(A) > 1 else 1})"
            if m in PLAYER_METHODS:
                return f"{m}({', '.join(A)})"
            return s.todo(c, src_of(e)[:60])
        if d.startswith("monster."):
            m = d[8:]
            if m == "cockDescriptShort":
                return "'demon-cock'"
            if m == "minHP":
                return "0"
            if m in ("cockArea", "analCapacity", "vaginalCapacity", "biggestCockArea", "cockLength", "hasCock", "hasVagina"):
                return f"monster_{m}({', '.join(A)})"
            if m == "hasStatusEffect" and args:
                key = dotted(args[0]) or ""
                return f"monster.status.{key.split('.')[-1]}"
            return s.todo(c, src_of(e)[:60])
        if d == "Math.sqrt" and args:
            return f"sqrt({A[0]})"
        if d == "Math.floor" and args:
            return f"floor({A[0]})"
        if d == "Math.round" and args:
            return f"round({A[0]})"
        if d == "Math.min" and args:
            return f"min({', '.join(A)})"
        if d == "Math.max" and args:
            return f"max({', '.join(A)})"
        if d in ("silly", "sillyMode"):
            return "flag.SILLY_MODE_ENABLE_FLAG"
        if d in ("isLoliShotaOK",):
            return "false"
        return s.todo(c, src_of(e)[:60])

    # ------------------------------------------------ output
    def write(s, out_dir):
        os.makedirs(out_dir, exist_ok=True)
        rows = []
        for sid, c in s.scenes.items():
            text = s.render_text(c.text)
            text = re.sub(r"<b>(.*?)</b>", r"**\1**", text, flags=re.S)
            text = re.sub(r"<i>(.*?)</i>", r"*\1*", text, flags=re.S)
            # drop duplicate choices (same label+goto+if)
            seen, choices = set(), []
            for ch in c.choices:
                key = (ch["label"], ch["goto"], ch.get("if"))
                if key not in seen:
                    seen.add(key)
                    choices.append(ch)
            fm = OrderedDict([
                ("id", sid), ("npc", s.npc), ("image", c.image), ("gates", []),
                ("effects", c.effects), ("choices", choices), ("next", c.next),
                ("source", f"{SRC_TAG}:{s.rel}:{c.func.line}"), ("todo", c.todo),
            ])
            body = "---\n" + "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in fm.items()) + "\n---\n" + text.strip() + "\n"
            open(os.path.join(out_dir, sid + ".md"), "w", encoding="utf-8").write(body)
            rows.append((sid, c.todo, len(text), c.todos))
        total = sum(r[1] for r in rows)
        idx = [f"# {s.npc}", "", f"Source: `{SRC_TAG}:{s.rel}` (ripped by tools/rip_cocx.py)", "",
               f"Scenes: {len(rows)} · TODO: {total}", "", "| scene | todo | chars | unconverted |", "|---|---|---|---|"]
        for sid, t, n, todos in rows:
            uniq = sorted(set(todos))
            idx.append(f"| [{sid}]({sid}.md) | {t} | {n} | {'; '.join(x.replace('|', '/') for x in uniq[:6])}{' …' if len(uniq) > 6 else ''} |")
        open(os.path.join(out_dir, "_index.md"), "w", encoding="utf-8").write("\n".join(idx) + "\n")
        return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root", help="CoCX checkout root (folder that contains classes/)")
    ap.add_argument("rel", help="scene class path relative to root")
    ap.add_argument("--npc", required=True)
    ap.add_argument("--out", default="content/rippa")
    ap.add_argument("--roots", default="", help="comma list of entry functions (default: all public functions)")
    ap.add_argument("--bind", action="append", default=[], help="name:param=true|false|number (repeat for each specialization)")
    a = ap.parse_args()
    r = Ripper(os.path.join(a.root, a.rel), a.rel.replace("\\", "/"), a.npc)
    roots = [x for x in a.roots.split(",") if x] or [n for n in r.funcs if n[0].islower() and n != r.rel.split("/")[-1][:-3]]
    binds = {}
    for raw in a.bind:
        fname, rest = raw.split(":", 1)
        key, val = rest.split("=", 1)
        if val == "true":
            parsed = True
        elif val == "false":
            parsed = False
        else:
            parsed = float(val) if "." in val else int(val)
        specs = binds.setdefault(fname, [])
        if not specs or key in specs[-1]:
            specs.append({})
        specs[-1][key] = parsed
    r.rip(roots, binds)
    rows = r.write(os.path.join(a.out, a.npc))
    print(f"{a.npc}: {len(rows)} scenes, {sum(x[1] for x in rows)} todo -> {os.path.join(a.out, a.npc)}")


if __name__ == "__main__":
    main()
