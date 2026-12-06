/**
 * What changed since the last sleep. Sleep prints it, then the mark resets.
 * A save keeps the mark, so the wrap-up survives a reload.
 */
import type { GameState, SinceSleep } from "./types";

function itemBag(state: GameState): Record<string, number> {
  const bag: Record<string, number> = {};
  for (const [k, v] of Object.entries(state.flags)) {
    if (!k.startsWith("item.") || k === "item.last") continue;
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) bag[k] = n;
  }
  return bag;
}

export function cuntIsVirgin(state: GameState): boolean {
  const b = state.body;
  if (b.vaginas.length) return b.vaginas.every((v) => v.virgin);
  if (b.genital1.kind === "cunt") return b.genital1.virgin;
  if (b.genital2.kind === "cunt") return b.genital2.virgin;
  return true;
}

export function analIsVirgin(state: GameState): boolean {
  return state.body.fields.coc_analVirgin !== false;
}

export function captureSinceSleep(state: GameState): SinceSleep {
  return {
    fights: 0,
    wins: 0,
    losses: 0,
    cor: state.stats.cor,
    items: itemBag(state),
    cuntVirgin: cuntIsVirgin(state),
    analVirgin: analIsVirgin(state),
  };
}

export function noteBattle(state: GameState, result: "win" | "loss"): void {
  const j = state.sinceSleep;
  if (!j) return;
  j.fights += 1;
  if (result === "win") j.wins += 1;
  else j.losses += 1;
}

/** After the clock jumps to dawn. Clears the mark for the next day. */
export function sleepRecap(state: GameState): void {
  const j = state.sinceSleep ?? captureSinceSleep(state);
  const lines = ["Since you last slept:"];
  lines.push(
    j.fights === 0 ? "You did not fight." : `Fights ${j.fights}. Won ${j.wins}. Lost ${j.losses}.`,
  );
  const dcor = state.stats.cor - j.cor;
  lines.push(
    dcor === 0 ? "Corruption did not change." : `Corruption ${dcor > 0 ? "+" : ""}${dcor}. It is ${state.stats.cor} now.`,
  );
  const now = itemBag(state);
  const gained: string[] = [];
  for (const [k, n] of Object.entries(now)) {
    const prev = j.items[k] ?? 0;
    if (n > prev) gained.push(`${k.slice("item.".length)} ×${n - prev}`);
  }
  lines.push(gained.length ? `You found ${gained.join(", ")}.` : "You found nothing.");
  const lost: string[] = [];
  if (j.cuntVirgin && !cuntIsVirgin(state)) lost.push("your virginity");
  if (j.analVirgin && !analIsVirgin(state)) lost.push("your anal virginity");
  lines.push(lost.length ? `You lost ${lost.join(" and ")}.` : "Your virginity is unchanged.");
  for (const text of lines) state.log.push({ text, kind: "system" });
  state.sinceSleep = captureSinceSleep(state);
}
