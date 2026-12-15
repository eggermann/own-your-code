---
name: adr-for-merge-requests
description: Create or review Markdown ADRs in docs/ using project filenames and imperative titles and decisions. Use for architecture decision records, missing ADRs in merge requests, and checks against implementation or MR rationale.
---

# Architecture decisions and merge requests

Write a short, evidence-based record that lets a reviewer understand the decision and its consequences. Use the user's
language and the project's ADR and MR conventions. Base this workflow on the
[architecture-decision-record skill](https://github.com/architecture-decision-record/architecture-decision-record/tree/main/skills/architecture-decision-record-skill).

## Establish the decision

- Inspect the applicable repository instructions and existing ADRs, decision templates, naming and status conventions.
  For an MR, read its current description, exact source and target commits, relevant diff, linked requirements and
  review discussions. Prefer current evidence over earlier summaries.
- Identify the decision, actual constraints and affected users or maintainers. Distinguish facts, assumptions and
  unresolved questions. Do not invent alternatives, outcomes, approval, decision makers or architectural significance.
- Check whether a relevant ADR already exists. Link or update it according to the project's convention. A formal ADR
  is useful when a significant or costly-to-reverse decision has trade-offs future maintainers need to understand.
  For a small implementation choice, a brief MR rationale can be sufficient. If the user explicitly requests an ADR,
  honor the requested record and destination even for a small decision.

## Write the repository file

For an ADR request, including an ADR for an MR, create or update a Markdown file in the relevant checkout.
Use `docs/` by default. Follow an established ADR directory or an explicit user destination. Respect requests
limited to review, a chat draft or an inline summary. Check for existing records such as `docs/*_DECISION.md`
before adding a file.

Follow the project's naming convention, including ticket numbers. In the SCALE GS frontend, use
`docs/GS_<number>_<TOPIC>_DECISION.md` with a concise uppercase English topic and underscores,
e.g. `docs/GS_651_SILVUS_PROFILE_UNITS_DECISION.md`. Where no convention exists, use a lowercase
imperative filename such as `docs/format-measurements.md`.

Write the title and decision in the imperative. For SCALE GS, use a short German title describing the ticket's
main outcome, then status, date, ticket, and the sections Kontext, Entscheidung and Konsequenzen.
Keep context and consequences factual. Explain supporting implementation choices under the main decision.
Check the file, its relative links and the diff before reporting its path.

## Draft the record

Follow the project's template. If none exists, use a compact Nygard-style record:

- **Title** names the decision.
- **Status and date** reflect the evidence. Use proposed when acceptance is unconfirmed.
- **Context** describes the problem, requirement and decisive constraints.
- **Decision** states the selected approach and why.
- **Consequences** include material benefits, costs, risks and follow-up work.

Include alternatives and trade-offs when they were actually considered or independently investigated. Include
verification and open questions when relevant. One record covers one decision. Cite relevant ticket, source files,
MRs and existing decisions so a reader can verify the rationale. Distinguish tests run from planned checks and mocked
data from integration evidence.

## Make the decision visible in an MR

Keep the repository ADR as the source of truth. When authorized to edit the MR description, summarize the decision
briefly and link to the file once it exists on the remote branch. If the file is local, report that explicitly.
Preserve unrelated description text, reviewer discussions, checklists and evidence.

Writing an ADR file or drafting text in chat does not itself authorize updating GitLab, posting a comment, creating a
merge request, committing or pushing. Follow the user's explicit instructions and applicable permissions for each
external or Git action. When the request is only to create a skill, do not modify an MR as a side effect.

## Maintain the record

Preserve accepted decision history. Follow the repository's existing practice for dated amendments or superseding
records, including links in both directions when applicable. Do not install CI gates or impose an ADR on unrelated
changes without an explicit request.
