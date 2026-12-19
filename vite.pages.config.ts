import { resolve } from "node:path";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Static build for GitHub Pages. Relative base works at /Tally-v1/ or a custom domain. */
export default defineConfig({
  root: resolve(import.meta.dirname, "pages"),
  base: "./",
  publicDir: resolve(import.meta.dirname, "pages/public"),
  build: {
    outDir: resolve(import.meta.dirname, "dist-pages"),
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  plugins: [tailwindcss(), viteReact()],
});
