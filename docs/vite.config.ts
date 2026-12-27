import { fileURLToPath } from "node:url";
import solid from "@solidjs/vite-plugin";
import { fileRoutes } from "filesystem-routing/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const isolationHeaders = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "credentialless"
};

export default defineConfig({
  plugins: [
    solid({
      start: { middleware: "./src/middleware.ts" },
      ssr: true,
      extensions: [".jsx", ".tsx"]
    }),
    fileRoutes({ types: true }),
    nitro({ serverEntry: false })
  ],
  resolve: {
    dedupe: ["solid-js", "@solidjs/web"],
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  server: {
    headers: isolationHeaders,
    fs: {
      allow: [".."]
    }
  },
  preview: {
    headers: isolationHeaders
  }
});
