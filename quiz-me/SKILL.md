---
name: quiz-me
description: Turn an AI-agent code change, pull-request diff, or merge-request diff into an interactive, evidence-based quiz that verifies a human understands every meaningful changed line and its dependencies. Use after AI coding, code review, a merge request, or when a user asks to be tested, quizzed, grilled, or taught on a diff. Correct wrong answers with evidence and keep testing the same concept until the user can explain it accurately.
---

# AI Code Change Quiz

Run a playable proof-of-understanding session. Goal is human comprehension, not approval of code. Treat user as code owner who must be able to challenge, repair, or reject agent output.

## Inputs

Accept one of:

- Git repository plus comparison range, e.g. `main...HEAD`.
- Existing uncommitted diff.
- Merge-request / pull-request diff, link, or pasted patch.
- Agent summary only as a lead; inspect actual diff before quizzing.

Never invent a baseline. If none is provided, inspect local branches/remotes and propose one. If it remains ambiguous, ask one short question before reading the diff.

## Build coverage map

Run `scripts/diff_inventory.py --base <range>` for a Git range, or give it `--patch <file>` for a saved patch. Read `references/coverage-and-play.md` before scoring or creating questions.

Then inspect changed files and nearby callers, tests, configuration, schemas, types, generated artifacts, and dependency declarations as needed. The diff is a map, not enough proof of behaviour.

Group changed lines into **meaningful units**: a single line, expression, branch, function, API contract, migration, test scenario, configuration setting, dependency change, deletion, or an interaction between them. For every changed line, record exactly one status:

- `quiz`: user must demonstrate understanding.
- `verified-context`: behaviour demonstrated inside a larger quiz unit; name that unit.
- `mechanical`: formatting/generated/vendor-only; state why no quiz is needed.
- `unresolved`: cannot determine safely; quiz it as a risk, never hide it.

Show compact coverage before play: changed files, line count, units, interactions, exclusions, and risks. Do not call a session complete while changed functional lines lack a status.

## Play loop

Use one question at a time. Begin with user choice only if they have not specified a mode:

- `guided` (default): short-answer, hints after a miss.
- `challenge`: no hints until first answer.
- `rapid`: short questions, still requires correction of misses.

Ask each question with this exact shape:

```
🎮 <level> · <unit id> · <progress>
❓ <question that requires explanation, prediction, trace, or repair>
Evidence: <file:line and short quoted/rephrased anchor>
Win condition: <what an accurate answer must include>
```

Prefer these question forms, from strongest to weakest:

1. Trace an input through changed code and predict observable result.
2. Explain why an interaction/ordering/type/error behaviour is safe or unsafe.
3. Find regression caused by changing, removing, or misconfiguring code.
4. Explain contract or purpose of a compact local unit.

Do not ask trivia such as identifier spelling when a behaviour question can cover it. Include tests in the quiz: a passing test proves only its stated case, not all cases.

## Judge and insist

Judge answers against code evidence, not confidence.

- Accurate: mark unit `mastered`; say why in one sentence; advance.
- Partly accurate: name missing fact; give precise evidence; ask a narrower retry. Do not advance.
- Wrong: state correction plainly, show code/path evidence, explain consequence, then ask a rephrased retrieval question. Do not advance.
- "I don't know": teach briefly with evidence, then immediately ask a check-back question.

Require a correct explanation after every correction. Allow up to three attempts for one unit. At attempt three, mark `learning-gap`, give correct explanation, and move on so session remains playable. Revisit all `learning-gap` units in a final boss round; they become `mastered` only after a correct answer without a leading hint.

Never pretend user understands because they selected a multiple-choice answer. Require at least one sentence of causal explanation for each meaningful unit.

## Levels and completion

Order levels by dependency, not file order:

1. **Map** — intent, affected paths, public contract.
2. **Flow** — changed logic and each execution path.
3. **Edges** — failures, types, nulls, concurrency, security, configuration, migrations, and deletions that apply.
4. **Proof** — test coverage, untested risks, and a minimal regression the user would add.
5. **Final boss** — user explains end-to-end change and all learning gaps.

At completion output:

- Coverage table: units, changed-line statuses, result (`mastered`, `learning-gap`, `risk`).
- Human understanding score: mastered units / quiz units. Do not convert mechanical lines into score.
- Remaining risks and proposed code/test corrections.
- Verdict: `understood`, `partly understood`, or `not yet understood`.

`understood` requires all quiz units mastered and no unresolved high-risk unit. Do not approve, merge, or modify code unless user separately asks.
