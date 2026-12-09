import {
  corBarColor,
  PALETTE,
  paletteCssVars,
  tileColor,
  tileGlyph,
} from "./palette";
import { formatClock, formatStruggleHud, isGrappled } from "./game";
import { ITEMS, itemInfo, playerPerks } from "./scenes/cocx_data";
import { characterSheet } from "./scenes/descriptors";
import { dollLayerUrls } from "./doll";
import {
  availableExits,
  cameraFor,
  currentMap,
  currentMapId,
  districtDisplayName,
  exitDestinationName,
  exitDirLabel,
} from "./world";
import { atCampSite } from "./camp-site";
import { PC_KIND_ID, appearanceVersion, getAppearance, usableBattleImage, usableSprite, type AppearanceEntry } from "./appearance";
import { SPRITE_1X, SPRITE_2X, integerScaleForPanel, spriteSizeFromPath } from "./sprite-pipeline";
import { BATTLE_ACTIONS, type BattleAction } from "./battle";
import { lossChoices, lossFeedText, lossSimOpen } from "./loss-sim";
import { getVolume, isMuted, setVolume, toggleMuted } from "./sounds";
import type { GameState, LogKind } from "./types";
import type { SceneView } from "./scenes/runner";

export interface RenderHandles {
  root: HTMLElement;
  map: HTMLElement;
  log: HTMLElement;
}

/** Equipment list for the Inventory tab. Placeholder only (not in test scope). */
const INVENTORY_SLOTS = [
  "Weapon",
  "Armor",
  "Legs",
  "Feet",
  "Accessory",
  "Ear piercing",
  "Nose piercing",
  "Lip piercing",
  "Tongue piercing",
  "Navel piercing",
  "Nipple piercing",
  "Genital piercing",
];

const REST_HOUR_OPTIONS = [1, 2, 4, 8] as const;

/** Leave / Search / Rest / Sleep / Wait / Recall are live; Explore retired → Search. */
export function actionButtonsMarkup(
  canLeave = true,
  canRest = false,
  canSearch = false,
  canRecall = false,
  canMakeCamp = false,
  campDown = false,
): string {
  const btn = (action: string, label: string, enabled: boolean, title: string) =>
    `<button type="button" class="action-btn" data-camp-action="${escapeHtml(action)}"${
      enabled ? "" : " disabled"
    } title="${escapeHtml(title)}">${escapeHtml(label)}</button>`;
  return `
    <div class="action-grid">
      ${btn("leave", "Leave", canLeave, "Map exits (portal → strip) or Leave picker")}
      ${btn("search", "Search", canSearch, "Search for a fight (camp: Imp Gang; districts: lords/packs too)")}
      ${btn("rest", "Rest", canRest, "Rest for a chosen number of hours (camp only)")}
      ${btn("sleep", "Sleep", canRest, "Sleep until dawn (camp only)")}
      ${btn("wait", "Wait", canRest, "Pass time with no recovery (camp only)")}
      ${btn("rest-till-dawn", "Rest till dawn", canRest, "Rest until 06:00 (camp only)")}
      ${btn(
        "make-camp",
        campDown ? "Move camp" : "Make camp",
        canMakeCamp,
        "Put down the tent and the fire. Rest and sleep happen here.",
      )}
      ${btn("recall", campDown ? "Recall camp" : "Recall portal", canRecall, campDown ? "Return to your camp (+15 min)" : "Return to the portal (+15 min)")}
      <button type="button" class="action-btn" disabled title="[PLACEHOLDER] not in test scope">Masturbate</button>
      <button type="button" class="action-btn" disabled title="[PLACEHOLDER] not in test scope">Stats</button>
      <button type="button" class="action-btn" disabled title="[PLACEHOLDER] not in test scope">Debug: Contrive</button>
    </div>
    <div class="action-hint">${
      canRest
        ? "Camp: Rest / Sleep / Wait. Off-camp: walk or Search for fights. WASD moves the camera world."
        : "Search / walk for encounters. Rest only at camp. Leave opens exits. WASD to move."
    }</div>
  `;
}

function leavePickerMarkup(state: GameState): string {
  const exits = availableExits(state);
  const rows = exits.map((e) => {
    const dir = exitDirLabel(e.dir);
    const name = exitDestinationName(e);
    return `<button type="button" class="action-btn" data-leave-dir="${escapeHtml(e.dir)}">${escapeHtml(dir)} — ${escapeHtml(name)}</button>`;
  });
  const recall =
    !atCampSite(state)
      ? `<button type="button" class="action-btn" data-camp-action="recall">${state.camp ? "Camp — your tent (+15 min)" : "Portal — where you arrived (+15 min)"}</button>`
      : "";
  return `
    <div class="action-grid">
      ${rows.join("")}
      ${recall}
      <button type="button" class="action-btn" data-camp-action="leave-cancel">Cancel</button>
    </div>
    <div class="action-hint">Portal goes to the enemy strip. Forest, lake, and desert ask before you enter.</div>
  `;
}

function restPickerMarkup(): string {
  const rows = REST_HOUR_OPTIONS.map(
    (h) =>
      `<button type="button" class="action-btn" data-rest-hours="${h}">${h} Hour${h === 1 ? "" : "s"}</button>`,
  );
  return `
    <div class="action-grid">
      ${rows.join("")}
      <button type="button" class="action-btn" data-camp-action="rest-till-dawn">Till dawn</button>
      <button type="button" class="action-btn" data-camp-action="rest-cancel">Cancel</button>
    </div>
    <div class="action-hint">Rest recovers HP and fatigue. Till dawn uses the rest rates until 06:00.</div>
  `;
}

function waitPickerMarkup(): string {
  const rows = REST_HOUR_OPTIONS.map(
    (h) =>
      `<button type="button" class="action-btn" data-wait-hours="${h}">${h} Hour${h === 1 ? "" : "s"}</button>`,
  );
  return `
    <div class="action-grid">
      ${rows.join("")}
      <button type="button" class="action-btn" data-camp-action="wait-cancel">Cancel</button>
    </div>
    <div class="action-hint">Wait passes time with no recovery.</div>
  `;
}

export function mountApp(root: HTMLElement): RenderHandles {
  ensurePaletteVars();
  root.innerHTML = `
    <div class="layout-shell">
    <div class="layout-main">
      <div class="col-left">
        <section class="panel panel-time">
          <div class="panel-head">Time</div>
          <div class="panel-body">
            <div class="clock-readout" data-clock></div>
            <div class="weather-placeholder">[PLACEHOLDER] Dawn · Clear</div>
            <div class="time-actions">
              <button type="button" class="ui-btn" data-save>Save</button>
              <button type="button" class="ui-btn" data-load>Load</button>
              <button type="button" class="ui-btn" data-menu>Menu</button>
              <button type="button" class="ui-btn" disabled>A+</button>
              <button type="button" class="ui-btn" disabled>A-</button>
              <button type="button" class="ui-btn" data-mute title="Mute or unmute sounds">Mute</button>
              <button type="button" class="ui-btn" data-appearance-reload title="Reload appearance.json (key: R)">Reload look</button>
              <input type="file" accept=".json,application/json" data-appearance-file hidden />
              <input type="range" class="volume-slider" data-volume min="0" max="100" step="1" title="Volume" />
            </div>
          </div>
        </section>

        <section class="panel panel-corruption" aria-label="Corruption">
          <div class="panel-head">Corruption</div>
          <div class="gauge-wrap">
            <svg viewBox="0 0 100 62" aria-hidden="true">
              <path d="${GAUGE_D}" fill="none" stroke="var(--log-system)" stroke-width="8" stroke-linecap="round"></path>
              <path data-cor-arc d="${GAUGE_D}" fill="none" stroke="var(--bar-cor-low)" stroke-width="8" stroke-linecap="round"
                stroke-dasharray="${GAUGE_LEN}" stroke-dashoffset="${GAUGE_LEN}"></path>
            </svg>
            <div class="gauge-reading" data-cor-reading>0</div>
          </div>
        </section>

        <section class="panel panel-location" aria-label="Location">
          <div class="panel-head">Location</div>
          <div class="panel-body">
            <div class="location-name">Camp</div>
            <div class="location-art" data-still>
              <div class="still-stack" data-still-stack-panel hidden>
                <img data-still-sprite alt="" hidden />
              </div>
              <div class="still-master-preview" data-still-master-preview hidden>
                <div class="still-composite">
                  <img data-still-loc alt="" hidden />
                  <canvas data-still-char hidden></canvas>
                </div>
              </div>
              <div class="still-actions">
                <button type="button" class="btn" data-still-make>Make both</button>
                <button type="button" class="btn" data-still-make-loc>Location</button>
                <button type="button" class="btn" data-still-make-char>Character</button>
              </div>
              <span class="placeholder-tag" data-still-status></span>
              <details style="margin-top: 6px;">
                <summary>Prompt &amp; ComfyUI settings</summary>
                <label>Location prompt</label>
                <textarea data-still-prompt-loc rows="4" style="width: 100%;" spellcheck="false"></textarea>
                <label>Character prompt</label>
                <textarea data-still-prompt-char rows="4" style="width: 100%;" spellcheck="false"></textarea>
                <label>Character negative</label>
                <textarea data-still-negative rows="2" style="width: 100%;" spellcheck="false"></textarea>
                <label>Location negative</label>
                <textarea data-still-negative-loc rows="2" style="width: 100%;" spellcheck="false"></textarea>
                <label>Endpoint <input data-still-set="endpoint" style="width: 100%;" /></label>
                <label>Stack
                  <select data-still-stack>
                    <option value="novapixel">NovaPixel IL v3</option>
                    <option value="anima">Anima (aziib 0.85)</option>
                    <option value="pony">Pony</option>
                  </select>
                </label>
                <label>Checkpoint <select data-still-ckpt style="width: 100%;"></select></label>
                <button type="button" class="btn" data-still-ckpt-load>Load model list</button>
                <span class="placeholder-tag" data-still-size></span>
                <label>Steps <input data-still-set="steps" size="3" /> CFG <input data-still-set="cfg" size="3" /></label>
                <label><input type="checkbox" data-still-use-rembg /> Legacy RemBG (old assets only)</label>
                <button type="button" class="btn" data-still-copy>Copy prompts</button>
                <button type="button" class="btn" data-still-refresh>Rebuild prompts</button>
              </details>
            </div>
          </div>
        </section>
      </div>

      <div class="col-center">
        <div class="center-title" data-center-title>Camp — Exploration</div>
        <div class="center-sub" data-center-sub>WASD to move. Each step is 1 minute.</div>
        <div class="map-legend" data-map-legend></div>
        <div class="center-stack">
          <div class="map-wrap" data-map-wrap>
            <div class="map" data-map aria-label="Camp map"></div>
          </div>
          <div class="battle-view" data-battle-view hidden aria-label="Battle"></div>
          <div class="scene-view" data-scene-view hidden aria-label="Scene"></div>
        </div>
      </div>

      <div class="col-right">
        <section class="panel panel-sheet" aria-label="Character, inventory, and actions">
          <div class="tab-row" role="tablist">
            <button type="button" class="tab-btn active" data-tab="character" role="tab" aria-selected="true">Character</button>
            <button type="button" class="tab-btn" data-tab="inventory" role="tab" aria-selected="false">Inventory</button>
            <button type="button" class="tab-btn" data-tab="actions" role="tab" aria-selected="false">Actions</button>
          </div>
          <div class="tab-page active" data-tab-page="character" role="tabpanel">
            <div class="doll-stack" data-doll title="Paper doll (bust + nipples; stills remain the location fallback)">
              <img data-doll-base alt="" />
              <img data-doll-bust alt="" />
              <img data-doll-nip alt="" hidden />
            </div>
            <dl data-sheet></dl>
            <div class="panel-head" style="margin-top: 10px;">Perks</div>
            <ul class="slot-list" data-perks><li><span class="slot-empty">none yet</span></li></ul>
          </div>
          <div class="tab-page" data-tab-page="inventory" role="tabpanel" hidden>
            <div class="panel-head">Items</div>
            <ul class="slot-list" data-inventory-items></ul>
            <div class="panel-head" style="margin-top: 10px;">Equipment slots</div>
            <ul class="slot-list">
              ${INVENTORY_SLOTS.map(
                (name) =>
                  `<li><span class="slot-name">${escapeHtml(name)}</span><span class="slot-empty">—</span></li>`,
              ).join("")}
            </ul>
          </div>
          <div class="tab-page" data-tab-page="actions" role="tabpanel" hidden>
            <div data-actions-body>${actionButtonsMarkup()}</div>
          </div>
        </section>

        <section class="panel panel-stats">
          <div class="panel-head">Stats</div>
          <div class="stats-card" data-stats-bar></div>
        </section>
      </div>
    </div>
      <section class="panel panel-log">
        <div class="panel-head">Event log</div>
        <div class="log" data-log aria-label="Event log"></div>
      </section>
    </div>
  `;

  bindSheetTabs(root);
  bindSoundControls(root);
  bindBattleButtons(root);
  watchCenterStack(root);

  return {
    root,
    map: root.querySelector("[data-map]")!,
    log: root.querySelector("[data-log]")!,
  };
}

function bindSheetTabs(root: HTMLElement): void {
  const buttons = root.querySelectorAll<HTMLButtonElement>(".tab-btn");
  const pages = root.querySelectorAll<HTMLElement>("[data-tab-page]");
  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const id = btn.dataset.tab;
      for (const b of buttons) {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      }
      for (const page of pages) {
        const on = page.dataset.tabPage === id;
        page.classList.toggle("active", on);
        page.hidden = !on;
      }
    });
  }
}

export function ensurePaletteVars(): void {
  let style = document.getElementById("palette-vars");
  if (!style) {
    style = document.createElement("style");
    style.id = "palette-vars";
    document.head.appendChild(style);
  }
  style.textContent = `:root {\n  ${paletteCssVars()}\n}`;
}

export type CampAction =
  | "leave"
  | "leave-cancel"
  | "rest"
  | "rest-cancel"
  | "rest-till-dawn"
  | "sleep"
  | "wait"
  | "wait-cancel"
  | "search"
  | "recall"
  | "make-camp"
  | "edge-yes"
  | "edge-no"
  | { leaveDir: string }
  | { restHours: number }
  | { waitHours: number };

let battleActionHandler: ((a: BattleAction) => void) | null = null;
let inventoryUseHandler: ((itemKey: string) => void) | null = null;
let campActionHandler: ((action: CampAction) => void) | null = null;
/** Actions panel: Leave → direction list. */
let leavePickerOpen = false;
let restPickerOpen = false;
let waitPickerOpen = false;

/** main.ts: open use-scene / consume when Inventory item clicked. */
export function setInventoryUseHandler(fn: (itemKey: string) => void): void {
  inventoryUseHandler = fn;
}

/** main.ts: Leave / Rest / Sleep / Wait camp actions. */
export function setCampActionHandler(fn: ((action: CampAction) => void) | null): void {
  campActionHandler = fn;
}

export function setLeavePickerOpen(open: boolean): void {
  leavePickerOpen = open;
  if (open) {
    restPickerOpen = false;
    waitPickerOpen = false;
  }
  lastActionsKey = ""; // force Actions panel rebuild on next render
}

export function setRestPickerOpen(open: boolean): void {
  restPickerOpen = open;
  if (open) {
    leavePickerOpen = false;
    waitPickerOpen = false;
  }
  lastActionsKey = "";
}

export function setWaitPickerOpen(open: boolean): void {
  waitPickerOpen = open;
  if (open) {
    leavePickerOpen = false;
    restPickerOpen = false;
  }
  lastActionsKey = "";
}

export function isLeavePickerOpen(): boolean {
  return leavePickerOpen;
}

export function closeActionPickers(): void {
  leavePickerOpen = false;
  restPickerOpen = false;
  waitPickerOpen = false;
  lastActionsKey = "";
}

let lastSheetKey = "";
/** Character tab: CoCX appearance descriptors (descriptors.ts). */
function renderSheet(root: HTMLElement, state: GameState): void {
  const el = root.querySelector<HTMLElement>("[data-sheet]");
  if (!el) return;
  const rows = characterSheet(state);
  const key = JSON.stringify(rows);
  if (key === lastSheetKey) return;
  lastSheetKey = key;
  el.innerHTML = rows
    .map(([k, v]) => `<div class="sheet-row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
    .join("");
}

let lastDollKey = "";
/** Character tab paper-doll: base + bust + optional nipple overlay. */
function renderDoll(root: HTMLElement, state: GameState): void {
  const base = root.querySelector<HTMLImageElement>("[data-doll-base]");
  const bust = root.querySelector<HTMLImageElement>("[data-doll-bust]");
  const nip = root.querySelector<HTMLImageElement>("[data-doll-nip]");
  if (!base || !bust) return;
  const urls = dollLayerUrls(state);
  const key = `${urls.step}|${urls.nip ?? ""}`;
  if (key === lastDollKey && base.src) return;
  lastDollKey = key;
  base.src = urls.base;
  bust.src = urls.bust;
  bust.hidden = urls.step <= 1;
  if (nip) {
    if (urls.nip) {
      nip.src = urls.nip;
      nip.hidden = false;
    } else {
      nip.removeAttribute("src");
      nip.hidden = true;
    }
  }
}

let lastInvKey = "";
function renderInventory(root: HTMLElement, state: GameState): void {
  const el = root.querySelector<HTMLElement>("[data-inventory-items]");
  if (!el) return;
  const rows: { key: string; name: string; n: number }[] = [];
  for (const [k, v] of Object.entries(state.flags)) {
    if (!k.startsWith("item.") || k === "item.last") continue;
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 0) continue;
    const key = k.slice(5);
    const info = itemInfo(key) ?? ITEMS[key];
    rows.push({ key, name: info?.name ?? key, n });
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  const key = rows.map((r) => `${r.key}:${r.n}`).join("|");
  if (key === lastInvKey) return;
  lastInvKey = key;
  el.innerHTML = rows.length
    ? rows
        .map(
          (r) =>
            `<li><button type="button" class="btn inv-use" data-use-item="${escapeHtml(r.key)}"><span class="slot-name">${escapeHtml(r.name)}</span> ×${r.n}</button></li>`,
        )
        .join("")
    : `<li><span class="slot-empty">empty</span></li>`;
}

let lastPerksKey = "";
/** Character tab: the player's CoCX perks (name; description on hover). */
function renderPerks(root: HTMLElement, state: GameState): void {
  const el = root.querySelector<HTMLElement>("[data-perks]");
  if (!el) return;
  const perks = playerPerks(state);
  const key = perks.map((p) => p.id).join("|");
  if (key === lastPerksKey) return;
  lastPerksKey = key;
  el.innerHTML = perks.length
    ? perks.map((p) => `<li title="${escapeHtml(p.desc)}"><span class="slot-name">${escapeHtml(p.name)}</span></li>`).join("")
    : `<li><span class="slot-empty">none yet</span></li>`;
}

/** main.ts registers this; clicks on the battle buttons in the Actions panel call it. */
let sceneChoiceHandler: ((index: number) => void) | null = null;
let sceneClickBound = false;

/** main.ts registers how a clicked scene choice is applied. */
export function setSceneChoiceHandler(fn: (index: number) => void): void {
  sceneChoiceHandler = fn;
}

let lossChoiceHandler: ((index: number) => void) | null = null;
let lossClickBound = false;

/** main.ts registers how a clicked imp-loss choice is applied. */
export function setLossChoiceHandler(fn: (index: number) => void): void {
  lossChoiceHandler = fn;
}

function renderLossSimView(el: HTMLElement, state: GameState): void {
  const sim = state.lossSim;
  if (!sim) return;
  if (!lossClickBound) {
    lossClickBound = true;
    el.addEventListener("click", (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLElement>("[data-loss-choice]");
      if (btn && lossChoiceHandler) lossChoiceHandler(Number(btn.dataset.lossChoice));
    });
  }
  const paras = lossFeedText(sim)
    .split(/\n{2,}/)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  const choices = lossChoices(sim)
    .map((c, i) => `<button type="button" class="action-btn scene-choice" data-loss-choice="${i}">${i + 1} ${escapeHtml(c.label)}</button>`)
    .join("");
  const html = `
    <div class="scene-text">${paras}</div>
    <div class="scene-choices">${choices}</div>
    <div class="scene-meta">imp loss · ${escapeHtml(sim.position)} · beat ${sim.turn} · commitment ${sim.commitment}</div>`;
  if (el.dataset.lastHtml !== html) {
    el.dataset.lastHtml = html;
    el.innerHTML = html;
  }
}

function renderSceneView(el: HTMLElement, scene: SceneView): void {
  if (!sceneClickBound) {
    sceneClickBound = true;
    el.addEventListener("click", (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLElement>("[data-scene-choice]");
      if (btn && sceneChoiceHandler) sceneChoiceHandler(Number(btn.dataset.sceneChoice));
    });
  }
  const paras = scene.text
    .split(/\n{2,}/)
    .map((p) => `<p>${escapeHtml(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`)
    .join("");
  const choices = scene.choices
    .map((c, i) => `<button type="button" class="action-btn scene-choice" data-scene-choice="${i}">${i + 1} ${escapeHtml(c.label)}</button>`)
    .join("");
  const gaps = scene.unresolved.length
    ? ` · unresolved: ${scene.unresolved.map(escapeHtml).join(", ")}`
    : "";
  const html = `
    <div class="scene-text">${paras}</div>
    <div class="scene-choices">${choices}</div>
    <div class="scene-meta">${escapeHtml(scene.id)} · rip TODOs: ${scene.todo}${gaps}<br>${escapeHtml(scene.source)}</div>`;
  if (el.dataset.lastHtml !== html) {
    el.dataset.lastHtml = html;
    el.innerHTML = html;
  }
}

export function setBattleActionHandler(fn: (a: BattleAction) => void): void {
  battleActionHandler = fn;
}

function bindBattleButtons(root: HTMLElement): void {
  root.addEventListener("click", (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-battle-action]");
    if (btn && !btn.disabled) {
      battleActionHandler?.(btn.dataset.battleAction as BattleAction);
      btn.blur();
      return;
    }
    const use = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-use-item]");
    if (use && use.dataset.useItem) {
      inventoryUseHandler?.(use.dataset.useItem);
      use.blur();
      return;
    }
    const leaveDir = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-leave-dir]");
    if (leaveDir && leaveDir.dataset.leaveDir) {
      campActionHandler?.({ leaveDir: leaveDir.dataset.leaveDir });
      leaveDir.blur();
      return;
    }
    const restHours = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-rest-hours]");
    if (restHours && restHours.dataset.restHours) {
      campActionHandler?.({ restHours: Number(restHours.dataset.restHours) });
      restHours.blur();
      return;
    }
    const waitHours = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-wait-hours]");
    if (waitHours && waitHours.dataset.waitHours) {
      campActionHandler?.({ waitHours: Number(waitHours.dataset.waitHours) });
      waitHours.blur();
      return;
    }
    const camp = (ev.target as HTMLElement).closest<HTMLButtonElement>("[data-camp-action]");
    if (camp && !camp.disabled && camp.dataset.campAction) {
      const a = camp.dataset.campAction;
      if (
        a === "leave" ||
        a === "leave-cancel" ||
        a === "rest" ||
        a === "rest-cancel" ||
        a === "rest-till-dawn" ||
        a === "sleep" ||
        a === "wait" ||
        a === "wait-cancel" ||
        a === "search" ||
        a === "recall" ||
        a === "make-camp" ||
        a === "edge-yes" ||
        a === "edge-no"
      ) {
        campActionHandler?.(a);
      }
      camp.blur();
    }
  });
}

let wasInBattle = false;
let tabBeforeBattle = "character";
let lastActionsKey = "";
const lastHtml = new WeakMap<Element, string>();

/** Set innerHTML only when it changed, so images and scroll positions do not reset every frame. */
function setHtml(el: Element, html: string): void {
  if (lastHtml.get(el) === html) return;
  lastHtml.set(el, html);
  el.innerHTML = html;
}

function setText(el: Element | null, text: string): void {
  if (el && el.textContent !== text) el.textContent = text;
}

export function render(
  handles: RenderHandles,
  state: GameState,
  opts: { fireFlickerB: boolean; portalPulse: number; impFlashOn: boolean; glyphFallbacks: boolean; nowMs?: number },
): void {
  const nowMs = opts.nowMs ?? Date.now();
  renderPerks(handles.root, state);
  renderSheet(handles.root, state);
  renderDoll(handles.root, state);
  renderInventory(handles.root, state);
  setText(
    handles.root.querySelector(".location-name"),
    currentMapId(state) === "overworld"
      ? `${districtDisplayName(state)}`
      : currentMap(state).name,
  );
  const clockText = formatClock(state.day, state.minuteOfDay);
  for (const el of handles.root.querySelectorAll("[data-clock]")) {
    el.textContent = clockText;
  }
  const hud = formatStruggleHud(state, nowMs);
  const battle = state.battle;
  setText(
    handles.root.querySelector("[data-center-title]"),
    lossSimOpen(state) ? "Camp — Loss" : state.scene ? "Camp — Scene" : battle ? "Camp — Battle" : "Camp — Exploration",
  );
  const sub = handles.root.querySelector("[data-center-sub]");
  if (sub) {
    const idle = state.scene || lossSimOpen(state)
      ? "Number keys or click to choose."
      : battle
      ? "Actions panel or keys 1 Attack, 2 Tease, 3 Item, 4 Flee."
      : "WASD to move. Each step is 1 minute. F fights an adjacent imp.";
    setText(sub, hud ?? idle);
  }
  setText(handles.root.querySelector("[data-map-legend]"), battle ? `Turn ${battle.turn} vs ${battle.enemyName}` : legendText(state));
  const mapWrap = handles.root.querySelector<HTMLElement>("[data-map-wrap]");
  const battleView = handles.root.querySelector<HTMLElement>("[data-battle-view]");
  const sceneView = handles.root.querySelector<HTMLElement>("[data-scene-view]");
  const scene = state.scene;
  const loss = lossSimOpen(state);
  if (mapWrap) mapWrap.hidden = battle != null || scene != null || loss;
  if (battleView) battleView.hidden = battle == null || scene != null || loss;
  if (sceneView) sceneView.hidden = scene == null && !loss;
  if (loss && sceneView) {
    renderLossSimView(sceneView, state);
  } else if (scene && sceneView) {
    renderSceneView(sceneView, scene);
  } else if (battle && battleView) {
    renderBattleView(battleView, state, nowMs);
  } else {
    renderMap(handles.map, state, opts);
    fitMapToWrap(handles.map);
  }
  syncBattleActions(handles.root, state);
  renderLocationSprite(handles.root, state);
  renderLog(handles.log, state);
  renderCorruptionGauge(handles.root, state);
  renderStatsBar(handles.root, state, nowMs);
}

/** Location panel: integer-scale the loaded sprite so it fits without a fractional shrink. */
function renderLocationSprite(root: HTMLElement, state: GameState): void {
  const img = root.querySelector<HTMLImageElement>("[data-still-sprite]");
  const panel = root.querySelector<HTMLElement>("[data-still-stack-panel]");
  if (!img || !panel) return;
  const battle = state.battle;
  const entry = battle
    ? getAppearance(battle.enemyId, battle.enemyKind)
    : getAppearance("pc", PC_KIND_ID);
  const panelH = panel.clientHeight || 256;
  const path2 = usableBattleImage(entry, true);
  const h2 = path2 && entry.portrait2x && path2 === entry.portrait2x ? spriteSizeFromPath(path2, SPRITE_2X).h : Infinity;
  const prefer2x = h2 <= panelH;
  const path = usableBattleImage(entry, prefer2x);
  if (!path) {
    img.hidden = true;
    img.removeAttribute("src");
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  const apply = () => {
    const native =
      img.naturalWidth > 0
        ? { w: img.naturalWidth, h: img.naturalHeight }
        : spriteSizeFromPath(path, prefer2x ? SPRITE_2X : SPRITE_1X);
    const scale = integerScaleForPanel(native.h, panel.clientHeight || panelH, native.w, panel.clientWidth || Infinity);
    img.style.width = `${native.w * scale}px`;
    img.style.height = `${native.h * scale}px`;
  };
  img.onload = apply;
  img.src = path;
  img.hidden = false;
  if (img.complete) apply();
}

function legendText(state: GameState): string {
  const g = (id: string, kind: string) => getAppearance(id, kind).glyph;
  const mapHint =
    currentMap(state).id === "strip"
      ? "STRIP: one of every monster (walk lanes N/S). West exit → camp."
      : `${g("imp-0", "imp")} imp   ${g("feral-1", "feral")} feral`;
  return `${g("pc", PC_KIND_ID)} you   ${mapHint}`;
}

/** Swap the Actions panel between overworld actions, pickers, and battle menu. */
function syncBattleActions(root: HTMLElement, state: GameState): void {
  const body = root.querySelector("[data-actions-body]");
  if (!body) return;
  const inB = state.battle != null;
  const grappled = isGrappled(state);
  const inScene = state.scene != null || lossSimOpen(state) || state.edgeAsk != null;
  if (inB || inScene || grappled) {
    leavePickerOpen = false;
    restPickerOpen = false;
    waitPickerOpen = false;
  }
  const exits = !inB && !inScene ? availableExits(state) : [];
  const canLeave = (exits.length > 0 || currentMapId(state) === "overworld") && !grappled;
  const canRest = !inB && !inScene && !grappled && atCampSite(state);
  const canMakeCamp = !inB && !inScene && !grappled && currentMapId(state) === "overworld";
  // Camp Search rolls the ImpGang pool; strip has no encounters.
  const canSearch = !inB && !inScene && !grappled && currentMapId(state) !== "strip";
  const canRecall = !inB && !inScene && !grappled && !atCampSite(state);
  const mode = state.edgeAsk
    ? `edge:${state.edgeAsk.area}`
    : lossSimOpen(state)
    ? "loss"
    : inB
    ? grappled
      ? "battle-grapple"
      : "battle"
    : leavePickerOpen
      ? `leave:${currentMap(state).id}:${exits.map((e) => e.dir).join(",")}`
      : restPickerOpen
        ? "rest"
        : waitPickerOpen
          ? "wait"
          : `normal:${canLeave ? "leave" : "noleave"}:${canRest ? "rest" : "norest"}:${canSearch ? "search" : "nosearch"}:${canRecall ? "recall" : "norecall"}:${canMakeCamp ? "makecamp" : "nomake"}:${state.camp ? "down" : "up"}`;
  if (inB && !wasInBattle) {
    const active = root.querySelector<HTMLElement>(".tab-btn.active");
    tabBeforeBattle = active?.dataset.tab ?? "character";
    root.querySelector<HTMLButtonElement>('.tab-btn[data-tab="actions"]')?.click();
  } else if (!inB && wasInBattle) {
    root.querySelector<HTMLButtonElement>(`.tab-btn[data-tab="${tabBeforeBattle}"]`)?.click();
  }
  wasInBattle = inB;
  if (mode === lastActionsKey) return;
  lastActionsKey = mode;
  if (state.edgeAsk) {
    const place =
      state.edgeAsk.area === "forest_outer" ? "the forest" : state.edgeAsk.area === "lake" ? "the lake" : "the desert";
    body.innerHTML = `
      <div class="action-grid">
        <button type="button" class="action-btn" data-camp-action="edge-yes">Yes</button>
        <button type="button" class="action-btn" data-camp-action="edge-no">No</button>
      </div>
      <div class="action-hint">Enter ${place}? No leaves you where you stand.</div>`;
    return;
  }
  if (lossSimOpen(state)) {
    body.innerHTML = `<p class="slot-empty">Choose in the scene.</p>`;
    return;
  }
  if (!inB) {
    body.innerHTML = leavePickerOpen
      ? leavePickerMarkup(state)
      : restPickerOpen
        ? restPickerMarkup()
        : waitPickerOpen
          ? waitPickerMarkup()
          : actionButtonsMarkup(canLeave, canRest, canSearch, canRecall, canMakeCamp, state.camp != null);
    return;
  }
  body.innerHTML = `
    <div class="action-grid battle-actions">
      ${BATTLE_ACTIONS.map(
        (a) =>
          `<button type="button" class="action-btn battle-btn" data-battle-action="${a.id}"${grappled ? " disabled" : ""}>${a.key} ${a.label}</button>`,
      ).join("")}
    </div>
    <div class="action-hint">${
      grappled
        ? "Grappled! Mash A then D to break free (strafe contest)."
        : "[PLACEHOLDER numbers] Item is a stub. Flee can fail and costs the turn. Ferals use CoCX FeralImps combat stats."
    }</div>
  `;
}

function battlePrefers2x(battleView: HTMLElement | null): boolean {
  if (!battleView) return false;
  return battleView.clientHeight >= 400;
}

function actorInner(
  entry: AppearanceEntry,
  slot: "map" | "battle" = "map",
  prefer2x = false,
): { html: string; isSprite: boolean; is2x: boolean } {
  if (slot === "battle") {
    const path2x = prefer2x ? usableBattleImage(entry, true) : null;
    const path1x = usableBattleImage(entry, false);
    const path = path2x ?? path1x;
    if (path) {
      const is2x = Boolean(entry.portrait2x) && path === entry.portrait2x;
      const native = spriteSizeFromPath(path, is2x ? SPRITE_2X : SPRITE_1X);
      const scale = !is2x && prefer2x ? 2 : 1;
      const w = native.w * scale;
      const h = native.h * scale;
      const cls = is2x ? "sprite sprite--2x" : "sprite";
      return {
        html: `<img class="${cls}" src="${escapeHtml(path)}" alt="" width="${w}" height="${h}" style="width:${w}px;height:${h}px" draggable="false">`,
        isSprite: true,
        is2x,
      };
    }
    return { html: escapeHtml(entry.glyph), isSprite: false, is2x: false };
  }
  const path = usableSprite(entry);
  if (path) {
    return { html: `<img class="sprite" src="${escapeHtml(path)}" alt="" draggable="false">`, isSprite: true, is2x: false };
  }
  return { html: escapeHtml(entry.glyph), isSprite: false, is2x: false };
}

/** True when any currently visible actor has a loaded 16x16 map sprite. */
function mapHasLoadedSprites(state: GameState): boolean {
  if (usableSprite(getAppearance("pc", PC_KIND_ID))) return true;
  for (const actor of state.imps) {
    if (usableSprite(getAppearance(actor.id, actor.kind))) return true;
  }
  return false;
}

function battleBar(label: string, cur: number, max: number, color: string): string {
  const pct = max ? Math.max(0, Math.min(100, (cur / max) * 100)) : 0;
  return `<div class="stats-row"><span class="stats-row-label">${label}</span><div class="stats-row-bar"><span style="width:${pct}%;background:${color}"></span></div><span class="stats-row-value">${cur} / ${max}</span></div>`;
}

function battleSide(
  cls: string,
  name: string,
  entry: AppearanceEntry,
  bars: [number, number, number, number, number, number],
  prefer2x = false,
): string {
  const fig = actorInner(entry, "battle", prefer2x);
  const [hp, hpMax, lust, lustMax, fat, fatMax] = bars;
  return `
    <div class="battle-side ${cls}">
      <div class="battle-name">${escapeHtml(name)}</div>
      <div class="battle-fig" style="color:${entry.color}">${fig.html}</div>
      <div class="battle-bars">
        ${battleBar("HP", hp, hpMax, PALETTE.BAR_HP)}
        ${battleBar("Lust", lust, lustMax, PALETTE.BAR_LUST)}
        ${battleBar("Fatigue", fat, fatMax, PALETTE.BAR_FATIGUE)}
      </div>
    </div>`;
}

function renderBattleView(el: HTMLElement, state: GameState, nowMs: number): void {
  const b = state.battle;
  if (!b) return;
  const s = state.stats;
  const pc = getAppearance("pc", PC_KIND_ID);
  const foe = getAppearance(b.enemyId, b.enemyKind);
  const prefer2x = battlePrefers2x(el);
  const hud = formatStruggleHud(state, nowMs);
  const html = `
    <div class="battle-row">
      ${battleSide("pc", pc.name || "You", pc, [s.hp, s.hpMax, s.lust, s.lustMax, s.fatigue, s.fatigueMax], prefer2x)}
      <div class="battle-vs"><div>VS</div><div class="battle-turn">Turn ${b.turn}</div></div>
      ${battleSide("foe", b.enemyName, foe, [b.enemyHp, b.enemyHpMax, b.enemyLust, b.enemyLustMax, b.enemyFatigue, b.enemyFatigueMax], prefer2x)}
    </div>
    ${hud ? `<div class="struggle-hud battle-hud">${escapeHtml(hud)}</div>` : ""}
  `;
  setHtml(el, html);
}

// Semi-circle gauge path (100x62 viewBox). Length is used for dash offset.
const GAUGE_D = "M 8 54 A 42 42 0 1 1 92 54";
const GAUGE_LEN = Math.PI * 42;

function renderCorruptionGauge(root: HTMLElement, state: GameState): void {
  const t = Math.max(0, Math.min(1, state.stats.cor / 100));
  const arc = root.querySelector<SVGPathElement>("[data-cor-arc]");
  const reading = root.querySelector("[data-cor-reading]");
  if (arc) {
    arc.style.stroke = corBarColor(t);
    arc.setAttribute("stroke-dashoffset", String(GAUGE_LEN * (1 - t)));
  }
  if (reading) reading.textContent = String(state.stats.cor);
}

function renderStatsBar(root: HTMLElement, state: GameState, nowMs: number = Date.now()): void {
  const el = root.querySelector("[data-stats-bar]");
  if (!el) return;
  const s = state.stats;
  const row = (label: string, value: string, pct: number | null, color?: string) => {
    const bar =
      pct == null || !color
        ? ""
        : `<div class="stats-row-bar"><span style="width:${Math.max(0, Math.min(100, pct * 100))}%;background:${color}"></span></div>`;
    return `<div class="stats-row"><span class="stats-row-label">${label}</span>${bar}<span class="stats-row-value">${escapeHtml(value)}</span></div>`;
  };
  const cell = (k: string, v: string | number) =>
    `<div class="core-cell"><span class="k">${k}</span><span class="v">${escapeHtml(String(v))}</span></div>`;

  const flagOn = state.cumCoveredThighs;
  const flagClass = flagOn ? "flag on" : "flag";
  const flagText = flagOn ? "Cum-covered (thighs): ON" : "Cum-covered (thighs): off";
  const hud = formatStruggleHud(state, nowMs);
  const grappleLine = isGrappled(state)
    ? `<div class="flag on">Grappled by feral imp</div>${
        hud ? `<div class="struggle-hud" data-struggle-hud>${escapeHtml(hud)}</div>` : ""
      }`
    : "";

  el.innerHTML = `
    <div class="champ-name">Champion <span class="champ-lv">Lv ${s.level}</span></div>
    <div class="stats-rows">
      ${row("Fatigue", `${s.fatigue} / ${s.fatigueMax}`, s.fatigueMax ? s.fatigue / s.fatigueMax : 0, PALETTE.BAR_FATIGUE)}
      ${row("HP", `${s.hp} / ${s.hpMax}`, s.hpMax ? s.hp / s.hpMax : 0, PALETTE.BAR_HP)}
      ${row("XP", String(s.xp), 0, PALETTE.GEMS)}
      ${row("Lust", `${s.lust} / ${s.lustMax}`, s.lustMax ? s.lust / s.lustMax : 0, PALETTE.BAR_LUST)}
      <div class="stats-row"><span class="stats-row-label">Hunger</span><span class="placeholder-tag">[placeholder]</span></div>
    </div>
    <div class="${flagClass}">${flagText}</div>
    ${grappleLine}
    <div class="core-grid">
      ${cell("STR", s.str)}
      ${cell("TOU", s.tou)}
      ${cell("SPE", s.spe)}
      ${cell("INT", s.inte)}
      ${cell("COR", s.cor)}
      ${cell("LIB", s.lib)}
      ${cell("SEN", s.sens)}
      ${cell("GEMS", s.gems)}
    </div>
  `;
}

function renderMap(
  el: HTMLElement,
  state: GameState,
  opts: { fireFlickerB: boolean; portalPulse: number; impFlashOn: boolean; glyphFallbacks: boolean },
): void {
  const useSprites = mapHasLoadedSprites(state);
  if (el.classList.contains("map--sprites") !== useSprites) {
    el.classList.toggle("map--sprites", useSprites);
    lastMapFitKey = "";
  }
  const cam = cameraFor(state, state.player.x, state.player.y, 32, Math.min(16, state.height));
  const parts: string[] = [];
  for (let y = cam.y; y < cam.y + cam.viewH && y < state.height; y++) {
    parts.push('<span class="map-row">');
    for (let x = cam.x; x < cam.x + cam.viewW && x < state.width; x++) {
      const isPlayer = state.player.x === x && state.player.y === y;
      const actor = state.imps.find((i) => i.pos.x === x && i.pos.y === y);
      const tile = state.tiles[y]![x]!;
      let glyph: string;
      let color: string;
      let extra = "";
      let inner: string | null = null;
      if (isPlayer) {
        const a = getAppearance("pc", PC_KIND_ID);
        const f = actorInner(a);
        glyph = a.glyph;
        color = a.color;
        if (f.isSprite) inner = f.html;
      } else if (actor) {
        const a = getAppearance(actor.id, actor.kind);
        const f = actorInner(a);
        glyph = a.glyph;
        const holding = state.grapple?.impId === actor.id;
        if (actor.kind === "feral") {
          color = opts.impFlashOn && holding ? PALETTE.FERAL_FLASH : a.color;
          if (opts.impFlashOn && holding && f.isSprite) extra = "filter:brightness(1.6);";
        } else {
          color = opts.impFlashOn && state.grapple == null ? PALETTE.IMP_FLASH : a.color;
          if (opts.impFlashOn && state.grapple == null && f.isSprite) extra = "filter:brightness(1.6);";
        }
        if (f.isSprite) inner = f.html;
      } else {
        glyph = tileGlyph(tile, opts.glyphFallbacks);
        color = tileColor(tile, opts.fireFlickerB);
        if (tile === "portal") {
          const p = 0.55 + 0.45 * opts.portalPulse;
          extra = `opacity:${p.toFixed(3)};`;
        }
      }
      parts.push(
        `<span class="map-cell" style="color:${color};${extra}">${inner ?? escapeHtml(glyph)}</span>`,
      );
    }
    parts.push("</span>");
  }
  setHtml(el, parts.join(""));
}

let lastMapFitKey = "";

const MAP_SPRITE_PX = 16;

/** Scale the ASCII grid so it fills the map-wrap box (width and height). */
function fitMapToWrap(map: HTMLElement): void {
  const wrap = map.closest(".map-wrap") as HTMLElement | null;
  if (!wrap) return;
  const availW = wrap.clientWidth;
  const availH = wrap.clientHeight;
  const row = map.querySelector(".map-row") as HTMLElement | null;
  const cell = map.querySelector(".map-cell") as HTMLElement | null;
  if (!row || !cell || availW < 8 || availH < 8) return;
  const cols = row.children.length || 32;
  const rows = map.querySelectorAll(".map-row").length || 16;
  const sprites = map.classList.contains("map--sprites");
  const key = `${Math.round(availW)}x${Math.round(availH)}x${cols}x${rows}x${sprites ? 1 : 0}x${appearanceVersion()}`;
  if (key === lastMapFitKey && map.style.fontSize) return;
  map.style.fontSize = "100px";
  const cw = cell.getBoundingClientRect().width;
  const ch = cell.getBoundingClientRect().height;
  if (cw <= 0 || ch <= 0) return;
  let fs = Math.max(8, Math.min((availW * 100) / (cw * cols), (availH * 100) / (ch * rows)));
  // 16x16 map sprites: snap the cell to a multiple of 16 when that still fits.
  // If the box is too tight for a 16px cell, keep the unsnapped size (still pixelated).
  if (sprites) {
    const cellPx = (ch / 100) * fs;
    const snapped = Math.floor(cellPx / MAP_SPRITE_PX) * MAP_SPRITE_PX;
    if (snapped >= MAP_SPRITE_PX) {
      fs = snapped * (100 / ch);
    }
  }
  const rounded = Math.floor(fs * 100) / 100;
  map.style.fontSize = `${rounded}px`;
  lastMapFitKey = key;
}

function watchCenterStack(root: HTMLElement): void {
  const map = root.querySelector("[data-map]") as HTMLElement | null;
  const wrap = root.querySelector(".map-wrap") as HTMLElement | null;
  if (!map) return;
  const apply = () => fitMapToWrap(map);
  apply();
  requestAnimationFrame(apply);
  if (document.fonts) void document.fonts.ready.then(apply);
  window.addEventListener("resize", apply);
  if (wrap) new ResizeObserver(apply).observe(wrap);
  new ResizeObserver(apply).observe(map);
}

function bindSoundControls(root: HTMLElement): void {
  const muteBtn = root.querySelector<HTMLButtonElement>("[data-mute]");
  const slider = root.querySelector<HTMLInputElement>("[data-volume]");

  const paint = () => {
    if (muteBtn) muteBtn.textContent = isMuted() ? "Unmute" : "Mute";
    if (slider) slider.value = String(Math.round(getVolume() * 100));
  };
  paint();

  muteBtn?.addEventListener("click", () => {
    toggleMuted();
    paint();
  });
  slider?.addEventListener("input", () => {
    if (!slider) return;
    setVolume(Number(slider.value) / 100);
    paint();
  });
}

function renderLog(el: HTMLElement, state: GameState): void {
  const html = state.log
    .map((line) => `<div class="log-line ${kindClass(line.kind)}">${escapeHtml(line.text)}</div>`)
    .join("");
  if (lastHtml.get(el) === html) return;
  setHtml(el, html);
  el.scrollTop = el.scrollHeight;
}

function kindClass(kind: LogKind): string {
  return kind === "default" ? "" : kind;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
