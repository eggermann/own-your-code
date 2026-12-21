---
name: ui-story-demo
description: Turn requests such as "tell me the implementation as a story through the UI" into a visible browser walkthrough, a repeatable repository-local journey control file, and browser acceptance coverage when the project already supports it. Use for implementation demos, UI user journeys, visual review evidence, or replayable browser stories. Do not use for purely textual code explanations or production-data mutation workflows.
---

# UI Story Demo

Show what is genuinely implemented by replaying it as a user journey in the real UI. Leave behind one durable control
file that another Codex run can replay without reconstructing the story from chat history.

## Default Outcome

When the user asks to see an implementation as a story through the UI:

1. Discover the feature boundary from the current request, branch diff, MR description, routes, translations, state,
   and existing tests.
2. Create or update one repository-local control file.
3. Reuse the project's browser-test framework to create or update an executable journey when one already exists.
4. Replay the journey visibly in the browser.
5. Report covered cases, uncovered cases, failures, screenshots, checks, and mutation status.

The trigger authorizes creation or update of the control file and non-production journey test in the current repository.
It does not authorize commits, pushes, dependency installation, backend writes, deployment, or external communication.
Honor stricter repository approval rules before commands or file operations.

## Discover the Story

Read repository instructions and project learnings first. Then inspect only the context needed to understand the feature:

- current diff or MR description;
- route and navigation registration;
- visible translated copy;
- state encoded in URLs, forms, stores, or queries;
- existing unit, component, and browser tests;
- explicit placeholder, loading, empty, error, permission, and pending states.

Infer a narrow feature name when context is clear. Ask one concise question only when different interpretations would
produce materially different journeys.

Do not equate "all cases" with every theoretical input. Build an explicit case inventory from observable implemented
behavior. Mark each case as demonstrated, automated only, not applicable, or uncovered.

## Control File

Prefer an existing repository convention. Otherwise use:

```text
docs/review-stories/<feature-slug>-ui-story.md
```

If the file already exists, replay and update it. Do not create a second competing story.

Write the control file in this structure:

```md
# <Feature> UI Story

## Purpose
<User outcome and implementation boundary>

## Preconditions
- <Start command, config, fixtures, authentication, viewport, locale>

## Safety Boundary
- <Allowed reads/mocks>
- <Forbidden writes or external effects>

## Case Inventory
| Case | Expected evidence | Status |
| --- | --- | --- |
| Happy path | ... | demonstrated |

## Journey
### 1. <User-intent title>
- Intent: ...
- Action: ...
- Verify: visible result, URL, selected state, accessibility relationship
- Screenshot: `01-<name>.png`

## Automation
- Spec: `<browser-test-path>`
- Run: `<focused command>`
- Full gate: `<repository command>`

## Expected Evidence
- <Screenshots, report, URLs, state>

## Known Gaps
- <Unimplemented or unverified behavior>
```

Keep the story at user altitude. Mention implementation details only when they explain durable state, safety, or a
meaningful boundary.

## Case Selection

Cover applicable behavior from these groups:

- entry point and navigation hierarchy;
- primary happy path;
- alternate branches or modes;
- URL, reload, back/forward, or persisted-state behavior;
- default and invalid-value fallback;
- empty, loading, pending, error, unavailable, and permission states;
- translated visible and accessible labels;
- keyboard or semantic accessibility relationships;
- relevant responsive state;
- boundary to explicitly unimplemented follow-up work.

Do not invent cases absent from requirements or implementation. Do not make a placeholder look complete.

## Optional Chrome player

When the user requests the `user-story` extension, use the installed player with the target project's story.
The bundled [player guide](assets/user-story/QUICKSTART.md) describes setup and import. Keep the eight English
section headings and the step labels above, use consecutive numbers starting at 1, and use a simple three-column
case table without embedded pipes. The narrative can be in the user's language.

Reuse an existing matching run when possible. Before replacing a run with results or notes, export it locally.
Import the Markdown file or paste its text via “Import your story”. Check the loaded title and step count.
Perform the actions in the actual app, record observations and screenshot paths in the player, and export the
review JSON. The player records manual results. It does not drive the app or verify outcomes. If the player
is unavailable, report the gap and leave the importable story alongside the live walkthrough evidence.

## Executable Journey

If the repository already uses Playwright or an equivalent browser framework, create or update one focused spec:

```text
e2e/<feature-slug>-user-journey.spec.ts
```

Use the project's naming and fixture conventions when they differ. Structure the spec with `test.step()` so the report
reads in the same order as the control file.

Prefer semantic locators, visible assertions, exact URL checks, and accessibility state. Capture screenshots through
the test runner's output-path API so parallel runs do not overwrite each other or pollute tracked source directories.

Reuse existing helpers. Do not add a dependency merely to produce the journey. If no browser framework exists, create
the control file and perform the live walkthrough; offer automation as a follow-up.

## Live Browser Replay

When the request asks to see the implementation, make the browser visible. Start the application through its documented
local command after satisfying repository approval rules.

For each journey step:

1. State the user intent briefly.
2. Perform one coherent UI action.
3. Verify the visible result and current URL or selected state.
4. Capture the named screenshot.
5. Record a failure immediately instead of narrating success.

Use the real implementation. Mock only infrastructure required to load deterministic non-production UI states. Label
mocked data and never claim it proves backend integration. Do not mutate backend data unless the user explicitly asks
and authorizes it.

Leave the final useful browser state open for the user. Stop background preview processes only when the browser result
does not need them anymore.

## Verification and Report

Run the focused journey and the repository's normal relevant gate. Inspect screenshots visually; passing assertions do
not prove layout quality.

Report concisely:

- control file and executable spec paths;
- the UI story in user language;
- demonstrated, automated-only, and uncovered cases;
- checks and screenshot locations;
- backend/external mutations performed, normally none;
- commit and push status;
- next safe action.

Never claim complete coverage without showing the case inventory and its remaining gaps.
