import { describe, expect, it } from "vitest";
import { createGame } from "../src/game";
import { characterSheet, cupName, hipDesc } from "../src/scenes/descriptors";
import { monsterRuntime, flagTableSize, itemTableSize, ITEMS, MONSTERS } from "../src/scenes/cocx_data";
import { currentMap, locationArtKey, pickEncounter, seedWorldFlags } from "../src/world";
import { bustStepFromState } from "../src/doll";
import {
  ANIMA_CLIP_TYPE,
  characterPrompt,
  comfyWorkflow,
  DEFAULT_STILL,
  stillGenSize,
  isUnetOnlyCheckpoint,
  locationPrompt,
  pickCheckpoint,
  resolveStillStack,
  stillPrompt,
} from "../src/still";

describe("character descriptors", () => {
  it("fills the sheet from seeded body fields with CoC defaults", () => {
    const { state } = createGame();
    const rows = Object.fromEntries(characterSheet(state));
    expect(rows.Race).toBe("human");
    expect(rows.Gender).toBe("male");
    expect(rows.Height).toBe(`5'9" (69")`);
    expect(rows.Hair).toBe("short brown hair");
    expect(rows.Chest).toBe("flat chest");
    expect(rows.Nipples).toBeTruthy();
    expect(rows.Femininity).toBeTruthy();
    expect(rows.Genitals).toContain('5.5" cock');
    expect(rows.Wearing).toBe("comfortable clothes");
    expect(rows.Wielding).toBe("fists");
    expect(rows.Corruption).toBe(String(state.stats.cor));
    expect(rows.Strength).toBe(String(state.stats.str));
    expect(rows.Tail).toBeUndefined();
    expect(state.body.fields.coc_hairColor).toBe("brown");
    expect(state.body.fields.coc_race).toBe("human");
  });

  it("follows CoCX bands", () => {
    const { state } = createGame();
    state.body.fields.coc_hips = 12;
    expect(hipDesc(state.body)).toBe("curvy hips");
    expect(cupName(5)).toBe("DD-cup");
    state.body.fields.coc_tailType = "fox";
    state.body.fields.coc_tailCount = 3;
    expect(Object.fromEntries(characterSheet(state)).Tail).toBe("3 fox tails");
  });
});

describe("dual-layer still prompts", () => {
  it("splits location scenery from character tags", () => {
    const { state } = createGame();
    state.body.genital1 = { kind: "cunt", count: 1, virgin: true };
    state.body.breastRows = [5];
    state.body.fields.coc_femininity = 80;
    const loc = locationPrompt("Camp", DEFAULT_STILL);
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(loc.positive).toContain("campfire");
    expect(loc.positive).not.toContain("1girl");
    expect(loc.negative).toContain("1girl");
    expect(ch.positive).toContain("1girl");
    expect(ch.positive).toContain("adult");
    expect(ch.positive).toContain("25 years old");
    expect(ch.positive).toContain("large breasts");
    expect(ch.positive).toContain("(green background:1.3)");
    expect(ch.positive).not.toContain("white background");
    expect(ch.positive).not.toContain("campfire");
    expect(ch.negative).toContain("child");
  });

  it("describes the sheet cock without a naked flag", () => {
    const { state } = createGame();
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(ch.positive).toContain("penis");
    expect(ch.positive).toContain("nude");
    expect(ch.positive).toContain("genitals visible");
    expect(ch.positive).not.toContain("comfortable clothes");
  });

  it("tags a long horse cock with size and type", () => {
    const { state } = createGame();
    state.body.cocks = [{ length: 20, thickness: 4, type: "HORSE", knot: true }];
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(ch.positive).toContain("hyper penis");
    expect(ch.positive).toContain("horse penis");
    expect(ch.positive).toContain("knotted");
  });

  it("tags a herm with both sets", () => {
    const { state } = createGame();
    state.body.genital2 = { kind: "cunt", count: 1, virgin: true };
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(ch.positive).toContain("futanari");
    expect(ch.positive).toContain("penis");
    expect(ch.positive).toContain("pussy");
    expect(ch.positive).toContain("virgin");
  });

  it("tags a second cock and a tentacle cock", () => {
    const { state } = createGame();
    state.body.cocks = [
      { length: 6, thickness: 1, type: "HUMAN", knot: false },
      { length: 14, thickness: 2, type: "TENTACLE", knot: false },
    ];
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(ch.positive).toContain("tentacles");
    expect(ch.positive).toContain("multiple penises");
    expect(ch.positive).toContain("huge penis");
  });

  it("builds NovaPixel graphs without RemBG by default", () => {
    const { state } = createGame();
    const loc = locationPrompt("camp", DEFAULT_STILL);
    const ch = characterPrompt(state, DEFAULT_STILL);
    const locWf = comfyWorkflow(loc, DEFAULT_STILL, 1, "location") as Record<
      string,
      { class_type: string; inputs?: Record<string, unknown> }
    >;
    const charWf = comfyWorkflow(ch, DEFAULT_STILL, 1, "character") as Record<string, { class_type: string }>;
    const locTypes = Object.values(locWf).map((n) => n.class_type);
    const charTypes = Object.values(charWf).map((n) => n.class_type);
    expect(locWf["5"]?.inputs).toMatchObject({ width: 1024, height: 1024 });
    expect(stillGenSize(DEFAULT_STILL, "character")).toEqual({ w: 832, h: 1216 });
    expect(locTypes).toContain("CheckpointLoaderSimple");
    expect(locTypes).toContain("KSampler");
    expect(locTypes).not.toContain("ImageRemoveBackground+");
    expect(locTypes).not.toContain("UNETLoader");
    expect(charTypes).not.toContain("ImageRemoveBackground+");
    expect(charTypes).not.toContain("RemBGSession+");
  });

  it("builds Anima alternate graph when stack=anima", () => {
    const anima = { ...DEFAULT_STILL, stack: "anima" as const };
    const loc = locationPrompt("camp", anima);
    const locWf = comfyWorkflow(loc, anima, 1, "location") as Record<
      string,
      { class_type: string; inputs?: Record<string, unknown> }
    >;
    expect(Object.values(locWf).map((n) => n.class_type)).toContain("UNETLoader");
    expect(locWf["2"]?.class_type).toBe("CLIPLoader");
    expect(locWf["2"]?.inputs?.type).toBe(ANIMA_CLIP_TYPE);
    expect(locWf["6"]?.inputs?.clip).toEqual(["10", 1]);
    expect(locWf["5"]?.inputs).toMatchObject({ width: 1328, height: 1328 });
  });

  it("reroutes Pony+Anima-UNET checkpoint to the Anima graph (avoids CLIP None)", () => {
    const loc = locationPrompt("camp", DEFAULT_STILL);
    const bad = {
      ...DEFAULT_STILL,
      stack: "pony" as const,
      checkpoint: "Anima\\unholyDesireMixDarkSerenity_v20Anima2b.safetensors",
    };
    expect(isUnetOnlyCheckpoint(bad.checkpoint)).toBe(true);
    expect(resolveStillStack(bad)).toBe("anima");
    const wf = comfyWorkflow(loc, bad, 1, "location") as Record<string, { class_type: string; inputs?: Record<string, unknown> }>;
    expect(Object.values(wf).map((n) => n.class_type)).toContain("UNETLoader");
    expect(Object.values(wf).map((n) => n.class_type)).not.toContain("CheckpointLoaderSimple");
    expect(wf["2"]?.inputs?.type).toBe("qwen_image");
  });

  it("keeps stillPrompt as a combined helper", () => {
    const { state } = createGame();
    const p = stillPrompt(state, "Camp", DEFAULT_STILL);
    expect(p.positive).toContain("campfire");
  });
});

describe("checkpoint pick", () => {
  const list = [
    "Anima\\unholyDesireMixDarkSerenity_v20Anima2b.safetensors",
    "Drawing practice and TRACE\\autismmixSDXL_autismmixPony.safetensors",
    "Pony 2026\\ponyDiffusionV6XL_v6StartWithThisOne.safetensors",
    "NovaPixelILV3.safetensors",
  ];
  it("skips UNET-only Anima dumps and prefers NovaPixel then Pony", () => {
    expect(pickCheckpoint(list[0], list)).toBe(list[3]);
    expect(pickCheckpoint("NovaPixelILV3.safetensors", list)).toBe(list[3]);
    expect(pickCheckpoint(list[2], list)).toBe(list[2]);
  });
});

describe("wirable CoCX packets", () => {
  it("loads flags and monsters from cocx_data", () => {
    expect(flagTableSize()).toBeGreaterThan(100);
    expect(MONSTERS.Imp.short).toBe("imp");
    expect(monsterRuntime("imp").name).toBe("imp");
    expect(monsterRuntime("imp").cockLength).toBe(11.5);
    expect(monsterRuntime("imp").hpMax).toBeGreaterThan(40);
    expect(monsterRuntime("feral").name).toBe("feral imp");
    expect(monsterRuntime("feral").cls).toBe("FeralImps");
    expect(MONSTERS.FeralImps.cls).toBe("FeralImps");
    expect(monsterRuntime("feral").cockLength).toBe(12);
    expect(monsterRuntime("feral").hpMax).toBe(175);
    expect(monsterRuntime("feral").hpMax).toBeGreaterThan(monsterRuntime("imp").hpMax);
  });

  it("loads items packet with consumable use effects", () => {
    expect(itemTableSize()).toBeGreaterThan(100);
    expect(ITEMS.INCUBID.id).toBe("IncubiD");
    expect(ITEMS.INCUBID.useEffect).toContain("item_use:INCUBID");
    expect(ITEMS.A_STAFF?.kind === "weapon" || ITEMS.ADAGGER?.kind === "weapon").toBe(true);
  });
});

describe("world plumbing", () => {
  it("seeds overworld discovery and camp location art key", () => {
    const { state } = createGame();
    expect(state.flags["discovered.overworld"]).toBe(true);
    expect(state.flags["discovered.P"]).toBe(true);
    expect(currentMap(state).id).toBe("overworld");
    expect(locationArtKey(state)).toBe("camp");
    seedWorldFlags(state);
    expect(state.flags["world.map"]).toBe("overworld");
  });

  it("zone walk changes location art without map travel", async () => {
    const { locationArtKey: art, syncZone } = await import("../src/world");
    const { ZONES } = await import("../src/world-data");
    const { state } = createGame({ openingLog: false });
    expect(art(state)).toBe("camp");
    const forest = ZONES.FO;
    state.player = { x: forest.x + Math.floor(forest.w / 2), y: forest.y + Math.floor(forest.h / 2) };
    syncZone(state);
    expect(art(state)).toBe("forest");
    expect(pickEncounter(state, 0)?.monster).toBeTruthy();
  });

  it("legacy pocket forest travel still works", async () => {
    const { travelTo } = await import("../src/world");
    const { state } = createGame();
    expect(travelTo(state, "forest_outer")).toBe(true);
    expect(state.flags["world.map"]).toBe("forest_outer");
    expect(travelTo(state, "overworld")).toBe(true);
    expect(state.flags["world.map"]).toBe("overworld");
  });

  it("Actions Leave portal → strip (+5 min) and back", async () => {
    const { availableExits, exitDestinationName } = await import("../src/world");
    const { takeMapExitByDir, formatClock } = await import("../src/game");
    const { PH_EXIT_TRAVEL_MINUTES } = await import("../src/placeholders");
    const { state } = createGame({ openingLog: false });
    const exits = availableExits(state);
    expect(exits.some((e) => e.dir === "portal")).toBe(true);
    expect(exitDestinationName(exits.find((e) => e.dir === "portal")!)).toMatch(/strip/i);

    const beforeMin = state.minuteOfDay;
    expect(takeMapExitByDir(state, "portal")).toBe(true);
    expect(state.flags["world.map"]).toBe("strip");
    expect(state.minuteOfDay).toBe(beforeMin + PH_EXIT_TRAVEL_MINUTES);
    expect(formatClock(state.day, state.minuteOfDay)).toContain("18:05");

    expect(takeMapExitByDir(state, "west")).toBe(true);
    expect(state.flags["world.map"]).toBe("overworld");
  });
});

describe("paper doll", () => {
  it("maps flat chest to bust step 1", () => {
    const { state } = createGame();
    expect(bustStepFromState(state)).toBe(1);
    state.body.breasts[0].rating = 3;
    state.body.breastRows = [3];
    expect(bustStepFromState(state)).toBe(4);
  });
});

describe("pregnancy countdown", () => {
  it("ticks incubation to birthPending", async () => {
    const { tickPregnancy, isPregnant } = await import("../src/pregnancy");
    const { state } = createGame();
    state.flags["preg.type"] = "IMP";
    state.flags["preg.incubation"] = 5;
    expect(isPregnant(state)).toBe(true);
    tickPregnancy(state, 5);
    expect(isPregnant(state)).toBe(false);
    expect(state.flags["preg.birthPending"]).toBe("IMP");
  });
});

describe("appearance descripts", () => {
  it("builds cock/breast strings from body", async () => {
    const { cockDescript, breastCupName, appearancePriority } = await import("../src/scenes/appearance_descript");
    const { state } = createGame();
    expect(cockDescript(state.body, 0)).toContain("5.5");
    expect(breastCupName(0).toLowerCase()).toContain("flat");
    expect(appearancePriority().length).toBeGreaterThan(10);
  });
});

describe("enemy strip + outcome scenes", () => {
  it("builds one stationary actor per monsters.json class", async () => {
    const { buildStripMap, stripMonsterClasses } = await import("../src/strip-map");
    const classes = stripMonsterClasses();
    const strip = buildStripMap();
    expect(classes.length).toBeGreaterThan(100);
    expect(strip.actors.length).toBe(classes.length);
    expect(strip.actors.every((a) => a.stationary)).toBe(true);
    expect(strip.width).toBeGreaterThan(32);
  });

  it("resolves Imp/Goblin defeated/won to scene ids", async () => {
    const { outcomeSceneId, cocxCallToSceneId } = await import("../src/scenes/cocx_data");
    expect(cocxCallToSceneId("imp_scene.imp_victory")).toBe("imp_victory");
    expect(outcomeSceneId("imp", true)).toBe("imp_victory");
    expect(outcomeSceneId("feral", true)).toBe("imp_victory2");
    expect(outcomeSceneId("imp", false)).toMatch(/rape|loss/i);
    expect(outcomeSceneId("Goblin", true)).toBeTruthy();
  });

  it("travels overworld → strip", async () => {
    const { travelTo } = await import("../src/world");
    const { state } = createGame();
    expect(travelTo(state, "strip")).toBe(true);
    expect(state.flags["world.map"]).toBe("strip");
    expect(state.imps.length).toBeGreaterThan(100);
    expect(state.width).toBeGreaterThan(32);
  });
});
