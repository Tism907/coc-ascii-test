import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "./",
  test: {
    include: ["tests/**/*.test.ts"],
  },
  build: {
    // Rebuildable Vite output only. The kept playable is written to play/.
    outDir: "vite-bundle",
    emptyOutDir: true,
    target: "es2020",
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      output: {
        format: "iife",
        inlineDynamicImports: true,
        entryFileNames: "app.js",
        assetFileNames: "app[extname]",
      },
    },
  },
});
