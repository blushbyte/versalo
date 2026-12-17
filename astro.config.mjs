import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://blushbyte.github.io",
  base: "/versalo/",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false }
});
