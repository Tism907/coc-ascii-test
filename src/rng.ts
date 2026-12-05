/** Mulberry32. Injected into the game so tests can seed or stub it. */
export interface Rng {
  /** Float in [0, 1). */
  next(): number;
  /** Integer in [0, n). */
  int(n: number): number;
  /** Inclusive integer in [min, max]. */
  intInclusive(min: number, max: number): number;
  pick<T>(items: readonly T[]): T;
}

export class SeededRng implements Rng {
  private s: number;

  constructor(seed: number) {
    this.s = seed >>> 0;
  }

  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  int(n: number): number {
    if (n <= 0) throw new Error("Rng.int: n must be > 0");
    return Math.floor(this.next() * n);
  }

  intInclusive(min: number, max: number): number {
    if (max < min) throw new Error("Rng.intInclusive: max < min");
    return min + this.int(max - min + 1);
  }

  pick<T>(items: readonly T[]): T {
    if (items.length === 0) throw new Error("Rng.pick: empty list");
    return items[this.int(items.length)]!;
  }
}

/** Scripted RNG: consume a queue of [0,1) values, then fall back to a seed. */
export class ScriptedRng extends SeededRng {
  constructor(
    private queue: number[],
    fallbackSeed = 1,
  ) {
    super(fallbackSeed);
  }

  override next(): number {
    if (this.queue.length > 0) return this.queue.shift()!;
    return super.next();
  }
}
