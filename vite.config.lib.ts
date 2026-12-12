import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import dts from "vite-plugin-dts";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),
    cssInjectedByJsPlugin({
      relativeCSSInjection: true,
    }),
    dts({
      tsconfigPath: "./tsconfig.lib.json",
      outDirs: "dist/types",
      entryRoot: "src",
    }),
  ],

  build: {
    lib: {
      entry: {
        index: path.resolve("src/entries/index.ts"),
        lab: path.resolve("src/entries/lab.ts"),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },

    cssCodeSplit: true,

    rolldownOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
