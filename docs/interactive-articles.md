# Interactive articles

Start with a question the reader can answer by doing something. A short example in prose is enough when there is no meaningful choice.

## Sketch the interaction

Write down the initial evidence, the reader’s choices, what changes after each choice and the lesson to explain afterward. A useful simulation lets a plausible decision lead to a surprising result.

For a fictional incident investigation, start with a latency alert and a recent deployment. Let readers compare a release timeline with request traces. The traces might show the slowdown began before the release. Ask them to revise the hypothesis and choose the next observation. Explain what remains uncertain. Use invented messages and timestamps, with no connection to real chat or monitoring services.

## Build the smallest useful demo

Use [PipelineDemo](../src/components/PipelineDemo.tsx) as an example. Store scripted states locally. Keep approval steps under reader control, expose a way to revise a choice, and clear timers when the component unmounts. Reuse components when a second article needs the same interaction.

In an MDX file directly under `src/content/articles/`, place the import after frontmatter.

```mdx
import { PipelineDemo } from "../../components/PipelineDemo";

<PipelineDemo client:visible />
```

The article and homepage are separate render paths. The homepage currently attaches the pipeline demo to a specific article ID. Check the featured layout when changing that selection.

## Verify

- Label simulations clearly. Use fictional data, no credentials, external calls or live actions.
- Keep the explanation understandable with JavaScript disabled.
- Test each branch, restart during an automatic step, replay and keyboard navigation. Check that focus stays usable and a held key cannot approve the next step.
- Use visible focus, text status labels and appropriate live announcements. Check narrow screens and reduced motion.
- Explain why the outcome changed and where the simulation simplifies reality.
