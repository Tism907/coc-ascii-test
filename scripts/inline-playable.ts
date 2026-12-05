import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const bundle = path.join(root, "vite-bundle");
const jsPath = path.join(bundle, "app.js");
if (!fs.existsSync(jsPath)) {
  throw new Error(`missing ${jsPath}; run vite build first`);
}
const js = fs.readFileSync(jsPath, "utf8");
if (js.toLowerCase().includes("</script>")) {
  throw new Error("bundle contains </script>; cannot inline safely");
}
const cssPath = path.join(bundle, "app.css");
const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CoC ASCII Test</title>
    <style>
${css}
    </style>
  </head>
  <body>
    <div id="app"></div>
    <script>
${js}
    </script>
  </body>
</html>
`;

const outDir = path.join(root, "play");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "coc-ascii-test.html");
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${html.length} bytes)`);

const playSounds = path.join(outDir, "sounds");
fs.mkdirSync(playSounds, { recursive: true });
for (const srcDir of [path.join(root, "public", "sounds"), path.join(root, "sounds")]) {
  if (!fs.existsSync(srcDir)) continue;
  for (const name of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile()) continue;
    fs.copyFileSync(src, path.join(playSounds, name));
  }
}

// appearance.json and sprites/ sit next to the HTML, like sounds/.
const appearanceSrc = path.join(root, "public", "appearance.json");
const appearanceOut = path.join(outDir, "appearance.json");
// Do not clobber a copy the user already edited next to the playable.
if (fs.existsSync(appearanceSrc) && !fs.existsSync(appearanceOut)) {
  fs.copyFileSync(appearanceSrc, appearanceOut);
}
const playSprites = path.join(outDir, "sprites");
fs.mkdirSync(playSprites, { recursive: true });
for (const srcDir of [path.join(root, "public", "sprites"), path.join(root, "sprites")]) {
  if (!fs.existsSync(srcDir)) continue;
  for (const name of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile()) continue;
    fs.copyFileSync(src, path.join(playSprites, name));
  }
}

// Per-character palettes (~20 colors) for the sprite post chain / tooling.
const playPalettes = path.join(outDir, "palettes");
fs.mkdirSync(playPalettes, { recursive: true });
const paletteSrc = path.join(root, "public", "palettes");
if (fs.existsSync(paletteSrc)) {
  for (const name of fs.readdirSync(paletteSrc)) {
    const src = path.join(paletteSrc, name);
    if (!fs.statSync(src).isFile()) continue;
    fs.copyFileSync(src, path.join(playPalettes, name));
  }
}
