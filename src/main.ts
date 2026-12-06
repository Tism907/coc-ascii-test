import "./style.css";
import {
  characterPrompt,
  DEFAULT_STILL,
  listCheckpoints,
  loadStillSettings,
  locationPrompt,
  pickCheckpoint,
  renderStill,
  saveStillSettings,
  type StillSettings,
  type StillStack,
} from "./still";
import {
  createGame,
  doRecallToCamp,
  feralImps,
  isGrappled,
  keyToDir,
  maybeCampSleepInvasion,
  searchHere,
  takeMapExitByDir,
  tickGrapple,
  tryMove,
} from "./game";
import {
  canCampRest,
  restForHours,
  restTillDawn,
  sleepUntilDawn,
  waitForHours,
} from "./camp-rest";
import {
  applyChargen,
  CHARGEN_ENDOWMENTS,
  CHARGEN_HISTORIES,
  freshChargenDraft,
  isChargenDone,
  type ChargenDraft,
  type ChargenEndowment,
  type ChargenGender,
  type ChargenHistory,
} from "./chargen";
import {
  getAppearance,
  installAppearanceApi,
  loadAppearanceFromText,
  preloadSprite,
  listAppearance,
  reloadAppearanceFromJson,
} from "./appearance";
import {
  adjacentImp,
  battleAction,
  bumpedRegularImp,
  canStartBattle,
  keyToBattleAction,
  startBattle,
  type BattleAction,
} from "./battle";
import { chooseScene, openScene } from "./scenes/runner";
import { applyLossChoice, lossSimOpen } from "./loss-sim";
import { locationArtKey } from "./world";
import { library } from "./scenes/library";
import {
  closeActionPickers,
  mountApp,
  render,
  setBattleActionHandler,
  setCampActionHandler,
  setInventoryUseHandler,
  setLeavePickerOpen,
  setRestPickerOpen,
  setSceneChoiceHandler,
  setLossChoiceHandler,
  setWaitPickerOpen,
  type CampAction,
} from "./render";
import type { Rng } from "./rng";
import type { Dir, GameState, Vec } from "./types";

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") ?? "907") || 907;
const demoBump = params.get("demo") === "bump";
/** Legacy ?demo=grapple now opens a normal feral battle (strafe grapple removed). */
const demoGrapple = params.get("demo") === "grapple";
const demoBattle = params.get("demo") === "battle";
const demoBattleFeral = params.get("demo") === "battle-feral" || demoGrapple;
/** ?demo=scene&scene=<id> opens a ripped scene (default kill_feral_imp). */
const demoScene = params.get("demo") === "scene";
const glyphFallbacks = params.get("fallback") === "1";
/** Last 1-indexed beat to resolve in a bump demo. Defaults to 3 (flag ON, lust raised). */
const demoBeat = demoBump ? parseDemoBeat(params.get("beat")) : null;
const anyDemo = demoBump || demoGrapple || demoBattle || demoBattleFeral || demoScene;
/** Skip chargen for demos / ?chargen=0; force with ?chargen=1. */
const wantChargen =
  params.get("chargen") === "1" || (params.get("chargen") !== "0" && !anyDemo);

const created = createGame({ seed, openingLog: true });
let state = created.state;
let rng = created.rng;
const clock = created.clock;
if (!wantChargen) state.flags["chargen.done"] = true;
let chargenDraft: ChargenDraft | null = wantChargen && !isChargenDone(state) ? freshChargenDraft() : null;

const root = document.getElementById("app");
if (!root) throw new Error("#app missing");
const handles = mountApp(root);

let fireFlickerB = false;
let portalPulse = 1;
let lastFlashToggle = 0;
let flashOn = false;

function isFlashing(): boolean {
  return state.pendingBeat != null || state.impFlashBeatsLeft > 0 || isGrappled(state);
}

function visual(): {
  fireFlickerB: boolean;
  portalPulse: number;
  impFlashOn: boolean;
  glyphFallbacks: boolean;
  nowMs: number;
} {
  return {
    fireFlickerB,
    portalPulse,
    impFlashOn: isFlashing() && flashOn,
    glyphFallbacks,
    nowMs: clock.now(),
  };
}

function paint(): void {
  render(handles, state, visual());
}

function handleDir(dir: Dir): void {
  tryMove(state, rng, dir, clock.now());
  flashOn = isFlashing();
  paint();
}

function handleBattle(action: BattleAction): void {
  if (!state.battle || isGrappled(state)) return;
  battleAction(state, rng, action, clock.now());
  flashOn = isFlashing();
  paint();
}
setBattleActionHandler(handleBattle);

function handleInventoryUse(itemKey: string): void {
  if (state.battle || state.lossSim || isGrappled(state)) return;
  const flag = `item.${itemKey}`;
  const n = Number(state.flags[flag] || 0);
  if (n <= 0) return;
  const sceneId = `item_use_${itemKey.toLowerCase()}`;
  if (library.scenes.has(sceneId)) {
    openScene(state, rng, sceneId);
  } else {
    state.flags[flag] = n - 1;
    state.flags["item.last"] = itemKey;
    state.log.push({ text: `You use ${itemKey}. (no use-scene yet)`, kind: "system" });
  }
  paint();
}
setInventoryUseHandler(handleInventoryUse);

function focusActionsTab(): void {
  document.querySelector<HTMLButtonElement>('.tab-btn[data-tab="actions"]')?.click();
}

function handleCampAction(action: CampAction): void {
  if (chargenDraft || state.battle || state.scene || state.lossSim || isGrappled(state)) return;
  if (action === "leave") {
    setLeavePickerOpen(true);
    focusActionsTab();
    paint();
    return;
  }
  if (action === "leave-cancel") {
    setLeavePickerOpen(false);
    paint();
    return;
  }
  if (action === "rest") {
    if (!canCampRest(state)) return;
    setRestPickerOpen(true);
    focusActionsTab();
    paint();
    return;
  }
  if (action === "rest-cancel") {
    setRestPickerOpen(false);
    paint();
    return;
  }
  if (action === "wait") {
    if (!canCampRest(state)) return;
    setWaitPickerOpen(true);
    focusActionsTab();
    paint();
    return;
  }
  if (action === "wait-cancel") {
    setWaitPickerOpen(false);
    paint();
    return;
  }
  if (action === "sleep") {
    if (sleepUntilDawn(state)) {
      closeActionPickers();
      if (maybeCampSleepInvasion(state, rng)) {
        setStatus("Something invades your sleep!");
      } else {
        setStatus("Slept until dawn.");
      }
    }
    paint();
    return;
  }
  if (action === "search") {
    closeActionPickers();
    searchHere(state, rng);
    paint();
    return;
  }
  if (action === "recall") {
    if (doRecallToCamp(state)) {
      closeActionPickers();
      setStatus("Returned to camp.");
    }
    paint();
    return;
  }
  if (action === "rest-till-dawn") {
    if (restTillDawn(state)) {
      closeActionPickers();
      setStatus("Rested until dawn.");
    }
    paint();
    return;
  }
  if ("leaveDir" in action) {
    const before = String(state.flags["world.map"] ?? "camp");
    const ok = takeMapExitByDir(state, action.leaveDir);
    setLeavePickerOpen(false);
    if (ok && String(state.flags["world.map"] ?? "") !== before) {
      setStatus(`Left toward ${action.leaveDir}.`);
    }
    paint();
    return;
  }
  if ("restHours" in action) {
    if (restForHours(state, action.restHours)) {
      closeActionPickers();
      setStatus(`Rested ${action.restHours}h.`);
    }
    paint();
    return;
  }
  if ("waitHours" in action) {
    if (waitForHours(state, action.waitHours)) {
      closeActionPickers();
      setStatus(`Waited ${action.waitHours}h.`);
    }
    paint();
  }
}
setCampActionHandler(handleCampAction);

function pickSceneChoice(index: number): void {
  chooseScene(state, rng, index);
  paint();
}
setSceneChoiceHandler(pickSceneChoice);

function pickLossChoice(index: number): void {
  applyLossChoice(state, index);
  paint();
}
setLossChoiceHandler(pickLossChoice);

function fightAdjacent(): void {
  if (!canStartBattle(state)) return;
  const imp = adjacentImp(state);
  if (!imp) return;
  startBattle(state, imp);
  paint();
}

function setStatus(text: string): void {
  const el = document.querySelector("[data-center-sub]");
  if (el) el.textContent = text;
}

async function reloadLook(): Promise<void> {
  const r = await reloadAppearanceFromJson();
  if (r.ok) {
    setStatus(`Appearance reloaded (${r.count} entries).`);
  } else {
    setStatus(`Appearance reload failed (${r.error}). From a double-clicked file use Load JSON, or setAppearance().`);
  }
  paint();
}

/** Location panel: NovaPixel dual stills; masters preview 1:1 (no browser shrink). */
function bindStillControls(): void {
  const q = <T extends Element>(sel: string) => document.querySelector<T>(sel);
  const posLoc = q<HTMLTextAreaElement>("[data-still-prompt-loc]");
  const posChar = q<HTMLTextAreaElement>("[data-still-prompt-char]");
  const neg = q<HTMLTextAreaElement>("[data-still-negative]");
  const negLoc = q<HTMLTextAreaElement>("[data-still-negative-loc]");
  const status = q<HTMLElement>("[data-still-status]");
  const masterWrap = q<HTMLElement>("[data-still-master-preview]");
  const imgMaster = q<HTMLImageElement>("[data-still-master]");
  if (!posLoc || !posChar || !neg || !negLoc || !status || !masterWrap || !imgMaster) return;
  let settings = loadStillSettings();
  const place = () => locationArtKey(state);
  const charOpts = () => {
    const battle = state.battle;
    const entry = battle
      ? getAppearance(battle.enemyId, battle.enemyKind)
      : getAppearance("pc", "pc");
    return { bg: entry.bg, greenCoded: entry.bg === "magenta" };
  };
  const rebuild = () => {
    const loc = locationPrompt(place(), settings);
    const ch = characterPrompt(state, settings, charOpts());
    posLoc.value = loc.positive;
    negLoc.value = loc.negative;
    posChar.value = ch.positive;
    neg.value = ch.negative;
    delete posLoc.dataset.edited;
    delete posChar.dataset.edited;
  };
  for (const input of document.querySelectorAll<HTMLInputElement>("[data-still-set]")) {
    const k = input.dataset.stillSet as keyof StillSettings;
    input.value = String(settings[k]);
    input.addEventListener("change", () => {
      const v = typeof DEFAULT_STILL[k] === "number" ? Number(input.value) || DEFAULT_STILL[k] : input.value;
      settings = { ...settings, [k]: v };
      saveStillSettings(settings);
    });
  }
  const stackSel = q<HTMLSelectElement>("[data-still-stack]");
  if (stackSel) {
    stackSel.value = settings.stack;
    stackSel.addEventListener("change", () => {
      settings = { ...settings, stack: stackSel.value as StillStack };
      if (settings.stack === "anima") {
        settings = {
          ...settings,
          steps: 30,
          cfg: 4.5,
          prefix: settings.prefix,
        };
      } else if (settings.stack === "novapixel") {
        settings = {
          ...settings,
          checkpoint: settings.checkpoint || DEFAULT_STILL.checkpoint,
          steps: 28,
          cfg: 6.5,
        };
      }
      saveStillSettings(settings);
      for (const input of document.querySelectorAll<HTMLInputElement>("[data-still-set]")) {
        const k = input.dataset.stillSet as keyof StillSettings;
        if (k === "steps" || k === "cfg" || k === "width" || k === "height") {
          input.value = String(settings[k]);
        }
      }
      if (!posLoc.dataset.edited && !posChar.dataset.edited) rebuild();
    });
  }
  const rembgBox = q<HTMLInputElement>("[data-still-use-rembg]");
  if (rembgBox) {
    rembgBox.checked = settings.useRembg;
    rembgBox.addEventListener("change", () => {
      settings = { ...settings, useRembg: rembgBox.checked };
      saveStillSettings(settings);
    });
  }
  neg.addEventListener("change", () => {
    settings = { ...settings, negative: neg.value };
    saveStillSettings(settings);
  });
  negLoc.addEventListener("change", () => {
    settings = { ...settings, locationNegative: negLoc.value };
    saveStillSettings(settings);
  });
  const ckpt = q<HTMLSelectElement>("[data-still-ckpt]");
  const setCkptOptions = (names: string[]) => {
    if (!ckpt) return;
    ckpt.innerHTML = "";
    for (const n of names) {
      const o = document.createElement("option");
      o.value = o.textContent = n;
      ckpt.append(o);
    }
    ckpt.value = settings.checkpoint;
  };
  setCkptOptions([settings.checkpoint]);
  ckpt?.addEventListener("change", () => {
    settings = { ...settings, checkpoint: ckpt.value };
    saveStillSettings(settings);
  });
  const loadModels = async (quiet: boolean) => {
    try {
      const names = await listCheckpoints(settings.endpoint);
      const pick = pickCheckpoint(settings.checkpoint, names);
      if (pick !== settings.checkpoint) {
        settings = { ...settings, checkpoint: pick };
        saveStillSettings(settings);
      }
      setCkptOptions(names);
      if (!quiet) status.textContent = `${names.length} models`;
      return true;
    } catch (e) {
      if (!quiet) status.textContent = e instanceof Error ? e.message : String(e);
      return false;
    }
  };
  q("[data-still-ckpt-load]")?.addEventListener("click", () => void loadModels(false));
  void loadModels(true);
  q("[data-still-refresh]")?.addEventListener("click", rebuild);
  q("[data-still-copy]")?.addEventListener("click", () => {
    void navigator.clipboard?.writeText(
      `LOCATION\n${posLoc.value}\n\nNegative: ${negLoc.value}\n\nCHARACTER\n${posChar.value}\n\nNegative: ${neg.value}`,
    );
    status.textContent = "prompts copied";
  });
  /** Masters go in the 1:1 scroll preview — never into the pixel sprite stack. */
  const showMaster = (url: string) => {
    imgMaster.src = url;
    masterWrap.hidden = false;
  };
  const runLayer = async (layer: "location" | "character") => {
    if (layer === "location" && !posLoc.dataset.edited) {
      const loc = locationPrompt(place(), settings);
      posLoc.value = loc.positive;
      negLoc.value = loc.negative;
    }
    if (layer === "character" && !posChar.dataset.edited) {
      const ch = characterPrompt(state, settings, charOpts());
      posChar.value = ch.positive;
      neg.value = ch.negative;
    }
    const prompt =
      layer === "location"
        ? { positive: posLoc.value, negative: negLoc.value }
        : { positive: posChar.value, negative: neg.value };
    const url = await renderStill(prompt, settings, (s) => (status.textContent = s), layer);
    showMaster(url);
    if (layer === "character" && !settings.useRembg) {
      status.textContent = "master ready — run tools/process_character_sprite.py (chroma → 72×128 / 144×256)";
    }
  };
  const bindMake = (sel: string, layers: ("location" | "character")[]) => {
    q(sel)?.addEventListener("click", (ev) => {
      (ev.currentTarget as HTMLElement).blur();
      status.textContent = "sending…";
      void (async () => {
        try {
          await loadModels(true);
          for (const layer of layers) await runLayer(layer);
          if (!status.textContent?.includes("process_character")) status.textContent = "";
        } catch (e: unknown) {
          status.textContent = e instanceof Error ? e.message : String(e);
        }
      })();
    });
  };
  bindMake("[data-still-make]", ["location", "character"]);
  bindMake("[data-still-make-loc]", ["location"]);
  bindMake("[data-still-make-char]", ["character"]);
  posLoc.addEventListener("input", () => (posLoc.dataset.edited = "1"));
  posChar.addEventListener("input", () => (posChar.dataset.edited = "1"));
  rebuild();
}

function bindAppearanceControls(): void {
  document.querySelector("[data-appearance-reload]")?.addEventListener("click", (ev) => {
    void reloadLook();
    (ev.currentTarget as HTMLElement).blur();
  });
  const file = document.querySelector<HTMLInputElement>("[data-appearance-file]");
  document.querySelector("[data-appearance-load]")?.addEventListener("click", (ev) => {
    file?.click();
    (ev.currentTarget as HTMLElement).blur();
  });
  file?.addEventListener("change", () => {
    const f = file.files?.[0];
    if (!f) return;
    void f.text().then((text) => {
      const r = loadAppearanceFromText(text);
      setStatus(r.ok ? `Appearance loaded from ${f.name} (${r.count} entries).` : `Bad appearance JSON: ${r.error}`);
      file.value = "";
      paint();
    });
  });
}
bindAppearanceControls();
installAppearanceApi();
bindStillControls();
// Quiet startup load: works on http (dev server). On file:// the fetch fails and built-in defaults stay.
void reloadAppearanceFromJson().then(() => {
  for (const e of listAppearance()) {
    if (e.sprite) preloadSprite(e.sprite);
    if (e.portrait) preloadSprite(e.portrait);
  }
});

function chargenOverlayHtml(draft: ChargenDraft): string {
  if (draft.step === "name") {
    return `
      <div class="chargen" data-chargen>
        <h2 class="chargen-title">Character creation</h2>
        <p class="chargen-copy">What is your name?</p>
        <input class="chargen-input" type="text" maxlength="16" data-chargen-name placeholder="Champion" value="${escapeAttr(draft.name)}" />
        <div class="chargen-actions">
          <button type="button" class="action-btn" data-chargen-next>OK</button>
        </div>
      </div>`;
  }
  if (draft.step === "gender") {
    return `
      <div class="chargen" data-chargen>
        <h2 class="chargen-title">Gender</h2>
        <p class="chargen-copy">Are you a man, a woman, or a hermaphrodite?</p>
        <div class="chargen-actions">
          <button type="button" class="action-btn" data-chargen-gender="male">Man</button>
          <button type="button" class="action-btn" data-chargen-gender="female">Woman</button>
          <button type="button" class="action-btn" data-chargen-gender="herm">Herm</button>
        </div>
      </div>`;
  }
  if (draft.step === "endowment") {
    return `
      <div class="chargen" data-chargen>
        <h2 class="chargen-title">Born gift</h2>
        <p class="chargen-copy">Every person is born with a gift. What's yours?</p>
        <div class="chargen-actions chargen-actions--wrap">
          ${CHARGEN_ENDOWMENTS.map(
            (e) =>
              `<button type="button" class="action-btn" data-chargen-endowment="${e.id}" title="${escapeAttr(e.hint)}">${escapeAttr(e.label)}</button>`,
          ).join("")}
        </div>
      </div>`;
  }
  return `
    <div class="chargen" data-chargen>
      <h2 class="chargen-title">History</h2>
      <p class="chargen-copy">Before you became a champion, what were you doing?</p>
      <div class="chargen-actions chargen-actions--wrap">
        ${CHARGEN_HISTORIES.map(
          (h) =>
            `<button type="button" class="action-btn" data-chargen-history="${h.id}" title="${escapeAttr(h.hint)}">${escapeAttr(h.label)}</button>`,
        ).join("")}
      </div>
    </div>`;
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function syncChargenOverlay(): void {
  let el = document.querySelector<HTMLElement>("[data-chargen-root]");
  if (!chargenDraft) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.className = "chargen-root";
    el.dataset.chargenRoot = "";
    document.body.appendChild(el);
    el.addEventListener("click", onChargenClick);
  }
  el.innerHTML = chargenOverlayHtml(chargenDraft);
  const input = el.querySelector<HTMLInputElement>("[data-chargen-name]");
  input?.focus();
  input?.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      advanceChargenName(input.value);
    }
  });
}

function advanceChargenName(raw: string): void {
  if (!chargenDraft || chargenDraft.step !== "name") return;
  chargenDraft.name = raw.trim().slice(0, 16) || "Champion";
  chargenDraft.step = "gender";
  syncChargenOverlay();
}

function onChargenClick(ev: MouseEvent): void {
  if (!chargenDraft) return;
  const t = ev.target as HTMLElement;
  if (t.closest("[data-chargen-next]")) {
    const input = document.querySelector<HTMLInputElement>("[data-chargen-name]");
    advanceChargenName(input?.value ?? "");
    return;
  }
  const g = t.closest<HTMLElement>("[data-chargen-gender]");
  if (g?.dataset.chargenGender) {
    chargenDraft.gender = g.dataset.chargenGender as ChargenGender;
    chargenDraft.step = "endowment";
    syncChargenOverlay();
    return;
  }
  const e = t.closest<HTMLElement>("[data-chargen-endowment]");
  if (e?.dataset.chargenEndowment) {
    chargenDraft.endowment = e.dataset.chargenEndowment as ChargenEndowment;
    chargenDraft.step = "history";
    syncChargenOverlay();
    return;
  }
  const h = t.closest<HTMLElement>("[data-chargen-history]");
  if (h?.dataset.chargenHistory) {
    chargenDraft.history = h.dataset.chargenHistory as ChargenHistory;
    applyChargen(state, chargenDraft);
    chargenDraft = null;
    syncChargenOverlay();
    paint();
  }
}

syncChargenOverlay();

window.addEventListener("keydown", (ev) => {
  if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const tag = (ev.target as HTMLElement | null)?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (chargenDraft) {
    ev.preventDefault();
    return;
  }

  if (ev.key === "r" || ev.key === "R") {
    ev.preventDefault();
    void reloadLook();
    return;
  }

  if (lossSimOpen(state)) {
    const n = Number(ev.key);
    if (Number.isInteger(n) && n >= 1 && n <= 9) {
      ev.preventDefault();
      pickLossChoice(n - 1);
    } else if (keyToDir(ev.key)) {
      ev.preventDefault();
    }
    return;
  }

  if (state.scene) {
    const n = Number(ev.key);
    if (Number.isInteger(n) && n >= 1 && n <= 9) {
      ev.preventDefault();
      pickSceneChoice(n - 1);
    } else if (keyToDir(ev.key)) {
      ev.preventDefault(); // no walking while a scene is open
    }
    return;
  }

  if (state.battle && !isGrappled(state)) {
    const action = keyToBattleAction(ev.key);
    if (action) {
      ev.preventDefault();
      handleBattle(action);
    } else if (keyToDir(ev.key)) {
      ev.preventDefault(); // WASD does nothing mid-battle
    }
    return;
  }

  if ((ev.key === "f" || ev.key === "F") && !isGrappled(state)) {
    ev.preventDefault();
    fightAdjacent();
    return;
  }

  const dir = keyToDir(ev.key);
  if (!dir) return;
  ev.preventDefault();
  // Walking into any adjacent foe (imp, feral / FeralImps, …) starts normal battle.
  const target = bumpedRegularImp(state, dir);
  if (target) {
    startBattle(state, target);
    paint();
    return;
  }
  handleDir(dir);
});

function tick(now: number): void {
  fireFlickerB = Math.floor(now / 280) % 2 === 1;
  portalPulse = 0.5 + 0.5 * Math.sin(now / 900);
  if (isGrappled(state)) {
    // Grapple entry paths are disabled; keep ticking if a save/demo still has one.
    tickGrapple(state, rng, clock.now());
  }
  if (isFlashing()) {
    const slice = Math.floor(now / 150);
    if (slice !== lastFlashToggle) {
      lastFlashToggle = slice;
      flashOn = !flashOn;
    }
  } else {
    flashOn = false;
  }
  paint();
  requestAnimationFrame(tick);
}

paint();
requestAnimationFrame(tick);

/** Hook for tests and the scripted screenshot. Not a player control. */
export type TestHook = {
  getState: () => GameState;
  getRng: () => Rng;
  tryMove: (dir: Dir) => ReturnType<typeof tryMove>;
  replace: (next: GameState, nextRng: Rng) => void;
  render: () => void;
  now: () => number;
};

const hook: TestHook = {
  getState: () => state,
  getRng: () => rng,
  tryMove: (dir) => {
    const result = tryMove(state, rng, dir, clock.now());
    paint();
    return result;
  },
  replace: (next, nextRng) => {
    state = next;
    rng = nextRng;
    paint();
  },
  render: paint,
  now: () => clock.now(),
};

(window as Window & { __cocAsciiTest?: TestHook }).__cocAsciiTest = hook;

if (demoBump && demoBeat != null) {
  runDemoBump(demoBeat);
  paint();
} else if (demoBattle || demoBattleFeral) {
  runDemoBattle(demoBattleFeral);
  paint();
} else if (demoScene) {
  openScene(state, rng, params.get("scene") ?? "kill_feral_imp");
  paint();
}

/**
 * Walks the player one step west so a two-tile-west imp walks into them.
 * Contact now starts a battle (the old bump beats are no longer triggered),
 * so the extra presses are idle turns inside the battle.
 */
function runDemoBump(throughBeat: number): void {
  state.imp = { x: state.player.x - 2, y: state.player.y };
  // Park ferals so they stay visible and don't steal the bump.
  const parked = [
    { x: state.player.x + 4, y: state.player.y - 2 },
    { x: state.player.x + 5, y: state.player.y + 2 },
  ];
  feralImps(state).forEach((f, i) => {
    const slot = parked[i] ?? { x: 2, y: 2 };
    f.pos = { ...slot };
  });
  rng = preferPlayerThenFirst(rng, () => state.player);
  tryMove(state, rng, "W", clock.now());
  // Beats 2..throughBeat each take one WASD press; direction is ignored.
  for (let beat = 2; beat <= throughBeat; beat++) {
    tryMove(state, rng, "S", clock.now());
  }
}

/** Parks the chosen foe next to the player and starts a battle with it. */
function runDemoBattle(feral: boolean): void {
  const target = feral ? feralImps(state)[0] : state.imps.find((i) => i.kind === "imp");
  if (!target) return;
  target.pos = { x: state.player.x - 1, y: state.player.y };
  startBattle(state, target);
}

function parseDemoBeat(raw: string | null): number {
  const n = Number(raw ?? "3");
  if (!Number.isFinite(n)) return 3;
  return Math.min(4, Math.max(1, Math.trunc(n)));
}

function preferPlayerThenFirst(fallback: Rng, playerOf: () => Vec): Rng {
  return {
    next: () => fallback.next(),
    int: (n) => fallback.int(n),
    intInclusive: (min, max) => fallback.intInclusive(min, max),
    pick: (items) => {
      const p = playerOf();
      const hit = items.find(
        (it) => isVec(it) && it.x === p.x && it.y === p.y,
      );
      return (hit ?? items[0]) as (typeof items)[0];
    },
  };
}

function isVec(it: unknown): it is Vec {
  return typeof it === "object" && it !== null && "x" in it && "y" in it;
}
