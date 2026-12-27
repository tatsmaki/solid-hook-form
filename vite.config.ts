import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [solid()],
  build: {
    lib: { entry: "src/main.ts", formats: ["es"], fileName: "main" },
    rolldownOptions: { external: [/^solid-js(\/|$)/, /^@solidjs\/web(\/|$)/] }
  }
});
