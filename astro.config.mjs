import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://sufarwee.github.io",
  base: "/",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  compressHTML: true,
});
