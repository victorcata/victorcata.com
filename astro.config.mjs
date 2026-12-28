import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  // Canonical URLs, the sitemap, RSS and structured data all derive from this.
  site: "https://victorcata.com",
  trailingSlash: "always",
  integrations: [react(), mdx(), sitemap()],
});
