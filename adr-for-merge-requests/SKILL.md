---
name: adr-for-merge-requests
description: Create or review Markdown ADRs in docs/ with declarative titles and imperative filenames. Use for architecture decision records, missing ADRs in merge requests, and checks against implementation or MR rationale.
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
limited to review, a chat draft or an inline summary. Check for existing records under both
current and legacy filenames before adding a file.

Give the ADR a declarative title and a filename that identifies the same decision. Both should tell a reviewer
what the system does and which choice distinguishes this approach from other ways to meet the requirement.

- Write the H1 as a short declarative sentence in the present tense. Use a subject and a verb, even when the
  ticket or older ADRs use commands. For SCALE GS, write the title in German.
- Use lowercase-kebab-case for ADR filenames. Start the decision phrase after any ticket prefix with an
  imperative verb. State the action, its object and the distinguishing choice.
- In the SCALE GS frontend, use `docs/gs-<number>-<imperative-phrase>-decision.md` with an English phrase.
  Keep normal German capitalization in the H1 and the original ticket key in the document. When renaming an ADR,
  update relative links that point to the old filename.
- For example, pair `Die GS exportiert ausgewählte öffentliche Plattformschlüssel als Einzeldateien` with
  `docs/gs-424-export-onboard-public-keys-as-individual-files-decision.md`. The verb `export` gives the action,
  and `as-individual-files` specifies the decision.

For SCALE GS, follow the title with status, date, ticket, and the sections Kontext, Entscheidung and Konsequenzen.
In the document body, use the imperative only in the Entscheidung section. Keep context and consequences factual.
Explain supporting implementation choices under the main decision. Before reporting the path, check that the title
and filename convey the same outcome, then verify the relative links and diff.

## Draft the record

Follow the project's template. If none exists, use a compact Nygard-style record:

- **Title** states the chosen outcome in a declarative sentence.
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
