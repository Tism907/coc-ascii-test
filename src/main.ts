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
  stillGenSize,
  type StillSettings,
  type StillStack,
} from "./still";
import {
  boxDownscale,
  chromaKeyToAlpha,
  fittedSize,
  keyPlateToAlpha,
  resolveChromaBg,
  type ChromaBg,
  type RgbaBuffer,
} from "./sprite-pipeline";
import {
  createGame,
  wireImpAlias,
  feralImps,
  isGrappled,
  keyToDir,
  maybeCampSleepInvasion,
  answerEdge,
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
  CHARGEN_BUILDS,
  CHARGEN_ENDOWMENTS,
  CHARGEN_EYES,
  CHARGEN_HAIR,
  CHARGEN_HISTORIES,
  CHARGEN_SKIN,
  CHARGEN_TONES,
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
import { depositCamp } from "./camp-site";
import { clearStorage, loadFromStorage, saveToStorage } from "./save";
import { applyLossChoice, lossSimOpen } from "./loss-sim";
import { locationArtKey, resettleStaleOverworld } from "./world";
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
if (!anyDemo) {
  const saved = loadFromStorage();
  if (saved) {
    wireImpAlias(saved);
    resettleStaleOverworld(saved);
    state = saved;
  }
}
if (!wantChargen) state.flags["chargen.done"] = true;
let chargenDraft: ChargenDraft | null = wantChargen && !isChargenDone(state) ? freshChargenDraft() : null;
let pauseOpen = false;
const heldDirs = new Set<Dir>();
let walkDir: Dir | null = null;
let walkTimer: number | null = null;
const WALK_MS = 120;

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
  if (action === "edge-yes" || action === "edge-no") {
    if (answerEdge(state, action === "edge-yes")) {
      setStatus(action === "edge-yes" ? "You enter." : "You turn back.");
    }
    paint();
    return;
  }
  if (chargenDraft || state.battle || state.scene || state.lossSim || state.edgeAsk || isGrappled(state)) return;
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
  if (action === "make-camp") {
    if (depositCamp(state)) {
      closeActionPickers();
      setStatus("Camp is down.");
    } else {
      setStatus("No room for a camp here.");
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
  if (typeof action === "string") return;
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

function syncPause(): void {
  let el = document.querySelector<HTMLElement>("[data-pause-root]");
  if (!pauseOpen) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.className = "chargen-root";
    el.dataset.pauseRoot = "";
    document.body.appendChild(el);
  }
  el.innerHTML = `
    <div class="chargen" data-pause>
      <h2 class="chargen-title">Paused</h2>
      <p class="chargen-copy">Save keeps this champion, including camp and what happened since the last sleep.</p>
      <div class="chargen-actions chargen-actions--wrap">
        <button type="button" class="action-btn" data-save>Save</button>
        <button type="button" class="action-btn" data-load>Load</button>
        <button type="button" class="action-btn" data-new-game>New Game</button>
        <button type="button" class="action-btn" data-appearance-load>Load appearance JSON</button>
        <button type="button" class="action-btn" data-pause-close>Back</button>
      </div>
    </div>`;
}

function doSave(): void {
  setStatus(saveToStorage(state) ? "Saved." : "Could not save.");
  paint();
}

function doLoad(): void {
  const next = loadFromStorage();
  if (!next) {
    setStatus("No save.");
    paint();
    return;
  }
  wireImpAlias(next);
  resettleStaleOverworld(next);
  state = next;
  chargenDraft = isChargenDone(state) ? null : freshChargenDraft();
  pauseOpen = false;
  syncPause();
  syncChargenOverlay();
  setStatus("Loaded.");
  paint();
}

function doNewGame(): void {
  clearStorage();
  const g = createGame({ seed, openingLog: true });
  rng = g.rng;
  state = g.state;
  chargenDraft = freshChargenDraft();
  pauseOpen = false;
  syncPause();
  syncChargenOverlay();
  setStatus("New game.");
  paint();
}

document.addEventListener("click", (ev) => {
  const t = ev.target as HTMLElement | null;
  if (!t) return;
  if (t.closest("[data-save]")) {
    doSave();
    return;
  }
  if (t.closest("[data-load]")) {
    doLoad();
    return;
  }
  if (t.closest("[data-new-game]")) {
    doNewGame();
    return;
  }
  if (t.closest("[data-menu]")) {
    if (chargenDraft) return;
    pauseOpen = true;
    syncPause();
    return;
  }
  if (t.closest("[data-pause-close]")) {
    pauseOpen = false;
    syncPause();
  }
});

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
  const locImg = q<HTMLImageElement>("[data-still-loc]");
  const charCanvas = q<HTMLCanvasElement>("[data-still-char]");
  if (!posLoc || !posChar || !neg || !negLoc || !status || !masterWrap || !locImg || !charCanvas) return;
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
        if (k === "steps" || k === "cfg") {
          input.value = String(settings[k]);
        }
      }
      if (!posLoc.dataset.edited && !posChar.dataset.edited) rebuild();
      refreshSize();
    });
  }
  const refreshSize = () => {
    const c = stillGenSize(settings, "character");
    const l = stillGenSize(settings, "location");
    const el = q("[data-still-size]");
    if (el) el.textContent = `Character ${c.w}×${c.h} · Location ${l.w}×${l.h}`;
  };
  refreshSize();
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
    refreshSize();
  });
  const loadModels = async (quiet: boolean) => {
    try {
      const names = await listCheckpoints(settings.endpoint);
      const pick = pickCheckpoint(settings.checkpoint, names);
      if (pick !== settings.checkpoint) {
        settings = { ...settings, checkpoint: pick };
        saveStillSettings(settings);
        refreshSize();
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
  /** Location sits behind. The character is chroma-keyed, box-fit, and drawn on top. */
  let locBuf: RgbaBuffer | null = null;
  let charBuf: RgbaBuffer | null = null;
  const syncComposite = () => {
    const hasLoc = !locImg.hidden && locImg.getAttribute("src") != null;
    const hasChar = !charCanvas.hidden;
    charCanvas.classList.toggle("is-overlay", hasLoc && hasChar);
    masterWrap.hidden = !hasLoc && !hasChar;
  };
  const previewMax = () => {
    const host = masterWrap.parentElement ?? masterWrap;
    return { w: Math.max(96, (host.clientWidth || 220) - 4), h: 384 };
  };
  const imageDataFrom = (buf: RgbaBuffer) => new ImageData(new Uint8ClampedArray(buf.data), buf.width, buf.height);
  const bufToUrl = (buf: RgbaBuffer) => {
    const c = document.createElement("canvas");
    c.width = buf.width;
    c.height = buf.height;
    const ctx = c.getContext("2d");
    if (!ctx) return "";
    ctx.putImageData(imageDataFrom(buf), 0, 0);
    return c.toDataURL();
  };
  const loadImage = (url: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("image failed to load"));
      img.src = url;
    });
  const imageToRgba = (img: HTMLImageElement): RgbaBuffer => {
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    ctx.drawImage(img, 0, 0);
    const frame = ctx.getImageData(0, 0, c.width, c.height);
    return { width: c.width, height: c.height, data: frame.data };
  };
  const paintPreview = () => {
    const max = previewMax();
    const locFit = locBuf ? fittedSize(locBuf.width, locBuf.height, max.w, max.h) : null;
    const charFit = charBuf ? fittedSize(charBuf.width, charBuf.height, max.w, max.h) : null;
    if (locBuf && locFit) {
      const small = boxDownscale(locBuf, locFit.w, locFit.h);
      locImg.src = bufToUrl(small);
      locImg.width = small.width;
      locImg.height = small.height;
      locImg.hidden = false;
    }
    if (charBuf) {
      const frameW = locFit?.w ?? charFit?.w ?? charBuf.width;
      const frameH = locFit?.h ?? charFit?.h ?? charBuf.height;
      const sprite = fittedSize(charBuf.width, charBuf.height, frameW, frameH);
      const scaled = boxDownscale(charBuf, sprite.w, sprite.h);
      const ctx = charCanvas.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      charCanvas.width = frameW;
      charCanvas.height = frameH;
      ctx.clearRect(0, 0, frameW, frameH);
      ctx.putImageData(imageDataFrom(scaled), Math.floor((frameW - scaled.width) / 2), Math.floor((frameH - scaled.height) / 2));
      charCanvas.hidden = false;
    }
    syncComposite();
  };
  const showLocation = async (url: string) => {
    locBuf = imageToRgba(await loadImage(url));
    paintPreview();
  };
  const showCharacter = async (url: string, bg: ChromaBg) => {
    const img = await loadImage(url);
    try {
      const rgba = imageToRgba(img);
      chromaKeyToAlpha(rgba, bg);
      const plated = keyPlateToAlpha(rgba);
      charBuf = rgba;
      paintPreview();
      if (!plated && rgba.data[3] !== 0) {
        status.textContent = "Character background stayed opaque. It was not a flat plate the key could cut.";
      }
    } catch {
      status.textContent = "Character stayed opaque. ComfyUI needs --enable-cors-header \"*\" to key the background.";
      charBuf = null;
      const fit = fittedSize(img.naturalWidth, img.naturalHeight, previewMax().w, previewMax().h);
      const ctx = charCanvas.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      charCanvas.width = fit.w;
      charCanvas.height = fit.h;
      ctx.drawImage(img, 0, 0, fit.w, fit.h);
      charCanvas.hidden = false;
      syncComposite();
    }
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
    if (layer === "location") await showLocation(url);
    else await showCharacter(url, resolveChromaBg({ ...charOpts(), fallback: settings.chromaBg }));
  };
  const bindMake = (sel: string, layers: ("location" | "character")[]) => {
    q(sel)?.addEventListener("click", (ev) => {
      (ev.currentTarget as HTMLElement).blur();
      status.textContent = "sending…";
      void (async () => {
        try {
          await loadModels(true);
          for (const layer of layers) await runLayer(layer);
          if (!status.textContent?.includes("stayed opaque")) status.textContent = "";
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
  document.addEventListener("click", (ev) => {
    const t = ev.target as HTMLElement | null;
    if (!t?.closest("[data-appearance-load]")) return;
    file?.click();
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
  const choice = (step: string, title: string, copy: string, options: { id: string; label: string }[]) => `
      <div class="chargen" data-chargen>
        <h2 class="chargen-title">${escapeAttr(title)}</h2>
        <p class="chargen-copy">${escapeAttr(copy)}</p>
        <div class="chargen-actions chargen-actions--wrap">
          ${options
            .map(
              (o) =>
                `<button type="button" class="action-btn" data-chargen-choice="${escapeAttr(step)}:${escapeAttr(o.id)}">${escapeAttr(o.label)}</button>`,
            )
            .join("")}
        </div>
      </div>`;
  if (draft.step === "build") {
    return choice("build", "Build", "How is your body put together?", CHARGEN_BUILDS.map((b) => ({ id: b.id, label: b.label })));
  }
  if (draft.step === "tone") {
    return choice("tone", "Tone", "How hard is the muscle under that?", CHARGEN_TONES.map((t) => ({ id: t.id, label: t.label })));
  }
  if (draft.step === "hair") {
    return choice("hair", "Hair", "What color is your hair?", CHARGEN_HAIR.map((c) => ({ id: c, label: c })));
  }
  if (draft.step === "skin") {
    return choice("skin", "Skin", "What tone is your skin?", CHARGEN_SKIN.map((c) => ({ id: c, label: c })));
  }
  if (draft.step === "eyes") {
    return choice("eyes", "Eyes", "What color are your eyes?", CHARGEN_EYES.map((c) => ({ id: c, label: c })));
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
    chargenDraft.step = "build";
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
    finishChargen();
    return;
  }
  const pick = t.closest<HTMLElement>("[data-chargen-choice]");
  if (pick?.dataset.chargenChoice && chargenDraft) {
    const [step, value] = pick.dataset.chargenChoice.split(":");
    if (step === "build") {
      chargenDraft.build = value as ChargenDraft["build"];
      chargenDraft.step = "tone";
    } else if (step === "tone") {
      chargenDraft.tone = value as ChargenDraft["tone"];
      chargenDraft.step = "hair";
    } else if (step === "hair") {
      chargenDraft.hair = value ?? "brown";
      chargenDraft.step = "skin";
    } else if (step === "skin") {
      chargenDraft.skin = value ?? "light";
      chargenDraft.step = "eyes";
    } else if (step === "eyes") {
      chargenDraft.eyes = value ?? "brown";
      chargenDraft.step = "endowment";
    }
    syncChargenOverlay();
  }
}

function finishChargen(): void {
  if (!chargenDraft) return;
  applyChargen(state, chargenDraft);
  chargenDraft = null;
  saveToStorage(state);
  syncChargenOverlay();
  setStatus("Character saved.");
  paint();
}

syncChargenOverlay();

function walkHeldBlocked(): boolean {
  return Boolean(
    chargenDraft ||
      pauseOpen ||
      state.battle ||
      state.scene ||
      state.lossSim ||
      state.edgeAsk ||
      isGrappled(state) ||
      lossSimOpen(state),
  );
}

function haltWalk(): void {
  walkDir = null;
  if (walkTimer != null) {
    window.clearInterval(walkTimer);
    walkTimer = null;
  }
}

/** One step of a held direction. Returns false when the hold should stop repeating. */
function stepHeldWalk(): boolean {
  if (!walkDir || walkHeldBlocked()) {
    haltWalk();
    return false;
  }
  const dir = walkDir;
  const target = bumpedRegularImp(state, dir);
  if (target) {
    haltWalk();
    startBattle(state, target);
    paint();
    return false;
  }
  const before = `${state.player.x},${state.player.y}`;
  const result = tryMove(state, rng, dir, clock.now());
  flashOn = isFlashing();
  paint();
  if (walkHeldBlocked()) {
    haltWalk();
    return false;
  }
  const after = `${state.player.x},${state.player.y}`;
  return result.ok || after !== before;
}

function startHeldWalk(dir: Dir): void {
  heldDirs.add(dir);
  walkDir = dir;
  const keep = stepHeldWalk();
  if (!keep || !walkDir) {
    haltWalk();
    return;
  }
  if (walkTimer == null) {
    walkTimer = window.setInterval(() => {
      if (!stepHeldWalk()) haltWalk();
    }, WALK_MS);
  }
}

window.addEventListener("keyup", (ev) => {
  const dir = keyToDir(ev.key);
  if (!dir) return;
  heldDirs.delete(dir);
  if (walkDir !== dir) return;
  const next = heldDirs.values().next().value ?? null;
  if (!next) {
    haltWalk();
    return;
  }
  walkDir = next;
  if (walkTimer == null) startHeldWalk(next);
});

window.addEventListener("blur", () => {
  heldDirs.clear();
  haltWalk();
});

window.addEventListener("keydown", (ev) => {
  if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const tag = (ev.target as HTMLElement | null)?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (ev.key === "Escape") {
    ev.preventDefault();
    if (chargenDraft) return;
    pauseOpen = !pauseOpen;
    syncPause();
    return;
  }

  if (pauseOpen) {
    ev.preventDefault();
    return;
  }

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

  if (state.edgeAsk) {
    if (ev.key === "y" || ev.key === "Y") {
      ev.preventDefault();
      answerEdge(state, true);
      setStatus("You enter.");
      paint();
    } else if (ev.key === "n" || ev.key === "N") {
      ev.preventDefault();
      answerEdge(state, false);
      setStatus("You turn back.");
      paint();
    } else if (keyToDir(ev.key)) {
      ev.preventDefault();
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
  if (heldDirs.has(dir) && walkDir === dir) return;
  startHeldWalk(dir);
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
