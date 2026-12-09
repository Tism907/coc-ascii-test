import { describe, expect, it } from "vitest";
import {
  MASTER_SIZE,
  SPRITE_1X,
  SPRITE_2X,
  LOCATION_STILL,
  MAP_ICON_SIZE,
  boxDownscale,
  chromaBackgroundTags,
  chromaKeyToAlpha,
  fittedSize,
  keyPlateToAlpha,
  integerScaleForPanel,
  nearestNeighborScale,
  nearestPaletteColor,
  processCharacterLayer,
  resolveChromaBg,
  snapToPalette,
  spriteSizeFromPath,
  type RgbaBuffer,
} from "../src/sprite-pipeline";
import {
  characterPrompt,
  comfyWorkflow,
  DEFAULT_STILL,
  locationPrompt,
  NOVAPIXEL_CHECKPOINT,
  pickCheckpoint,
  resolveStillStack,
  stillGenSize,
  stillPrefix,
} from "../src/still";
import { createGame } from "../src/game";

function solid(w: number, h: number, rgba: [number, number, number, number]): RgbaBuffer {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = rgba[0];
    data[i + 1] = rgba[1];
    data[i + 2] = rgba[2];
    data[i + 3] = rgba[3];
  }
  return { width: w, height: h, data };
}

describe("sprite pipeline lock", () => {
  it("locks master and sprite sizes", () => {
    expect(MASTER_SIZE).toEqual({ w: 832, h: 1216 });
    expect(SPRITE_1X).toEqual({ w: 104, h: 152 });
    expect(SPRITE_2X).toEqual({ w: 208, h: 304 });
    expect(LOCATION_STILL).toEqual({ w: 256, h: 256 });
    expect(MAP_ICON_SIZE).toEqual({ w: 16, h: 16 });
    expect(832 % 64).toBe(0);
    expect(1216 % 64).toBe(0);
    expect(1024 % 64).toBe(0);
    expect(stillGenSize(DEFAULT_STILL, "character")).toEqual({ w: 832, h: 1216 });
    expect(stillGenSize(DEFAULT_STILL, "location")).toEqual({ w: 1024, h: 1024 });
    expect(stillGenSize({ ...DEFAULT_STILL, stack: "pony" }, "location")).toEqual({ w: 1024, h: 1024 });
    expect(stillGenSize({ ...DEFAULT_STILL, stack: "anima" }, "character")).toEqual({ w: 928, h: 1664 });
    expect(stillGenSize({ ...DEFAULT_STILL, stack: "anima" }, "location")).toEqual({ w: 1328, h: 1328 });
    expect(spriteSizeFromPath("sprites/imp-72x128.png", SPRITE_1X)).toEqual({ w: 72, h: 128 });
    expect(spriteSizeFromPath("sprites/imp-104x152.png", SPRITE_2X)).toEqual({ w: 104, h: 152 });
  });

  it("defaults to NovaPixel IL v3 with Illustrious sampler settings", () => {
    expect(DEFAULT_STILL.stack).toBe("novapixel");
    expect(DEFAULT_STILL.checkpoint).toBe(NOVAPIXEL_CHECKPOINT);
    expect(DEFAULT_STILL.steps).toBe(28);
    expect(DEFAULT_STILL.cfg).toBe(6.5);
    expect(DEFAULT_STILL.sampler).toBe("euler_ancestral");
    expect(DEFAULT_STILL.scheduler).toBe("normal");
    expect(DEFAULT_STILL.useRembg).toBe(false);
    expect(DEFAULT_STILL.animaLoraStrength).toBe(0.85);
    expect(stillPrefix(DEFAULT_STILL)).not.toMatch(/aziib/);
    expect(stillPrefix({ ...DEFAULT_STILL, stack: "anima" })).toMatch(/aziib/);
  });

  it("uses green chroma tags by default and magenta for green-coded", () => {
    expect(resolveChromaBg({})).toBe("green");
    expect(resolveChromaBg({ greenCoded: true })).toBe("magenta");
    expect(resolveChromaBg({ bg: "magenta" })).toBe("magenta");
    expect(chromaBackgroundTags("green").join(" ")).toContain("(green background:1.3)");
    expect(chromaBackgroundTags("magenta").join(" ")).toContain("(magenta background:1.3)");
  });

  it("characterPrompt uses chroma bg and numeric adult age; locationPrompt unchanged aside from canvas/prefix", () => {
    const { state } = createGame();
    const ch = characterPrompt(state, DEFAULT_STILL);
    expect(ch.positive).toContain("(green background:1.3)");
    expect(ch.positive).toContain("simple background");
    expect(ch.positive).not.toContain("white background");
    expect(ch.positive).toContain("25 years old");
    expect(ch.positive).toContain("adult");
    const mag = characterPrompt(state, DEFAULT_STILL, { greenCoded: true });
    expect(mag.positive).toContain("(magenta background:1.3)");
    const loc = locationPrompt("Camp", DEFAULT_STILL);
    expect(loc.positive).toContain("campfire");
    expect(loc.positive).not.toContain("background:1.3");
  });

  it("NovaPixel character graph has no RemBG; legacy useRembg still attaches it", () => {
    const { state } = createGame();
    const ch = characterPrompt(state, DEFAULT_STILL);
    const wf = comfyWorkflow(ch, DEFAULT_STILL, 1, "character") as Record<string, { class_type: string }>;
    const types = Object.values(wf).map((n) => n.class_type);
    const latent = (wf["5"] as { inputs?: { width?: number; height?: number } }).inputs;
    expect(latent).toMatchObject({ width: 832, height: 1216 });
    expect(types).toContain("CheckpointLoaderSimple");
    expect(types).not.toContain("RemBGSession+");
    expect(types).not.toContain("ImageRemoveBackground+");

    const legacy = { ...DEFAULT_STILL, useRembg: true };
    const wf2 = comfyWorkflow(ch, legacy, 1, "character") as Record<string, { class_type: string }>;
    expect(Object.values(wf2).map((n) => n.class_type)).toContain("RemBGSession+");
  });

  it("keeps Anima alternate behind stack=anima", () => {
    const anima = { ...DEFAULT_STILL, stack: "anima" as const };
    expect(resolveStillStack(anima)).toBe("anima");
    const loc = locationPrompt("camp", anima);
    const wf = comfyWorkflow(loc, anima, 1, "location") as Record<string, { class_type: string }>;
    expect(Object.values(wf).map((n) => n.class_type)).toContain("UNETLoader");
    expect((wf["5"] as { inputs?: { width?: number; height?: number } }).inputs).toMatchObject({
      width: 1328,
      height: 1328,
    });
  });

  it("prefers NovaPixel when picking checkpoints", () => {
    const list = [
      "Anima\\unholyDesireMixDarkSerenity_v20Anima2b.safetensors",
      "Pony 2026\\ponyDiffusionV6XL_v6StartWithThisOne.safetensors",
      "NovaPixelILV3.safetensors",
    ];
    expect(pickCheckpoint("missing.safetensors", list)).toBe("NovaPixelILV3.safetensors");
  });

  it("cuts a muted flat plate and keeps the figure", () => {
    const w = 12;
    const h = 12;
    const buf = solid(w, h, [113, 164, 131, 255]);
    for (let y = 4; y <= 7; y++) {
      for (let x = 4; x <= 7; x++) {
        const i = (y * w + x) * 4;
        buf.data[i] = 93;
        buf.data[i + 1] = 169;
        buf.data[i + 2] = 153;
        buf.data[i + 3] = 255;
      }
    }
    expect(keyPlateToAlpha(buf)).toBe(true);
    expect(buf.data[3]).toBe(0);
    const mid = (5 * w + 5) * 4;
    expect(buf.data[mid + 3]).toBe(255);
    expect(buf.data[mid]).toBe(93);
  });

  it("leaves a varied border alone", () => {
    const buf = solid(8, 8, [20, 40, 30, 255]);
    buf.data[0] = 255;
    buf.data[1] = 0;
    buf.data[2] = 0;
    expect(keyPlateToAlpha(buf)).toBe(false);
    expect(buf.data[(4 * 8 + 4) * 4 + 3]).toBe(255);
  });

  it("box-averages opaque blocks and drops a mostly clear one", () => {
    const buf = solid(4, 4, [0, 255, 0, 0]);
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 2; x++) {
        const i = (y * 4 + x) * 4;
        buf.data[i] = 200;
        buf.data[i + 1] = 0;
        buf.data[i + 2] = 0;
        buf.data[i + 3] = 255;
      }
    }
    const out = boxDownscale(buf, 2, 2);
    expect(out.data[0]).toBe(200);
    expect(out.data[3]).toBe(255);
    expect(out.data[7]).toBe(0);
    expect(fittedSize(1024, 1024, 220, 384)).toEqual({ w: 220, h: 220 });
    expect(fittedSize(100, 50, 400, 400)).toEqual({ w: 100, h: 50 });
  });

  it("chroma keys, box-scales, snaps palette, reapplies alpha", () => {
    const buf = solid(4, 4, [0, 255, 0, 255]);
    // Red opaque pixel in the middle
    const i = (1 * 4 + 1) * 4;
    buf.data[i] = 200;
    buf.data[i + 1] = 10;
    buf.data[i + 2] = 10;
    buf.data[i + 3] = 255;

    chromaKeyToAlpha(buf, "green", 8);
    expect(buf.data[3]).toBe(0);
    expect(buf.data[i + 3]).toBe(255);

    const scaled = nearestNeighborScale(buf, 2, 2);
    expect(scaled.width).toBe(2);
    expect(scaled.height).toBe(2);

    const palette: [number, number, number][] = [
      [255, 0, 0],
      [0, 0, 0],
    ];
    expect(nearestPaletteColor([200, 10, 10], palette)).toEqual([255, 0, 0]);
    snapToPalette(scaled, palette);

    const master = solid(208, 304, [0, 255, 0, 255]);
    for (let y = 2; y < 4; y++) {
      for (let x = 2; x < 4; x++) {
        const i = (y * 208 + x) * 4;
        master.data[i] = 180;
        master.data[i + 1] = 20;
        master.data[i + 2] = 20;
        master.data[i + 3] = 255;
      }
    }
    const out = processCharacterLayer(master, "green", palette);
    expect(out.sprite1x.width).toBe(104);
    expect(out.sprite1x.height).toBe(152);
    expect(out.sprite2x.width).toBe(208);
    expect(out.sprite2x.height).toBe(304);
    const kept = (1 * 104 + 1) * 4;
    expect(out.sprite1x.data[kept]).toBe(255);
    expect(out.sprite1x.data[kept + 3]).toBe(255);
    expect(out.sprite1x.data[3]).toBe(0);
  });

  it("integer-scales sprites into 256/384 panels", () => {
    expect(integerScaleForPanel(152, 256)).toBe(1);
    expect(integerScaleForPanel(152, 384)).toBe(2);
    expect(integerScaleForPanel(304, 384)).toBe(1);
    expect(integerScaleForPanel(304, 256)).toBe(1);
    expect(integerScaleForPanel(128, 256)).toBe(2);
    expect(integerScaleForPanel(128, 256, 72, 100)).toBe(1);
  });
});
