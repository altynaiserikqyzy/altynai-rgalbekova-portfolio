import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL("./index.html", import.meta.url)),
        engineering: fileURLToPath(new URL("./engineering.html", import.meta.url)),
        academics: fileURLToPath(new URL("./academics.html", import.meta.url)),
        beyondCode: fileURLToPath(new URL("./beyond-code.html", import.meta.url))
      }
    }
  }
});
