# Design system

The site is a personal engineering publication. Keep the reader’s attention on the question, the evidence and the interaction.

## Visual language

Use [global.css](../src/styles/global.css) as the source of truth. Reuse its typography, spacing and variables.

| Element | Treatment |
| --- | --- |
| Page | Warm paper background, dark ink, fine dividers |
| Accent | Indigo for links, active navigation and selected emphasis |
| Headings | Bold sans serif with tight spacing. Reserve the italic serif emphasis for the homepage tagline |
| Metadata | Monospace category, month and year, estimated reading time |
| Prose | Centered column up to 700px wide, generous line spacing |
| Illustration | Original vector artwork and simple explanatory diagrams |

## Page structure

- [Base](../src/layouts/Base.astro) owns navigation, social metadata and footer contact links. Keep Articles and About easy to find.
- [Home](../src/pages/index.astro) presents the tagline, featured article and recent pieces. Avoid listing the featured article twice.
- [ArticleMeta](../src/components/ArticleMeta.astro) formats dates and reading time consistently. Keep exact dates in machine-readable metadata. Omit a visible byline.
- [About](../src/pages/about.astro) keeps the portrait beside the first two paragraphs on desktop and stacks them on mobile. Keep the AI process explanation here.
- Use [ArticleList](../src/components/ArticleList.astro) for chronological lists. Avoid empty sections, social counters and résumé prompts.

Check changes at 320px, 390px, tablet and desktop widths. Verify long titles, focus states, text contrast, heading order and keyboard access. Give meaningful images alt text and keep essential information available without animation.
