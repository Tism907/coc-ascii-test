/**
 * Scene library: every ripped scene file under content/rippa/cocx/, keyed by id.
 * Files whose names start with "_" (indexes, stat blocks) are skipped.
 * The full-tree rip (content/rippa/cocx_full, ~34 MB) is NOT bundled into the playable;
 * tests/cocx_full.test.ts loads it from disk with buildLibrary().
 */
import { parseScene, type Scene } from "./scene";

// Only rips made by tools/rip_cocx.py (content/rippa/cocx/<npc>/). The older
// content/rippa/imps and feral_imps folders came from the previous ripper and are unused.
const raw = import.meta.glob("../../content/rippa/cocx/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface SceneLibrary {
  scenes: Map<string, Scene>;
  /** Files that failed to parse, with the reason. */
  errors: { file: string; error: string }[];
}

export function buildLibrary(files: Record<string, string>): SceneLibrary {
  const scenes = new Map<string, Scene>();
  const errors: { file: string; error: string }[] = [];
  for (const [file, text] of Object.entries(files)) {
    const base = file.split("/").pop() ?? file;
    if (base.startsWith("_")) continue;
    // A pack (tools/rip_cocx_all.py) holds many scenes separated by <<<SCENE>>> lines.
    const parts = text.startsWith("<<<PACK>>>")
      ? text.split(/^<<<SCENE>>>\n/m).slice(1)
      : [text];
    for (const part of parts) {
      try {
        const s = parseScene(part, file);
        scenes.set(s.id, s);
      } catch (e) {
        errors.push({ file, error: e instanceof Error ? e.message : String(e) });
      }
    }
  }
  return { scenes, errors };
}

export const library: SceneLibrary = buildLibrary(raw);
