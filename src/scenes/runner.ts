/**
 * Scene runner: turns a ripped Scene into what the player sees, against the
 * live GameState.
 *
 * Order per scene: gates -> render text -> front-matter effects -> visible
 * choices. Rips from tools/rip_cocx.py put their effects inside the text as
 * `[do <effect>]`, so they run in source order while the text renders (CoC is
 * sequential). A `goto` effect with no visible choices becomes "Next".
 * Nothing here throws on missing data: unknown names, helpers and tags are
 * collected in `unresolved` and shown under the scene, next to the ripper's
 * own TODO count.
 */
import type { Rng } from "../rng";
import type { GameState, Stats } from "../types";
import { bodyHelper, PLACEHOLDER_TAGS, type GenitalSlot } from "./body";
import { evaluate, test, type ExprEnv, type Value } from "./expr";
import type { Effect, Scene } from "./scene";
import { startEncounterBattle } from "../game";
import { snapshotMonster } from "./cocx";
import { monsterRuntime } from "./cocx_data";
import { library as defaultLibrary, type SceneLibrary } from "./library";
import { COCX_FX, cocxGet, cocxHelper, memoRoll, resetSceneFxMemo } from "./cocx";
import { HELPERS } from "./cocx_data";

export const CAMP = "@camp";

export interface SceneChoiceView {
  label: string;
  goto: string;
}

export interface SceneView {
  id: string;
  npc: string;
  text: string;
  choices: SceneChoiceView[];
  portrait: string | null;
  /** Names/tags/helpers that could not be resolved while running this scene. */
  unresolved: string[];
  /** The ripper's TODO count for this scene file. */
  todo: number;
  source: string;
}

/** Player stat names as the rip spells them -> proto Stats keys. */
const STAT_ALIASES: Record<string, keyof Stats> = {
  str: "str",
  strength: "str",
  tou: "tou",
  spe: "spe",
  inte: "inte",
  int: "inte",
  lib: "lib",
  sens: "sens",
  cor: "cor",
  lust: "lust",
  maxLust: "lustMax",
  hp: "hp",
  HP: "hp",
  maxHP: "hpMax",
  fatigue: "fatigue",
  gems: "gems",
  level: "level",
  xp: "xp",
};

interface Ctx {
  state: GameState;
  rng: Rng;
  scene: Scene;
  env: ExprEnv;
  portrait: string | null;
  gotoNext: string | null;
  /** When set, openScene starts this monster class instead of showing the view. */
  startCombat: string | null;
}

/**
 * Run a ripped CoCX value helper (content/cocx_data/helpers.json): binds its params as arg.<name>
 * and evaluates its expression in the scene's env. Depth-limited for recursive helpers.
 */
function callHelper(env: ExprEnv, args: Value[], depth: { n: number }): Value {
  const id = String(args[0]);
  const h = HELPERS[id];
  if (!h) {
    env.unresolved.add(`fn ${id}`);
    return undefined as never;
  }
  if (depth.n > 24) {
    env.unresolved.add(`fn ${id} (too deep)`);
    return 0;
  }
  const bound: Record<string, Value> = {};
  h.params.forEach((p, i) => {
    if (i + 1 < args.length) bound[p] = args[i + 1];
  });
  const child: ExprEnv = {
    unresolved: env.unresolved,
    get: (path) => (path[0] === "arg" ? bound[path[1]] ?? 0 : env.get(path)),
    call: (n, a) => env.call(n, a),
  };
  h.params.forEach((p, i) => {
    if (!(p in bound)) bound[p] = h.defaults[i] != null ? evaluate(h.defaults[i]!, child) : 0;
  });
  depth.n++;
  try {
    return evaluate(h.expr, child);
  } finally {
    depth.n--;
  }
}

function makeEnv(state: GameState, rng: Rng): ExprEnv {
  const unresolved = new Set<string>();
  const depth = { n: 0 };
  const env: ExprEnv = {
    unresolved,
    get(path): Value {
      const [head, ...rest] = path;
      if (head === "flag") {
        // CoC flags default to 0, so an unset flag is not an error.
        const v = state.flags[rest.join(".")];
        return v === undefined ? 0 : v;
      }
      if (head === "combat" && rest[0] === "active") return state.battle != null;
      const cx = cocxGet(state, path);
      if (cx !== undefined) return cx;
      if (head === "player") return getPlayer(state, rest);
      if (path.length === 1) {
        const stat = STAT_ALIASES[head];
        if (stat) return state.stats[stat];
      }
      return undefined;
    },
    call(name, args): Value {
      if (name === "roll") {
        const n = Math.max(1, Math.floor(Number(args[1] ?? 2)));
        return memoRoll(String(args[0] ?? ""), () => rng.int(n));
      }
      if (name === "fn") return callHelper(env, args, depth);
      if (name === "todo") {
        // Spot the ripper could not convert: false, and listed under the scene.
        unresolved.add(`todo: ${String(args[0])}`);
        return false;
      }
      const body = bodyHelper(state.body, name, args);
      if (body !== undefined) return body;
      return cocxHelper(state, name, args);
    },
  };
  return env;
}

function getPlayer(state: GameState, rest: string[]): Value {
  const [k, sub] = rest;
  if (k === "genital1" || k === "genital2") {
    const slot = state.body[k];
    return sub ? (slot[sub] as Value) : slot.kind;
  }
  const stat = STAT_ALIASES[k];
  if (stat && rest.length === 1) return state.stats[stat];
  if (k in state.body.fields && rest.length === 1) return state.body.fields[k];
  return undefined;
}

// ---------------------------------------------------------------- effects

const ASSIGN = /^(\S+)\s*(\+=|-=|=)\s*(.+)$/;

function applyNumber(cur: Value, op: string, v: Value): Value {
  if (op === "=") return v;
  const a = Number(cur ?? 0) || 0;
  const b = Number(v ?? 0) || 0;
  return op === "+=" ? a + b : a - b;
}

function clampStats(s: Stats): void {
  s.cor = Math.max(0, Math.min(100, s.cor));
  s.lust = Math.max(0, Math.min(s.lustMax, s.lust));
  s.hp = Math.max(0, Math.min(s.hpMax, s.hp));
  s.lib = Math.max(0, s.lib);
  s.sens = Math.max(0, s.sens);
}

function runEffects(ctx: Ctx, effects: Effect[]): void {
  for (const e of effects) {
    if (typeof e !== "string") {
      if (e.op === "if") runEffects(ctx, test(e.cond, ctx.env) ? e.then : e.else);
      else ctx.env.unresolved.add(`effect op ${(e as { op: string }).op}`);
      continue;
    }
    const sp = e.indexOf(" ");
    const verb = sp < 0 ? e : e.slice(0, sp);
    const rest = sp < 0 ? "" : e.slice(sp + 1).trim();
    switch (verb) {
      case "goto":
        // Soft-resolve camp codex / external stubs so they don't block the scene.
        if (rest.startsWith("@ext:")) break;
        ctx.gotoNext = rest;
        break;
      case "portrait":
        ctx.portrait = rest;
        break;
      case "fx": {
        const m = /^(\w+)\((.*)\)$/.exec(rest);
        const fn = m ? COCX_FX[m[1]] : undefined;
        if (!m || !fn) {
          ctx.env.unresolved.add(`fx ${m ? m[1] : rest}`);
          break;
        }
        const args = m[2].trim() ? splitArgs(m[2]).map((a) => evaluate(a, ctx.env)) : [];
        if (fn(ctx.state, args) === false) ctx.env.unresolved.add(`fx ${m[1]} (partial)`);
        clampStats(ctx.state.stats);
        break;
      }
      case "combat": {
        // CoCX startCombat(new X()) / startCombat(monster).
        const raw = rest.trim();
        const cls =
          !raw || raw === "monster"
            ? String(ctx.state.flags["monster.cls"] ?? ctx.state.flags["monster.kind"] ?? "Imp")
            : raw;
        const m = monsterRuntime(cls);
        snapshotMonster(ctx.state, cls, m.hpMax, m.lustStart);
        ctx.startCombat = cls;
        break;
      }
      case "stat":
      case "field":
      case "flag": {
        const m = ASSIGN.exec(rest);
        if (!m) {
          ctx.env.unresolved.add(`effect: ${e}`);
          break;
        }
        const [, target, op, expr] = m;
        const value = evaluate(expr, ctx.env);
        if (verb === "flag") {
          ctx.state.flags[target] = applyNumber(ctx.state.flags[target] ?? 0, op, value) as number | string | boolean;
        } else if (verb === "stat") {
          const key = STAT_ALIASES[target];
          if (key) {
            ctx.state.stats[key] = Number(applyNumber(ctx.state.stats[key], op, value)) || 0;
            clampStats(ctx.state.stats);
          } else {
            // e.g. hunger: no proto stat yet, keep the number on the body.
            const f = ctx.state.body.fields;
            f[`stat_${target}`] = applyNumber(f[`stat_${target}`] ?? 0, op, value) as number;
            ctx.env.unresolved.add(`stat ${target} (no proto stat)`);
          }
        } else {
          setField(ctx, target, op, value);
        }
        break;
      }
      default:
        ctx.env.unresolved.add(`effect: ${e}`);
    }
  }
}

/** Split "a, f(b, c), 'x,y'" at top-level commas. */
function splitArgs(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let q: string | null = null;
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (q) {
      cur += c;
      if (c === "\\") cur += s[++i] ?? "";
      else if (c === q) q = null;
      continue;
    }
    if (c === "'" || c === '"') q = c;
    else if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (c === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function setField(ctx: Ctx, target: string, op: string, value: Value): void {
  const [k, sub] = target.split(".");
  const body = ctx.state.body;
  if ((k === "genital1" || k === "genital2") && sub) {
    const slot: GenitalSlot = body[k];
    slot[sub] = applyNumber(slot[sub], op, value) as string | number | boolean;
    return;
  }
  body.fields[target] = applyNumber(body.fields[target] ?? 0, op, value) as number | string | boolean;
}

// ------------------------------------------------------------------- text

type TNode =
  | { t: "text"; s: string }
  | { t: "tag"; name: string }
  | { t: "expr"; src: string }
  | { t: "do"; src: string }
  | { t: "if"; branches: { cond: string | null; body: TNode[] }[] }
  | { t: "iif"; cond: string; a: TNode[]; b: TNode[] };

/** Index just past the ')' that closes the '(' at `open`, skipping quotes. */
function closeParen(s: string, open: number): number {
  let depth = 0;
  let q: string | null = null;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === "\\") i++;
      else if (c === q) q = null;
      continue;
    }
    if (c === "'" || c === '"') q = c;
    else if (c === "(") depth++;
    else if (c === ")" && --depth === 0) return i + 1;
  }
  return -1;
}

/** Index of the ']' that closes the '[' scope we're in, from `from`. */
function closeBracket(s: string, from: number): number {
  let depth = 0;
  for (let i = from; i < s.length; i++) {
    if (s[i] === "[") depth++;
    else if (s[i] === "]") {
      if (depth === 0) return i;
      depth--;
    }
  }
  return -1;
}

function splitTopPipe(s: string): [string, string] {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "[") depth++;
    else if (s[i] === "]") depth--;
    else if (s[i] === "|" && depth === 0) return [s.slice(0, i), s.slice(i + 1)];
  }
  return [s, ""];
}

const TERMINATORS = ["[/if]", "[else]", "[elseif ("];

/** Index of the "]" closing the tag that opens at s[open], ignoring brackets inside quoted strings. */
function findClose(s: string, open: number): number {
  let depth = 0;
  let quote = "";
  for (let i = open; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "[") depth++;
    else if (ch === "]" && --depth === 0) return i;
  }
  return -1;
}

function parseText(s: string, pos: { i: number }, inBlock: boolean): { nodes: TNode[]; stop: string | null } {
  const nodes: TNode[] = [];
  let buf = "";
  const flush = () => {
    if (buf) nodes.push({ t: "text", s: buf });
    buf = "";
  };
  while (pos.i < s.length) {
    if (s[pos.i] !== "[") {
      buf += s[pos.i++];
      continue;
    }
    if (inBlock) {
      const term = TERMINATORS.find((t) => s.startsWith(t, pos.i));
      if (term) {
        flush();
        return { nodes, stop: term };
      }
    }
    if (s.startsWith("[if (", pos.i)) {
      const open = pos.i + 4;
      const close = closeParen(s, open);
      if (close < 0) {
        buf += s[pos.i++];
        continue;
      }
      const cond = s.slice(open + 1, close - 1);
      if (s[close] === "]") {
        flush();
        pos.i = close + 1;
        nodes.push(parseBlockIf(s, pos, cond));
      } else {
        const end = closeBracket(s, close);
        if (end < 0) {
          buf += s[pos.i++];
          continue;
        }
        flush();
        const [a, b] = splitTopPipe(s.slice(close, end).replace(/^\s/, ""));
        nodes.push({ t: "iif", cond, a: parseText(a, { i: 0 }, false).nodes, b: parseText(b, { i: 0 }, false).nodes });
        pos.i = end + 1;
      }
      continue;
    }
    // [$ expr] and [do effect] may hold strings with brackets ("... your [legs] ..."): skip quoted text
    const exprTag = s[pos.i + 1] === "$" || s.startsWith("do ", pos.i + 1);
    const end = exprTag ? findClose(s, pos.i) : s.indexOf("]", pos.i);
    if (end < 0) {
      buf += s[pos.i++];
      continue;
    }
    const inner = s.slice(pos.i + 1, end);
    if (inner.startsWith("do ")) {
      // In-order effect from rip_cocx.py: runs at this point of the text.
      flush();
      nodes.push({ t: "do", src: inner.slice(3) });
      pos.i = end + 1;
    } else if (inner.startsWith("$ ") || inner.startsWith("$")) {
      flush();
      nodes.push({ t: "expr", src: inner.replace(/^\$\s*/, "") });
      pos.i = end + 1;
    } else if (/^[A-Za-z_][\w]*( [A-Za-z_][\w]*)?$/.test(inner)) {
      flush();
      nodes.push({ t: "tag", name: inner });
      pos.i = end + 1;
    } else {
      buf += s.slice(pos.i, end + 1);
      pos.i = end + 1;
    }
  }
  flush();
  return { nodes, stop: null };
}

function parseBlockIf(s: string, pos: { i: number }, firstCond: string): TNode {
  const branches: { cond: string | null; body: TNode[] }[] = [];
  let cond: string | null = firstCond;
  for (;;) {
    const { nodes, stop } = parseText(s, pos, true);
    branches.push({ cond, body: nodes });
    if (stop === null) break; // unterminated: treat as closed at end of text
    if (stop === "[/if]") {
      pos.i += stop.length;
      break;
    }
    if (stop === "[else]") {
      pos.i += stop.length;
      cond = null;
      continue;
    }
    // [elseif (cond)]
    const open = pos.i + "[elseif ".length;
    const close = closeParen(s, open);
    cond = s.slice(open + 1, close - 1);
    pos.i = close + 1; // skip ')]'
  }
  return { t: "if", branches };
}

function renderNodes(nodes: TNode[], ctx: Ctx): string {
  let out = "";
  for (const n of nodes) {
    switch (n.t) {
      case "text":
        out += n.s;
        break;
      case "expr": {
        const v = String(evaluate(n.src, ctx.env) ?? "");
        // helpers return CoC text with tags ("[vagina]", "[if (...)...]"): expand them too
        out += v.includes("[") ? renderNodes(parseText(v, { i: 0 }, false).nodes, ctx) : v;
        break;
      }
      case "do":
        runEffects(ctx, [n.src]);
        break;
      case "iif":
        out += renderNodes(test(n.cond, ctx.env) ? n.a : n.b, ctx);
        break;
      case "if": {
        const hit = n.branches.find((b) => b.cond === null || test(b.cond, ctx.env));
        if (hit) out += renderNodes(hit.body, ctx);
        break;
      }
      case "tag":
        out += renderTag(n.name, ctx);
        break;
    }
  }
  return out;
}

/** Foe name without article: live battle, else the last fight's snapshot, else the scene's npc. */
function monsterName(ctx: Ctx): string {
  return ctx.state.battle?.enemyName ?? String(ctx.state.flags["monster.name"] ?? npcName(ctx.scene.npc).replace(/^the /, ""));
}

const MONSTER_PARTS: Record<string, string> = {
  cock: "demon-cock",
  cockshort: "demon-cock",
  cocks: "demon-cocks",
  balls: "balls",
  asshole: "asshole",
  ass: "ass",
  hips: "hips",
  breasts: "chest",
};

/** CoC parser tags the rips use that body.ts's PLACEHOLDER_TAGS doesn't cover. */
const EXTRA_TAGS: Record<string, (ctx: Ctx) => string> = {
  pg: () => "\n\n",
  vagorass: (ctx) => (ctx.state.body.genital1.kind === "cunt" || ctx.state.body.genital2.kind === "cunt" ? "pussy" : "ass"),
  pussy: () => "pussy",
  ass: () => "ass",
  cockhead: () => "cock-head",
  "cock biggest": (ctx) => PLACEHOLDER_TAGS.cock!(ctx.state.body),
  "cockHead biggest": () => "cock-head",
  eachcock: (ctx) => (ctx.state.body.cocks.length > 1 ? "each of your cocks" : "your cock"),
  "monster name": (ctx) => monsterName(ctx),
};

function renderTag(name: string, ctx: Ctx): string {
  if (name === "monster") return ctx.state.battle?.enemyName ?? `the ${monsterName(ctx)}`;
  if (name === "themonster") return `the ${monsterName(ctx)}`;
  if (name === "Themonster") return `The ${monsterName(ctx)}`;
  if (name === "name") return "Champion";
  if (name.startsWith("monster ")) {
    const part = MONSTER_PARTS[name.slice(8)];
    if (part) return part;
  }
  const extra = EXTRA_TAGS[name];
  if (extra) return extra(ctx);
  if (name === "vag") return PLACEHOLDER_TAGS.vagina ? PLACEHOLDER_TAGS.vagina(ctx.state.body) : "pussy";
  if (name === "shield") return String(ctx.state.body.fields.coc_shieldName ?? "shield");
  if (name === "skin color") return String(ctx.state.body.fields.coc_bodyColor ?? "light");
  if (name === "hair color") return String(ctx.state.body.fields.coc_hairColor ?? "brown");
  if (name === "weapon") return "fists";
  const fn = PLACEHOLDER_TAGS[name];
  if (fn) return fn(ctx.state.body);
  ctx.env.unresolved.add(`[${name}]`);
  return `[${name}?]`;
}

function npcName(npc: string): string {
  if (npc === "feral_imps") return "the feral imp";
  if (npc === "imps") return "the imp";
  return npc.replace(/_/g, " ");
}

export function renderSceneText(body: string, ctx: Ctx): string {
  return renderNodes(parseText(body, { i: 0 }, false).nodes, ctx)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// ----------------------------------------------------------------- public

export type SceneRun = SceneView & { startCombat?: string | null };

/** Build the view for one scene, or null if its gates fail. Mutates state (effects). */
export function runScene(state: GameState, rng: Rng, scene: Scene): SceneRun | null {
  resetSceneFxMemo();
  const env = makeEnv(state, rng);
  const ctx: Ctx = { state, rng, scene, env, portrait: scene.image, gotoNext: null, startCombat: null };
  if (!scene.gates.every((g) => test(g, env))) return null;
  const text = renderSceneText(scene.body, ctx);
  runEffects(ctx, scene.effects);
  let choices = scene.choices.filter((c) => !c.if || test(c.if, env)).map((c) => ({ label: c.label, goto: c.goto }));
  const next = ctx.gotoNext ?? scene.next;
  if (choices.length === 0) choices = [{ label: next && next !== CAMP ? "Next" : "Back to camp", goto: next ?? CAMP }];
  return {
    id: scene.id,
    npc: scene.npc,
    text,
    choices,
    portrait: ctx.portrait,
    unresolved: [...env.unresolved],
    todo: scene.todo,
    source: scene.source,
    startCombat: ctx.startCombat,
  };
}

/** Open a scene by id on the game state. Returns false if missing or gated out. */
export function openScene(state: GameState, rng: Rng, id: string, lib: SceneLibrary = defaultLibrary): boolean {
  const scene = lib.scenes.get(id);
  if (!scene) {
    state.scene = {
      id,
      npc: "",
      text: `(Scene "${id}" is not in the library yet.)`,
      choices: [{ label: "Back to camp", goto: CAMP }],
      portrait: null,
      unresolved: [`missing scene ${id}`],
      todo: 0,
      source: "",
    };
    return false;
  }
  const view = runScene(state, rng, scene);
  if (!view) return false;
  if (view.startCombat) {
    // CoCX startCombat: drop the narration panel and enter battle.
    state.scene = null;
    return startEncounterBattle(state, view.startCombat, true);
  }
  state.scene = view;
  return true;
}

/** Pick choice `index` (0-based) of the open scene. */
export function chooseScene(state: GameState, rng: Rng, index: number, lib: SceneLibrary = defaultLibrary): boolean {
  const view = state.scene;
  const choice = view?.choices[index];
  if (!view || !choice) return false;
  if (choice.goto === CAMP || choice.goto === "") {
    state.scene = null;
    return true;
  }
  openScene(state, rng, choice.goto, lib);
  return true;
}
