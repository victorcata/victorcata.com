import type { APIRoute } from "astro";

// Every crawler is welcome, including the ones behind AI search
// (OAI-SearchBot, Claude-SearchBot, PerplexityBot and others).
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site)}\n`,
  );
