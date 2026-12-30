# victorcata.com

My personal website and engineering blog, built with [Astro](https://astro.build).

```sh
pnpm install
pnpm dev      # local development, drafts included
pnpm check    # type check
pnpm build    # static output in dist/
```

To write an article, copy `src/content/articles/_template.md` and follow the notes inside.

## How articles take shape

Start with [the vision](docs/vision.md). For a new piece, follow the [interview process](docs/interview-process.md), then the [editorial guidelines](docs/editorial-guidelines.md). The [interactive article guide](docs/interactive-articles.md) and [design system](docs/design-system.md) cover simulations and presentation.

[AGENTS.md](AGENTS.md) contains the shared assistant instructions. [CLAUDE.md](CLAUDE.md) imports them for Claude Code.

Treat Git history as public. Keep private notes, raw interviews and unpublished drafts out of commits, even when a draft is excluded from the site build.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for every commit. Enable the subject check once per clone with `git config --local core.hooksPath .githooks`.

- `feat(demo): let readers revise the plan`
- `fix: correct the contact link`
- `docs(articles): explain review checkpoints`
- `feat(routes)!: replace the old archive URL`
