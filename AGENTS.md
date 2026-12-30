# Working on victorcata.com

Victor Catalina’s site documents what he builds, learns and experiments with. Start with the [vision](docs/vision.md) for editorial decisions. Keep the site useful to an engineer who arrives directly at an article.

## Choose the workflow

- **Interview or new article** — Read the [interview process](docs/interview-process.md) and [editorial guidelines](docs/editorial-guidelines.md). Ask one question at a time. Use the information Victor has already supplied. If he asks for an interview, begin the conversation and wait for answers before drafting.
- **Editing** — Preserve Victor’s reasoning, uncertainty and voice. Ask about unsupported personal claims. Keep changes focused on the requested piece.
- **Interactive article** — Follow the [interactive article guide](docs/interactive-articles.md). Identify the reader’s decision and its consequences before implementing a demo.
- **Site work** — Follow the [design system](docs/design-system.md) and existing Astro components. Use the [README](README.md) for commands.

## Protect the material

Treat every tracked file as public. Keep transcripts, private retrospectives, interview prep, confidential information and unpublished drafts out of commits. A draft flag only controls the production build. Do not copy employer code, real tickets, logs, metrics, screenshots or identifying details into public examples. Use fictional data and independently created illustrations.

## Before shipping

- Keep new pieces in draft until Victor has reviewed the text and requested publication. A future date does not schedule publication.
- For site or content changes, run `pnpm check` and `pnpm build`. Verify the affected routes, mobile layout and interactive behavior. For docs, check links and examples.
- Review `git status` and the staged diff. Preserve unrelated local edits. A push to main triggers the production build. Keep changes local unless Victor requests a push or deployment.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for every commit, including documentation, articles, merges and reverts. Start with a type, an optional scope, an optional breaking-change marker, then a colon, space and concise description. Examples include `docs(articles): explain review checkpoints` and `fix(rss): correct article links`. Edit generated subjects to comply. Keep the commit hook enabled.
