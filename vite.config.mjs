import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const page = (name) => fileURLToPath(new URL(`src/${name}`, import.meta.url));

export default defineConfig({
  root: "src",
  base: "/",
  build: {
    // Relative to root; must be emptied explicitly since it is outside of it.
    outDir: "../dist",
    emptyOutDir: true,
    rolldownOptions: {
      input: [page("index.html"), page("fr.html")],
    },
  },
});
