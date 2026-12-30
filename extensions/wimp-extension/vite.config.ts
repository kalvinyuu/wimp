import { defineConfig } from "vite"
import { resolve } from "path"
import tailwindcss from "@tailwindcss/vite"

function setupBuild() {
  const config = {
    plugins: [
      tailwindcss(),
    ],
    resolve: {
      alias: [
        { find: "@shopg41/wimp/style.css", replacement: resolve(__dirname, "local-wimp/wimp.css") },
        { find: "@shopg41/wimp", replacement: resolve(__dirname, "local-wimp/wimp.js") },
        { find: "react", replacement: resolve(__dirname, "node_modules/react") },
        { find: "react-dom", replacement: resolve(__dirname, "node_modules/react-dom") }
      ]
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        input: {
          background: resolve(__dirname, "src/background/index.ts"),
          popup: resolve(__dirname, "public/popup/popup.tsx"),
          offscreen: resolve(__dirname, "public/offscreen/offscreen.ts"),
          content: resolve(__dirname, "public/content/content.ts"),
          "canvas-worker": resolve(__dirname, "public/worker/canvas-worker.ts")
        },
        output: {
          entryFileNames: (chunkInfo: any) => {
            if (chunkInfo.name === "background") {
              return "background/background.js"
            }
            if (chunkInfo.name === "popup") {
              return "popup/popup.js"
            }
            if (chunkInfo.name === "canvas-worker") {
              return "worker/canvas-worker.js"
            }
            return "[name]/[name].js"
          },
          chunkFileNames: "chunks/[name].js",
          assetFileNames: (assetInfo: any) => {
            if (assetInfo.name?.endsWith(".html")) {
              return "[name]/[name].html"
            }
            return "[name]/[name][extname]"
          }
        }
      }
    }
  }
  return config
}

export default defineConfig(setupBuild)
