import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"
import { resolve } from "path"

export default defineConfig({
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "preact",
  },
  // ffmpeg's multi-thread core needs SharedArrayBuffer, which browsers only
  // expose to cross-origin-isolated pages. Production sets the same pair in
  // deploy/Caddyfile; keep the dev and preview servers in step.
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
  // ffmpeg's class worker is an ES module; bundle it as one so its internal
  // imports are resolved in the production build.
  worker: {
    format: "es",
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: {
        wimp: resolve(__dirname, "src/index.ts"),
        api: resolve(__dirname, "src/api/index.ts"),
      },
      name: "Wimp",
      fileName: (format, entryName) => {
        if (format === "es") return `${entryName}.js`
        return `${entryName}.umd.cjs`
      },
    },
    rollupOptions: {
      external: ["preact", "preact/jsx-runtime", "@preact/signals"],
      output: {
        globals: {
          preact: "preact",
          "preact/jsx-runtime": "preactJsxRuntime",
          "@preact/signals": "preactSignals",
        },
      },
    },
  },
  plugins: [tailwindcss()],
})
