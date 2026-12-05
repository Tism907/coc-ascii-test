/**
 * Parser for the ripper's scene-file format:
 *
 *   ---
 *   id: "kill_feral_imp"
 *   npc: "feral_imps"
 *   image: null
 *   gates: []
 *   effects: ["flag coc_imps_killed += 1", {"op": "if", "cond": "...", "then": [...], "else": [...]}]
 *   choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Harvest", "goto": "@camp", "if": "(...)"}]
 *   next: null
 *   source: "CoCX-0.8.62:classes/.../ImpScene.as:2427"
 *   todo: 7
 *   ---
 *   Scene text with [if (...)]...[/if] tags.
 *
 * Every front-matter value is one line of JSON.
 */

export type Effect = string | { op: "if"; cond: string; then: Effect[]; else: Effect[] };

export interface Choice {
  label: string;
  goto: string;
  if?: string;
}

export interface Scene {
  id: string;
  npc: string;
  image: string | null;
  gates: string[];
  effects: Effect[];
  choices: Choice[];
  next: string | null;
  source: string;
  /** Number of spots the ripper could not convert (from the file). */
  todo: number;
  body: string;
}

export class SceneFormatError extends Error {}

export function parseScene(text: string, file = "<scene>"): Scene {
  const norm = text.replace(/\r\n/g, "\n").replace(/^﻿/, "");
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(norm);
  if (!m) throw new SceneFormatError(`${file}: missing --- front matter`);
  const fm: Record<string, unknown> = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const at = line.indexOf(": ");
    if (at < 0) throw new SceneFormatError(`${file}: bad front-matter line: ${line}`);
    const key = line.slice(0, at);
    try {
      fm[key] = JSON.parse(line.slice(at + 2));
    } catch {
      throw new SceneFormatError(`${file}: ${key} is not JSON: ${line.slice(at + 2, at + 80)}`);
    }
  }
  if (typeof fm.id !== "string") throw new SceneFormatError(`${file}: missing id`);
  return {
    id: fm.id,
    npc: typeof fm.npc === "string" ? fm.npc : "",
    image: typeof fm.image === "string" ? fm.image : null,
    gates: Array.isArray(fm.gates) ? fm.gates.map(String) : [],
    effects: Array.isArray(fm.effects) ? (fm.effects as Effect[]) : [],
    choices: Array.isArray(fm.choices) ? (fm.choices as Choice[]) : [],
    next: typeof fm.next === "string" ? fm.next : null,
    source: typeof fm.source === "string" ? fm.source : "",
    todo: typeof fm.todo === "number" ? fm.todo : 0,
    body: m[2].trim(),
  };
}
