/**
 * Data-driven sound hook. No audio files are shipped; drop files into
 * sounds/ next to the HTML (see README). Missing files fail silently.
 */

export const SOUND_MAP = {
  step: "sounds/step.ogg",
  bump_beat: "sounds/bump-beat.ogg",
  grapple_start: "sounds/grapple-start.ogg",
  strafe: "sounds/strafe.ogg",
  break_free: "sounds/break-free.ogg",
  feral_win: "sounds/feral-win.ogg",
  battle_start: "sounds/battle-start.ogg",
  battle_hit: "sounds/battle-hit.ogg",
  battle_win: "sounds/battle-win.ogg",
  battle_lose: "sounds/battle-lose.ogg",
  battle_flee: "sounds/battle-flee.ogg",
  log_default: "sounds/log-default.ogg",
  log_system: "sounds/log-system.ogg",
  log_lust: "sounds/log-lust.ogg",
  log_combat: "sounds/log-combat.ogg",
  log_talk: "sounds/log-talk.ogg",
  log_loot: "sounds/log-loot.ogg",
} as const;

export type SoundEventKey = keyof typeof SOUND_MAP;

export const SOUND_STORAGE_MUTE = "coc-ascii-test-muted";
export const SOUND_STORAGE_VOLUME = "coc-ascii-test-volume";

const DEFAULT_VOLUME = 0.7;

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // fail silently (private mode, missing storage, etc.)
  }
}

export function isMuted(): boolean {
  return readStorage(SOUND_STORAGE_MUTE) === "1";
}

export function setMuted(muted: boolean): void {
  writeStorage(SOUND_STORAGE_MUTE, muted ? "1" : "0");
}

export function toggleMuted(): boolean {
  const next = !isMuted();
  setMuted(next);
  return next;
}

/** Volume in 0..1. */
export function getVolume(): number {
  const raw = readStorage(SOUND_STORAGE_VOLUME);
  if (raw == null) return DEFAULT_VOLUME;
  const n = Number(raw);
  if (!Number.isFinite(n)) return DEFAULT_VOLUME;
  return Math.max(0, Math.min(1, n));
}

export function setVolume(volume: number): void {
  const v = Math.max(0, Math.min(1, volume));
  writeStorage(SOUND_STORAGE_VOLUME, String(v));
}

export function play(eventKey: string): void {
  try {
    if (typeof Audio === "undefined") return;
    if (isMuted()) return;
    if (!(eventKey in SOUND_MAP)) return;
    const path = SOUND_MAP[eventKey as SoundEventKey];
    if (!path) return;
    const audio = new Audio(path);
    audio.volume = getVolume();
    void audio.play().catch(() => {
      // missing file, autoplay block, or decode error: fail silently
    });
  } catch {
    // fail silently
  }
}
