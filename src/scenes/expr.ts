/**
 * Evaluator for the expression language the CoC ripper (rip_md.py) emits in
 * scene gates, effect conditions, choice `if`s and inline `[if (...)]` text.
 *
 * Grammar (JS-like): literals (numbers, 'single' / "double" strings, true,
 * false, null), dotted names (player.genital1.kind, flag.coc_x), calls
 * (roll('site', 2), cockLength(0)), unary ! and -, * / %, + -,
 * < <= > >=, == != === !==, &&, ||, and ?: ternaries.
 *
 * Unknown names and functions never throw at runtime: they evaluate to 0 and
 * are reported through `env.unresolved`, so a scene still plays and the gap
 * shows up in the TODO report.
 */

export type Value = number | string | boolean | null | undefined;

export interface ExprEnv {
  /** Resolve a dotted path. Return `undefined` when the name is unknown. */
  get(path: string[]): Value;
  /** Call a helper. Return `undefined` when the function is unknown. */
  call(name: string, args: Value[]): Value;
  /** Names the evaluator could not resolve, in first-seen order. */
  unresolved: Set<string>;
}

type Node =
  | { t: "lit"; v: Value }
  | { t: "name"; path: string[] }
  | { t: "call"; name: string; args: Node[] }
  | { t: "un"; op: string; a: Node }
  | { t: "bin"; op: string; a: Node; b: Node }
  | { t: "tern"; c: Node; a: Node; b: Node };

type Tok = { k: "num" | "str" | "id" | "op" | "end"; v: string };

const OPS = ["===", "!==", "==", "!=", "<=", ">=", "&&", "||", "<", ">", "+", "-", "*", "/", "%", "!", "?", ":", "(", ")", ","];

export class ExprSyntaxError extends Error {}

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] ?? ""))) {
      const m = /^[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?/i.exec(src.slice(i));
      if (!m) throw new ExprSyntaxError(`bad number at ${i} in: ${src}`);
      out.push({ k: "num", v: m[0] });
      i += m[0].length;
      continue;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      let s = "";
      while (j < src.length && src[j] !== c) {
        if (src[j] === "\\" && j + 1 < src.length) {
          s += src[j + 1];
          j += 2;
        } else {
          s += src[j++];
        }
      }
      if (j >= src.length) throw new ExprSyntaxError(`unterminated string in: ${src}`);
      out.push({ k: "str", v: s });
      i = j + 1;
      continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      const m = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/.exec(src.slice(i));
      out.push({ k: "id", v: m![0] });
      i += m![0].length;
      continue;
    }
    const op = OPS.find((o) => src.startsWith(o, i));
    if (!op) throw new ExprSyntaxError(`unexpected '${c}' at ${i} in: ${src}`);
    out.push({ k: "op", v: op });
    i += op.length;
  }
  out.push({ k: "end", v: "" });
  return out;
}

const BIN_PREC: Record<string, number> = {
  "||": 1,
  "&&": 2,
  "==": 3, "!=": 3, "===": 3, "!==": 3,
  "<": 4, "<=": 4, ">": 4, ">=": 4,
  "+": 5, "-": 5,
  "*": 6, "/": 6, "%": 6,
};

class Parser {
  private p = 0;
  constructor(private toks: Tok[], private src: string) {}

  parse(): Node {
    const n = this.ternary();
    if (this.peek().k !== "end") this.fail("trailing input");
    return n;
  }

  private peek(): Tok {
    return this.toks[this.p];
  }
  private next(): Tok {
    return this.toks[this.p++];
  }
  private isOp(v: string): boolean {
    const t = this.peek();
    return t.k === "op" && t.v === v;
  }
  private expect(v: string): void {
    if (!this.isOp(v)) this.fail(`expected '${v}'`);
    this.p++;
  }
  private fail(msg: string): never {
    throw new ExprSyntaxError(`${msg} at token ${this.p} in: ${this.src}`);
  }

  private ternary(): Node {
    const c = this.binary(1);
    if (this.isOp("?")) {
      this.p++;
      const a = this.ternary();
      this.expect(":");
      const b = this.ternary();
      return { t: "tern", c, a, b };
    }
    return c;
  }

  private binary(min: number): Node {
    let left = this.unary();
    for (;;) {
      const t = this.peek();
      const prec = t.k === "op" ? BIN_PREC[t.v] : undefined;
      if (prec === undefined || prec < min) return left;
      this.p++;
      const right = this.binary(prec + 1);
      left = { t: "bin", op: t.v, a: left, b: right };
    }
  }

  private unary(): Node {
    if (this.isOp("!") || this.isOp("-") || this.isOp("+")) {
      const op = this.next().v;
      return { t: "un", op, a: this.unary() };
    }
    return this.primary();
  }

  private primary(): Node {
    const t = this.next();
    if (t.k === "num") return { t: "lit", v: Number(t.v) };
    if (t.k === "str") return { t: "lit", v: t.v };
    if (t.k === "id") {
      if (t.v === "true") return { t: "lit", v: true };
      if (t.v === "false") return { t: "lit", v: false };
      if (t.v === "null" || t.v === "undefined") return { t: "lit", v: null };
      if (this.isOp("(")) {
        this.p++;
        const args: Node[] = [];
        if (!this.isOp(")")) {
          args.push(this.ternary());
          while (this.isOp(",")) {
            this.p++;
            args.push(this.ternary());
          }
        }
        this.expect(")");
        return { t: "call", name: t.v, args };
      }
      return { t: "name", path: t.v.split(".") };
    }
    if (t.k === "op" && t.v === "(") {
      const n = this.ternary();
      this.expect(")");
      return n;
    }
    this.fail(`unexpected '${t.v}'`);
  }
}

const cache = new Map<string, Node>();

export function parseExpr(src: string): Node {
  let n = cache.get(src);
  if (!n) {
    n = new Parser(tokenize(src), src).parse();
    cache.set(src, n);
  }
  return n;
}

function num(v: Value): number {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v == null) return 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function truthy(v: Value): boolean {
  return v !== 0 && v !== false && v !== "" && v != null;
}

function looseEq(a: Value, b: Value): boolean {
  if (typeof a === "string" || typeof b === "string") return String(a ?? "") === String(b ?? "");
  return num(a) === num(b);
}

function evalNode(n: Node, env: ExprEnv): Value {
  switch (n.t) {
    case "lit":
      return n.v;
    case "name": {
      const v = env.get(n.path);
      if (v === undefined) {
        env.unresolved.add(n.path.join("."));
        return 0;
      }
      return v;
    }
    case "call": {
      const args = n.args.map((a) => evalNode(a, env));
      const v = env.call(n.name, args);
      if (v === undefined) {
        env.unresolved.add(`${n.name}()`);
        return 0;
      }
      return v;
    }
    case "un": {
      const a = evalNode(n.a, env);
      if (n.op === "!") return !truthy(a);
      if (n.op === "-") return -num(a);
      return num(a);
    }
    case "tern":
      return truthy(evalNode(n.c, env)) ? evalNode(n.a, env) : evalNode(n.b, env);
    case "bin": {
      if (n.op === "&&") {
        const a = evalNode(n.a, env);
        return truthy(a) ? evalNode(n.b, env) : a;
      }
      if (n.op === "||") {
        const a = evalNode(n.a, env);
        return truthy(a) ? a : evalNode(n.b, env);
      }
      const a = evalNode(n.a, env);
      const b = evalNode(n.b, env);
      switch (n.op) {
        case "==":
        case "===":
          return looseEq(a, b);
        case "!=":
        case "!==":
          return !looseEq(a, b);
        case "<":
          return num(a) < num(b);
        case "<=":
          return num(a) <= num(b);
        case ">":
          return num(a) > num(b);
        case ">=":
          return num(a) >= num(b);
        case "+":
          return typeof a === "string" || typeof b === "string" ? `${a ?? ""}${b ?? ""}` : num(a) + num(b);
        case "-":
          return num(a) - num(b);
        case "*":
          return num(a) * num(b);
        case "/":
          return num(b) === 0 ? 0 : num(a) / num(b);
        case "%":
          return num(b) === 0 ? 0 : num(a) % num(b);
      }
      return 0;
    }
  }
}

export function evaluate(src: string, env: ExprEnv): Value {
  return evalNode(parseExpr(src), env);
}

export function test(src: string, env: ExprEnv): boolean {
  return truthy(evaluate(src, env));
}

export { truthy, num as toNumber };
