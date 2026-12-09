# CoC ASCII prototype test (v6)

Box-only locked-scope test: one camp, one wandering imp, two feral-imp wanderers, WASD, the bump event, a cum-covered (thighs) flag, and a feral strafe-grapple contest. Nothing here is in a git repo, and it is not copied to a PC.

## Run

Dev server (live reload):

```
cd /workspace/coc-ascii-test
npm install
npm test
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Double-click playable (no server):

```
npm run build
```

That writes `play/coc-ascii-test.html` with CSS and JS inlined. Open that file in a browser.

Query params:

- `?demo=bump` forces a bump and plays through **beat 3** (flag ON, lust raised, beats 1-3 in the log). Beat 4 is still pending.
- `?demo=bump&beat=N` same, but stops after beat N (`N` is 1, 2, 3, or 4). Example: `&beat=1` is just the bump; `&beat=4` finishes the event (imp steps away, cooldown starts).
- `?demo=grapple` pins the player with a feral imp and starts the strafe contest (HUD visible, timer running).
- `?fallback=1` uses `T` / `A` instead of `♣` / `▲`.
- `?demo=battle` starts a battle with the regular imp. `?demo=battle-feral` starts one with feral #1.
- `?seed=907` (default) seeds the RNG.

## Tests

```
npm test
```

Vitest covers the Day 1 18:00 start, WASD + the 1-minute clock, solid tiles, unbiased imp wander, paced beats (beat 1 on bump, beats 2/3/4 on the next presses), lust + flag on beat 3 only (impBumpLust = ceil(lib/10 + cor/10) + 10, clamped; * NOT FINAL: cum on PC gives no corruption for now), @ and the imp holding still during the event, player-into-imp doing nothing, and the cooldown starting after beat 4.

v4 also covers: two feral spawns, feral wander staying off walls and other actors, contact starting a grapple, a held player not moving, alternating A/D counting as one strafe (same-key mash does not), hitting the strafe target breaking free with a below-25 line, each feral staying in its own line set, band boundaries at 25/50/75, and an exact-string check per band, timeout making the feral win (corruption and the win counter), and the per-grapple target/time rolls staying inside 20-40 strafes and 15-40 seconds.

```
npm run screenshot
```

Writes `screenshots-kept/test-6.png` (Character tab) and `test-6-actions.png` (Actions tab) from `?demo=bump&beat=3`, plus `v3-no-plate.png`. Also writes `v4-feral-imps.png` (default camp, both ferals visible) and `v4-grapple.png` (`?demo=grapple`, contest in progress). Needs Chrome. Does not overwrite earlier `test-*.png` shots.

## Layout

Based on the coc-clone UI and the v2 mockup (2026-11-24 ~7:15 PM AKST):

- Left column: Time, then Corruption gauge. The bottom of the left column is left empty (no filler). The left Inventory panel was removed.
- Center: Camp — Exploration title, a glyph legend (`@ you  i imp  f feral imp`), and the ASCII map, which fills the rest of the center column (from the title row down to the log, and the full width between the left TIME/CORRUPTION panels and the right LOCATION/CHARACTER/STATS panels). The grid scales up to fit that box. The pink Champion plate was removed (v3); its cum-covered status line now lives in the STATS panel under Hunger, and the duplicate time footer was dropped from STATS (the Time box at top-left is the only clock). During a feral grapple the subtitle becomes the live struggle HUD.
- Bottom: the Event log is a full-width strip under the three columns (~28vh, max 30vh) with its own scroll, auto-scrolled to the newest line. It runs under the left panels; STATS stays above it in the right column.
- Right column: Location, then a Character | Inventory | Actions tabbed panel (default tab: Character). The stats card sits in the bottom-right box. Action buttons are unwired placeholders on the Actions tab (`actionButtonsMarkup()` is kept so they can be re-placed). While grappled, STATS shows `Grappled by feral imp` and `STRUGGLE: A D A D  17/31  9s`.

Placeholder-only: weather, Save/Load/Menu/font buttons, location art, appearance, inventory slots, action buttons, Hunger. None of those are wired. Movement is still WASD. The TIME panel has a working Mute toggle and volume slider (saved to localStorage) next to the unwired A+/A- buttons. During a grapple, A/D are strafe keys (W/S do not move you).

## v4 feral grapples (strafe contest)

Two feral sub-variants (`f`, harsher red) wander the camp the same way the regular imp does: random cardinal steps, no pathfinding, no stacking. They do not rub-and-run. Contact (the feral stepping into the player, or the player walking into a feral) starts a **strafe contest**.

At grapple start the seeded RNG rolls a target strafe count of **20-40** and a time limit of **15-40 seconds** (Arash, 2026-11-26). The browser build uses a real-time timer (`Date.now`); tests inject `nowMs` or a `FakeClock`. The HUD updates live: `STRUGGLE: A D A D  count/target  secondsLeft`.

A completed strafe is one A then D, or one D then A. Mashing the same key does not increment the count. Reach the target in time and the player breaks free: the feral is knocked back and stunned for `PH_FERAL_STUN_TURNS`, then wanders again. Break-free with lust still under 25 uses Arash's below-25 lines (feral #1: third-person set, feral #2: POV set, rolled between the two lines in the band). Time running out is a feral win: `feralPenetrations` and that feral's `timesWon` go up (telemetry), corruption increases by `PH_FERAL_WIN_COR` (clamped 0..100), lust resets to `PH_FERAL_WIN_LUST_RESET`, and the feral is sated/stunned for `PH_FERAL_SATED_TURNS`, then wanders again. The win log is one terse system line, no explicit prose.

Lust (and a little fatigue) still tick up on a real-time cadence while held, so Arash's lust-band lines can progress (25–49 denial, 50–74 begging, 75+ half-hearted stop). Feral #1 draws only third-person lines; feral #2 draws only POV lines. A band line also fires every few completed strafes or seconds (`PH_FERAL_BAND_EVERY_STRAFES` / `PH_FERAL_BAND_EVERY_MS`). The lines are Arash-authored and stored verbatim in `log-lines.ts`. The older "lust reaches max = feral win" rule is dropped; the timer is the loss condition. The other feral and the regular imp keep wandering during a grapple.

An opposed-roll struggle (STR/SPE vs a feral grapple value) was considered and replaced by this strafe contest.

### PLACEHOLDER values (not rulings)

| Name | Value | What it is |
|---|---|---|
| `PH_FERAL_GRAPPLE_LUST` | 2 | Lust added per lust tick while grappled |
| `PH_FERAL_GRAPPLE_FATIGUE` | 1 | Fatigue added per lust tick while grappled |
| `PH_FERAL_LUST_TICK_MS` | 2500 | Real-time gap between lust ticks |
| `PH_FERAL_BAND_EVERY_STRAFES` | 4 | Band-line cadence, completed strafes |
| `PH_FERAL_BAND_EVERY_MS` | 4000 | Band-line cadence, milliseconds |
| `PH_FERAL_WANDER_MS` | 1000 | Step interval for other wanderers during a grapple |
| `PH_FERAL_STUN_TURNS` | 2 | Stun after the player breaks free |
| `PH_FERAL_WIN_COR` | 3 | Corruption on a feral win (clamped 0..100) |
| `PH_FERAL_WIN_LUST_RESET` | 15 | Lust after a feral win |
| `PH_FERAL_SATED_TURNS` | 4 | Stun after a feral win, then it wanders again |

Ruled (not placeholders): strafe target 20-40, time limit 15-40s.

## Scope

In: imp wander (never hunts), two feral wanderers, player WASD (1 minute per step), bump event (imp moves into `@`; beat 1 immediate, beats 2-4 on later WASD with no movement), cum-covered flag (on at beat 3, never cleared), feral strafe-grapple (A/D contest, real-time timer, band lines, break-free or feral win).

Out: flying / scheduled ant-farm routines (later), combat beyond this grapple, losses other than the feral-win outcome, flag clearing, extra keys, imp tracking, ranged cum line, corruption gain on the regular bump, repeat counters. The regular bump still gives no corruption.

* NOT FINAL: cum on PC gives no corruption for now.

## Sounds

No audio files are shipped. Drop your own into a `sounds/` folder next to the HTML (`play/sounds/` for the double-click playable, or `sounds/` / `public/sounds/` for `npm run dev`). Missing files fail silently. Mute and volume are in the TIME panel and persist in localStorage (`coc-ascii-test-muted`, `coc-ascii-test-volume`).

The sound map lives in `src/sounds.ts` (`SOUND_MAP`). Event keys and expected filenames:

| Event key | File | Fired when |
|---|---|---|
| `step` | `sounds/step.ogg` | Successful player step |
| `bump_beat` | `sounds/bump-beat.ogg` | Each regular-imp bump beat |
| `grapple_start` | `sounds/grapple-start.ogg` | Feral grapple starts |
| `strafe` | `sounds/strafe.ogg` | Each completed A-then-D strafe |
| `break_free` | `sounds/break-free.ogg` | Player breaks the grapple |
| `feral_win` | `sounds/feral-win.ogg` | Feral wins on timeout |
| `log_default` | `sounds/log-default.ogg` | A default-kind log line |
| `log_system` | `sounds/log-system.ogg` | A system log line |
| `log_lust` | `sounds/log-lust.ogg` | A lust log line |
| `log_combat` | `sounds/log-combat.ogg` | A combat log line |
| `log_talk` | `sounds/log-talk.ogg` | A talk log line |
| `log_loot` | `sounds/log-loot.ogg` | A loot log line |

If you use `.wav` or other names, change the paths in `SOUND_MAP`.

## v6 battle subscene

A turn-based fight that uses the screen you already have: the **Actions panel** is the battle menu, the **bottom Event log** is the turn log (`T3 You: Attack -> hit Imp for 11 damage.`), and the **center area** shows the two combatants (big glyph or sprite, with HP, Lust and Fatigue bars and the turn number). Win, loss and flee all return to the overworld.

### Starting a fight

- **Walk into the regular imp** (WASD into its tile). Before v6 this did nothing.
- **Press `F`** with any imp on a cardinal neighbor (this is how you fight a feral on purpose).
- Ferals that touch you, or that you walk into, still start the A/D strafe grapple like before (no battle).
- The imp's own rub-and-run bump event still happens when the imp walks into you.

### Controls in battle

| Input | What it does |
|---|---|
| `1` or the Attack button | Attack (physical damage) |
| `2` or the Tease button | Tease (lust damage, costs fatigue) |
| `3` or the Item button | Stub: logs "no items", costs no turn |
| `4` or the Flee button | Try to flee. A failed flee costs your turn |
| `A` / `D` | Only during a grapple: the strafe contest |
| `W A S D` | Do nothing mid-battle (no walking away) |
| `R` | Reload appearance.json (works any time) |

Entering battle switches the right panel to the Actions tab and shows the battle buttons; leaving restores your previous tab and the normal (placeholder) action buttons.

### How a turn works

You act, then the enemy answers. The battle ends when someone's HP hits 0 or their Lust hits max.

- **Win** (enemy HP 0 or enemy Lust max): XP and gems, the enemy backs off. A feral is stunned for a few turns; the regular imp gets the normal bump cooldown.
- **Flee**: you escape, the enemy backs off the same way.
- **Loss** (your HP 0 or your Lust max): HP is raised to a floor and Lust is capped, then it routes through the **existing** paths:
  - feral enemy: the feral-win outcome (`applyFeralWin`: corruption up, lust reset, feral sated). Same as losing the strafe contest.
  - regular imp: the existing 4-beat bump scene (beat 1 now, 2-4 on later keypresses).
- **Grapple from inside a battle**: a feral enemy can force the strafe contest on its turn. Win it (break free) and the battle ends with the feral knocked back and stunned. Lose it (timeout) and it is the normal feral win. The A/D HUD shows in the battle view too.

No new prose was written: lines are neutral `[PLACEHOLDER]` text, and Arash's verbatim feral grapple lines and imp bump beats are reused unchanged where those paths fire.

### PLACEHOLDER battle numbers (not rulings)

All live in `src/placeholders.ts` (`PH_BATTLE_*`).

| Name | Value | What it is |
|---|---|---|
| `PH_BATTLE_IMP_HP` / `PH_BATTLE_FERAL_HP` | 40 / 50 | Enemy max HP |
| `PH_BATTLE_ENEMY_LUST_MAX` / `_START_LUST` | 100 / 10 | Enemy lust cap and start |
| `PH_BATTLE_ENEMY_FATIGUE_MAX` / `_PER_TURN` | 100 / 4 | Enemy fatigue; at max the enemy is winded (damage halved) |
| `PH_BATTLE_ENEMY_ARMOR` | 2 | Flat reduction on your attack damage |
| `PH_BATTLE_ATTACK_HIT_PCT` | 85 | Attack hit chance. Damage = floor(STR * 0.8) + 0..4 - armor, min 1 |
| `PH_BATTLE_TEASE_FATIGUE` | 5 | Fatigue cost per tease |
| `PH_BATTLE_TEASE_HIT_PCT` | 85 | Tease hit chance. Lust dealt = 8 + ceil(LIB/10) + 0..4 |
| `PH_BATTLE_FLEE_PCT` | 50 | Flee success chance |
| `PH_BATTLE_IMP_SPELL_PCT` | 50 | Imp uses a lust spell instead of a claw. Spell lust = `impBumpLust(lib, cor)` (12 at start) |
| `PH_BATTLE_IMP_HIT_PCT` / `DMG_MIN..MAX` | 80 / 3..7 | Imp claw and spell hit chance, claw damage |
| `PH_BATTLE_FERAL_GRAPPLE_PCT` | 35 | Per feral turn: chance to force a strafe grapple instead of clawing |
| `PH_BATTLE_FERAL_HIT_PCT` / `DMG_MIN..MAX` | 85 / 5..9 | Feral claw |
| `PH_BATTLE_IMP_XP` / `FERAL_XP` | 10 / 15 | XP on a win |
| `PH_BATTLE_GEMS_MIN..MAX` | 1..5 | Gems on a win |
| `PH_BATTLE_WIN_STUN_TURNS` / `FLEE_STUN_TURNS` | 4 / 3 | Feral stun after win / flee |
| `PH_BATTLE_LOSS_HP_FRAC` / `LOSS_LUST_CAP` | 0.25 / 75 | HP floor (fraction of max) and lust cap after a loss |

Starting stats are the stock sheet (STR 15, LIB 15, HP 80), so an imp takes about 4 hits and your tease takes about 7 hits to break an imp. Battle does not advance the in-game clock.

## v6 appearance registry (glyphs <-> sprites)

One registry (`src/appearance.ts`, data in `appearance.json`) drives how **every PC and NPC** is drawn, on the overworld map and in the battle view. Terrain tiles still use `palette.ts`.

Authoring sizes (locked):

- **Map sprites:** 16×16 icons. Draw these as separate silhouette tiles, not downscaled full-body renders. When any in-use appearance entry has a sprite that has loaded, the map switches to square cells (`.map--sprites`: cell width = row height = 1.05em). The fitter snaps the cell to a multiple of 16 px when that still fits, so 16×16 art stays crisp; if the box is too tight for a 16 px cell, it keeps the unsnapped size and stays pixelated. With no loaded map sprites, the glyph map keeps its current 1ch look.
- **Battle / location character sprites:** authored at **104×152 (1×)** and **208×304 (2×)** from an on-grid master (NovaPixel/Pony **832×1216**, Anima **928×1664**): chroma-key → box-average → palette snap. Older **72×128** / **144×256** files still display at their own size. Map icons stay **16×16**. Location stills generate at **1024×1024** (Anima **1328×1328**) and the preview box-fits the whole frame.

### Format

```json
{
  "version": 1,
  "entries": [
    { "id": "pc",    "glyph": "@", "color": "#F2F2F2", "sprite": "", "portrait": "", "name": "You" },
    { "id": "imp",   "glyph": "i", "color": "#E0402A", "sprite": "", "portrait": "", "name": "Imp" },
    { "id": "feral", "glyph": "f", "color": "#C40808", "sprite": "", "portrait": "", "name": "Feral imp" }
  ]
}
```

- `id`: `pc`, `imp`, `feral` (applies to everything of that kind), or one actor: `imp-0`, `feral-1`, `feral-2`. An actor id wins over its kind id. New ids are accepted too (for later NPCs).
- `glyph`: one character. `color`: a CSS color. Both are required in practice; missing fields keep their previous value.
- `sprite`: optional 16×16 map icon, path **relative to the HTML**, e.g. `sprites/imp.png`. The map uses this if it loads; otherwise the glyph. Empty, missing or failed = glyph.
- `portrait`: optional 128-px-tall battle image, e.g. `sprites/imp-portrait.png`. The battle view uses portrait if it loads, else sprite, else the glyph.
- `name`: optional, shown in the battle view and log.
- Also accepted: a bare array of entries, or a map `{ "imp": { "glyph": "I" } }`.

### Swapping a glyph for a sprite or portrait

1. Put `imp.png` (16×16) and, if you have one, `imp-portrait.png` (128 tall) in the `sprites/` folder next to the HTML (`play/sprites/` for the playable, `public/sprites/` for `npm run dev`). See `sprites/PLACEHOLDER.txt`.
2. Set `"sprite": "sprites/imp.png"` and/or `"portrait": "sprites/imp-portrait.png"` on the `imp` entry in `appearance.json`.
3. Press `R` (or click **Reload look** in the TIME panel). Changes show immediately, mid-game, including mid-battle.

From a double-clicked file (`file://`) browsers block `fetch`, so `R` can't read `appearance.json`. Use the **Load JSON** button in the TIME panel and pick the file. The console API always works:

```js
setAppearance("imp", { sprite: "sprites/imp.png", portrait: "sprites/imp-portrait.png" });
setAppearance("feral-2", { glyph: "F", color: "#ff4a1a" });
listAppearance();      // current entries
resetAppearance();     // built-in defaults
reloadAppearance();    // re-fetch appearance.json (http only)
```

`npm run build` copies `appearance.json` and `sprites/` next to the HTML (an `appearance.json` you already edited in `play/` is not overwritten). The inline single-file build works with zero sprites: missing images silently fall back to glyphs.

## v6 sounds added

New event keys, same rules as above (missing files fail silently): `battle_start` (`sounds/battle-start.ogg`), `battle_hit` (`battle-hit.ogg`, on a landed attack or tease), `battle_win` (`battle-win.ogg`), `battle_lose` (`battle-lose.ogg`), `battle_flee` (`battle-flee.ogg`). Battle log lines also fire the usual `log_combat` / `log_lust` / `log_system` / `log_loot` sounds.

## v6 notes

- Out of scope still: item system, skills/spells list, d20 module, derived skills, population rules, ant-farm schedules.
- Tests were not updated or run for v6 (restricted usage). The core `tryMove` still ignores walking into the regular imp; the battle trigger lives in `main.ts` / `battle.ts`, so the old "player-into-imp does nothing" test still describes the core rule.

## v7 ripped scenes (scene runner)

`src/scenes/` plays scene files from the CoC ripper (`rippa_test_output` format) straight from `content/rippa/**/*.md`:

- `expr.ts`: evaluator for the rip's condition language (`player.genital1.kind == 'cock'`, `flag.coc_x`, `roll('site', 2)`, ternaries). Unknown names and helpers return 0 and are listed as unresolved; they never throw.
- `scene.ts`: parses the front matter (one JSON value per line) and body.
- `body.ts`: minimal player body (genital slots, cocks, breast rows, `coc_*` fields) and helper functions. **All descriptors are placeholders.**
- `runner.ts`: gates, then text (`[if]/[elseif]/[else]/[/if]`, inline `[if (c) a|b]`, `[$ expr]`, `[tag]`), then effects (`stat`, `field`, `flag`, `goto`, `portrait`, `if`), then visible choices. `@camp` closes the scene.
- `library.ts`: loads every non-`_` file under `content/rippa/`.

Hooked in: beating a feral imp in battle opens `kill_feral_imp`. While a scene is open, 1-9 (or clicking) picks a choice; WASD is ignored.

Demo: `?demo=scene&scene=<id>` (default `kill_feral_imp`).

The panel footer shows the scene id, the ripper's TODO count and the CoCX source line, plus anything unresolved at runtime. Content in `content/rippa/` is copied from `A:\CoC\Trump N Dump\rippa_test_output\` (feral_imps and imps). To add more, copy another set in; nothing else changes.

Tests: `tests/scenes.test.ts` (parses all 38 files, syntax-checks every condition, runs every scene on a fresh game, kill_feral_imp effects/choices, battle-win hook, text tags).

## v8 — CoCX ripper + imp camp wired to CoCX 0.8.62

The old ripper is gone, so there is a new one: `tools/rip_cocx.py`. It parses a CoCX
scene class (AS3) and writes one scene file per function to `content/rippa/cocx/<npc>/`.

```
python tools/rip_cocx.py "A:\Claude x Grok\CoCX\CoCX-master" classes/classes/Scenes/Monsters/ImpScene.as --npc imps --out content/rippa/cocx
```

- Understands outputText concatenation/ternaries, if/else, early return, switch,
  nested functions, local vars, menus (addButton/addButtonIfTrue/builder chains,
  curry, sceneHunter loss menus), doNext, dynStats, flags[kFLAGS.X], perks,
  status effects, items, body queries, rand.
- Effects are written inline as `[do ...]` so they run in source order with the text.
- Anything it can't convert becomes `todo('...')`: false at runtime, listed under the
  scene and counted in `_index.md`. No more silent `false` for perks.
- ImpScene.as: 69 scenes, 17 todo (old rip: 34 scenes, 200 todo).

Wiring (battle.ts): beating the imp opens `imp_victory`, beating a feral opens
`imp_victory2` (Kill Him -> `kill_feral_imp`), losing to either opens `imp_rapes_you`.
The last foe is snapshotted into flags `monster.*` for those scenes.

Perks / status effects / items live in flags as `perk.X`, `status.X`, `item.X`.
CoCX player queries and `fx` side effects are in `src/scenes/cocx.ts`.

The library now loads only `content/rippa/cocx/`. The old `content/rippa/imps` and
`content/rippa/feral_imps` folders are unused and can be deleted.

## v9 — full CoCX 0.8.62 rip (ready to wire, not bundled yet)

`python tools/rip_cocx_all.py "<CoCX root>" --out content` rips every scene class under
`classes/classes/Scenes` in ~20 s:

- **content/rippa/cocx_full/** — 42 packs (one per folder group, e.g. `NPCs.md`, `Places_TelAdre.md`,
  `Areas_Forest.md`), 10,226 scenes, scenes split by `<<<SCENE>>>`. `_index.md` lists per-file counts and
  the most common unconverted calls; `_errors.json` lists the 1 file that failed (DomsDomain.as has a broken
  string in CoCX itself).
- **Ids are namespaced** `<class>.<function>` (e.g. `imp_scene.imp_victory`, `kiha_follower.kiha_camp`).
  Calls across files (`SceneLib.x.y()`, member vars like `kitsuneScene.foo()`) resolve to real scene ids;
  0 choices point at missing scenes.
- **content/cocx_data/** — `flags.json` (3,002 kFLAGS with ids/notes), `perks.json` (1,472 with name and
  description), `status_effects.json` (905), `monsters.json` (326: stats, level, gems, weapon/armor, cocks,
  and the scene ids each monster's `defeated()` / `won()` opens).
- Monster AI/attack functions and Scenes/Combat are skipped (combat engine, not scenes).
- `todo('…')` spots: 36,585 across 10k scenes. Most are NPC-local helpers (phoukaName(), isAt(),
  urtaDrunk() …) and pregnancy/time systems; each is listed, none silently false.
- Plain `player.<prop>` reads (tailType, lowerBody, armorDef …) read straight from player state.

The playable still bundles only `content/rippa/cocx/` (the imp camp, old ids) — the full rip is ~34 MB and
would bloat the single-file HTML. `tests/cocx_full.test.ts` loads every pack from disk, checks for missing
targets and opens all 10,226 scenes through the runner without errors. Wiring an area = add its pack to the
library glob (or lazy-load it) and point the map/encounters at its ids.

## v9.1 — helpers, perks

- **Value helpers** (`content/cocx_data/helpers.json`, 401 of them): CoCX functions that return a value
  and print nothing (`phoukaName()`, Katherine's `isAt(loc)`, `urtaDrunk()`, `goblinClass(...)` ...) are
  compiled by the ripper into one expression each. Scenes call them as `fn("class.name", args...)`;
  the runner binds params as `arg.<name>`, evaluates them, and expands any CoC tags in the text they
  return. Unconverted spots dropped from 36,585 to 26,608.
- Also translated now: `choices()`/`simpleChoices()`/`doYesNo()` menus, `statusEffectvN`, `isRace`,
  `player2.*`, multi-cock text, NPC `pregnancy.*` (flags `npcpreg.<class>.*`, 0 until NPC pregnancy
  exists), class constants (`KLOC_BAR` ...), item ids, `time.hours` / `time.days` (the camp clock),
  `fx advanceMinutes` (moves the camp clock), `createKeyItem`, `fatigue`, status values.
- Unknown `player.<prop>` reads use body field `coc_<prop>` when set, else they're reported unresolved.
- **Perks**: `perks.json` now has 1,559 perks — the `mk()` ones plus the ones with their own class in
  `classes/Perks/*.as`. Every perk a scene checks or grants is in it (tested). `createPerk` stores the
  perk and its values (`perkv.<Perk>.<n>`); the Character tab lists the player's perks with descriptions
  on hover. `src/scenes/cocx_data.ts`: `PERKS`, `STATUS_EFFECTS`, `HELPERS`, `playerPerks()`, `grantPerk()`.

## v10 — character sheet + scene stills

- **Character tab** shows the player's appearance (`src/scenes/descriptors.ts`): race, gender, height,
  build, femininity, face, hair, eyes, ears, skin, horns, wings, arms, chest (CoCX cup names), nipples,
  hips, butt, lower body, tail, genitals, clothes, weapon. Bands follow CoCX Appearance.as / 
  `content/cocx_data/appearance_bands.json`. Values come from body fields `coc_<name>` (seeded in
  `defaultBody()`), the same ones scenes read as `player.<name>`.
- **Dual-layer stills** (Location panel, `src/still.ts`): location background + character overlay.
  Default stack is **NovaPixel IL v3** (character 832×1216, location 1024×1024, euler_ancestral/normal, 28 steps, CFG 6.5,
  Illustrious booru tags). Character layers use green/magenta chroma key + offline post
  (`tools/process_character_sprite.py`); RemBG is legacy-only (`useRembg`). Anima + aziib 0.85
  remains behind `stack: "anima"`; Pony via `stack: "pony"`. Buttons: Make both / Location / Character.
  - Start ComfyUI with `--enable-cors-header "*"` (the playable is a file:// page).
  - Endpoint, stack, size, steps and CFG are saved in the browser (localStorage).
  - Place tags: `LOCATION_TAGS` in still.ts — add a row per area as areas get wired.
- **Wirable packets** in `content/cocx_data/`: flags, monsters, perks, status effects, helpers,
  appearance_bands, body_fields. Monsters feed `monsterRuntime()` (battle snapshots).

## v10.1 — imp contact goes straight into combat

- The regular imp walking into you (or you into it) starts a battle immediately. The 4-beat bump
  scene is no longer triggered by contact. Its code (`startBumpEvent`, `IMP_BUMP_BEATS`) is kept but
  dormant, so nothing was deleted.
- Lose → the ripped CoCX loss scene; win → `imp_victory`; win or flee → the imp backs off and can't
  re-engage for `PH_IMP_BUMP_COOLDOWN_STEPS` (10) steps.
- Ferals are unchanged: contact still starts the A/D strafe grapple.
- `?demo=bump` now shows the contact → battle start.
