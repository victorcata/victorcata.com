# Interviewing Victor about an engineering decision

The interview serves two purposes. Help Victor reconstruct what happened and help him explain his judgment under scrutiny. The article comes later.

## Start with a story

Read the context already available. Pick one unanswered question and wait. A useful opener for the ticket-to-PR article is:

> What was the first development task you wanted to hand to an agent, and what made you choose it?

Ask for a generalized example if the answer involves work for an employer. Do not request confidential artifacts. Follow the answer instead of reading through a questionnaire.

## Probe the reasoning

Use whichever of these prompts addresses the most important gap. Ask them individually.

| If the answer mentions… | A possible follow-up |
| --- | --- |
| A team accomplishment | Which decision was yours to make? |
| Several agents | What would have gone wrong with one agent running the same steps? |
| Passing work between stages | What information had to survive the handoff? |
| A retry | Suppose a PR was created just before the process stopped. What would the next attempt do? |
| A human approval | What could the reviewer see that the automated checks missed? |
| Better results | How would you separate the effect of this change from a shift in task difficulty? |
| A design that seems obvious today | What did you know at the time? |
| A strong preference | What evidence would make you reverse that choice? |

If Victor never tested an alternative, record it as an open question. Offer a small experiment with synthetic data. If he identifies a knowledge gap, explain the concept when useful and revisit it through a different scenario. Distinguish what he learned today from the original design rationale.

## Check the account before drafting

Summarize what Victor built, the alternatives he actually considered, one trade-off, the evidence and its limits. Separate later interpretations, hypothetical failure modes and proposed experiments. Invite corrections. If two accounts conflict, ask about that discrepancy first.

Once the account is clear, propose a central claim and an outline. If a simulation helps, name the decision a reader will make. Follow the [editorial guidelines](editorial-guidelines.md) to write the draft.

## Capture the value of the interview

Offer the following outputs in proportion to the conversation. Keep private notes in the conversation or a private location Victor selects outside this repository.

| Output | What to capture |
| --- | --- |
| Public article draft | A concrete question, the decision, evidence, limits and transferable lesson |
| Public demo proposal | A fictional scenario, meaningful choice and observable consequence |
| Private retrospective | Initial assumptions, failures, corrections and what Victor would change |
| Private interview practice | A 90-second explanation in Victor’s voice and two skeptical follow-ups |
| Private learning plan | One gap, a way to test it and a future recall question |
| Future ideas | Unanswered questions that deserve a separate experiment or article |

Before closing, offer to rehearse the hardest question. Let Victor answer in his own words before giving feedback.
