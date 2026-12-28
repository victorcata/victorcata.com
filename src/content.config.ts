import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const writing = defineCollection({
  // Files starting with "_" are ignored, so _template.md is never published.
  loader: glob({ base: "./src/content/writing", pattern: "**/[^_]*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Set when an article changes in substance, not for typo fixes.
    updated: z.coerce.date().optional(),
    // Drafts show in `pnpm dev` but are left out of the production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
