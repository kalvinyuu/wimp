import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "preact",
  },
  // Same isolation pair as vite.config.js: the multi-thread ffmpeg core needs
  // SharedArrayBuffer in dev, preview and production.
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
  preview: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
  // Relative assets so the build works under the shopg41.com/wimp/ path mount.
  base: "./",
  worker: {
    format: "es" as const,
  },
  build: {
    outDir: "dist-site",
    emptyOutDir: true,
  },
  plugins: [tailwindcss()],
})
