# Editorial guidelines

## Start from experience

Choose one claim a reader can examine. Open with a decision, surprising result or specific problem. Give enough context for someone outside the project to understand why the choice mattered.

Show the constraints, a credible alternative, the choice and its consequences. Include a failure if one happened. If the outcome is unknown, say what would establish it. Keep the title as narrow as the evidence. An article about review checkpoints and a walkthrough of a whole delivery system answer different questions.

## Preserve Victor’s voice

Write in the first person for experiences and opinions Victor confirms. Prefer plain language, concrete examples and short explanations of unfamiliar terms. Keep genuine disagreement and uncertainty. Remove generic introductions, inflated claims and conclusions that merely repeat the opening.

AI can interview, challenge, research, organize and draft. Victor reviews the final claims and wording. Explain this process on About. Keep the article header focused on category, month and estimated reading time.

## Review the evidence

- Distinguish observation, interpretation and advice. Never invent a quote, benchmark, motive or incident.
- For public measurements, explain the baseline, sample, time window and what the measurement excludes. Link original sources near external claims.
- Label fictional scenarios and simulated results. Do not present them as evidence about a deployed system.
- Check whether details in combination could identify an employer or reveal internal operations. Review diagrams, alt text, metadata, demo data and source files as carefully as prose.

## Publish in Astro

1. Start with [the template](../src/content/articles/_template.md). Use a stable descriptive slug and Markdown or MDX. The filename determines `/articles/<slug>/`.
2. Keep unpublished text private. Set `draft: true` for local preview. Drafts are visible in development and Git can still track them.
3. Use one page title from frontmatter. Start body headings at level two. Add a category, a concise description and the real publication date. Add `updated` for substantive revisions.
4. Before publishing, ask what only Victor could have contributed, which claim a skeptical engineer would question and whether Victor can defend every first-person statement.
5. Once approved, set `draft: false`. If featuring a new piece, clear the previous featured flag. Check the archive, homepage, article, RSS feed and sitemap in the production build.
