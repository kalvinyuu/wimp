import { fileURLToPath } from "node:url"
import { resolve } from "node:path"
import { defineConfig } from "vite"
import preact from "@preact/preset-vite"
import tailwindcss from "@tailwindcss/vite"

const root = fileURLToPath(new URL(".", import.meta.url))

export default defineConfig({
  root,
  plugins: [preact(), tailwindcss()],
  resolve: {
    alias: {
      "@shopg41/wimp/api": resolve(root, "../../src/api/index.ts"),
      "@shopg41/wimp": resolve(root, "../../src/index.ts"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: false,
      },
    },
  },
})
