# user-story player UI Story

## Purpose
Replay a ui-story-demo control file as guided steps, retain an honest observation log, and export it for review. This is a Chrome extension with a dependency-free HTTP preview. Playback is guided: the reviewer performs actions; the extension does not operate another page.

## Preconditions
- Extension source: ui-story-demo/assets/user-story in the skills repository. No build or dependencies.
- Check: npm run check from extension directory.
- Preview: npm run preview, then http://127.0.0.1:5199/player.html in visible Chrome.
- Extension: load this directory unpacked in chrome://extensions after explicit installation confirmation; click user-story toolbar action.
- English UI; default desktop viewport. Use one player tab at a time.
- Sample file: docs/review-stories/playground-ui-story.md. Loading any story replaces the active run; export before switching.
- Use a separate local evidence directory outside the skill. Statuses below describe the original review on 2026-10-27. Its screenshots and exports are not bundled.

## Safety Boundary
- Allowed: read bundled Markdown, enter synthetic observations, export local files, create and reset disposable bundled demo tasks.
- No commands, links, selectors, scripts, or HTML from imported Markdown are executed.
- No host permissions, content scripts, backend writes, deployment, messages, commits, or pushes.
- Only storage permission. Do not expand ChatGPT file access to work around test tooling; pasted import works independently.
- Use an installed player if available. A preview run alone cannot verify Chrome installation.

## Case Inventory
| Case | Expected evidence | Status |
| --- | --- | --- |
| Preview entry and sample loading | Skill title, four ordered steps, pending count | demonstrated |
| Guided sample happy path | Board empty/validation/create/complete/reload screenshots and downloaded review JSON | demonstrated |
| Current step and note persistence in preview | Reload restores selected step, 4 verified results, and notes | demonstrated |
| Invalid pasted import | Required-section error; previous story and results preserved | demonstrated |
| Valid pasted import and markup safety | Imported HTML title appears as literal text; no dialog or injected image | demonstrated |
| Result alternatives | Failed, skipped, pending, verified change counts without falsely completing run | demonstrated |
| Navigation | Previous disabled at first; Next disabled at last; movement alone leaves status pending | demonstrated |
| Keyboard and semantics | Enter activates verified button; current step exposed by aria-current; inputs labelled | demonstrated |
| Coverage boundary | Source case statuses stay uncovered while exported per-step results report verified | demonstrated |
| Parser limits and corrupt saved run shape | npm run check exercises UTF-8 limit, sections, fields, numbering, restoration validation | automated only |
| File picker import | Real file selected and parsed | uncovered |
| Source Markdown download | Actual downloaded file matches source byte-for-byte | demonstrated |
| Chrome unpacked install and toolbar launch | User installed manually; toolbar menu opens extension-origin player | demonstrated |
| Chrome extension initial-run storage | Extension-origin reload restores pending sample and shows Restored from this device | demonstrated |
| Chrome extension edited-run storage | Edited notes, results and selected step persist on extension origin | uncovered |
| Storage denial or quota UI | Visible unsaved warning; in-memory run remains exportable | uncovered |
| Responsive layout at 390 px | Stacked sidebar, no clipped controls | uncovered |
| Authentication, loading APIs, permission dialogs, translations | No such app features implemented; English only | not applicable |

## Journey
### 1. Open a guided story
- Intent: Understand what will be played and how it is verified.
- Action: Open player.html in Chrome. Read guided mode, preconditions and safety boundary.
- Verify: A small win UI Story has four pending steps. Intent, Action, Verify and screenshot filename are visible. No automation claim.
- Screenshot: `01-player-entry.png`

### 2. Play the sample in a real UI
- Intent: Follow actual observable behavior rather than a narrated placeholder.
- Action: Open sample playground. Follow all four steps of playground-ui-story.md, returning to player to write observations and mark verified after each step.
- Verify: Empty state and validation, unchecked task, Open filter empty, Done checked task, reload retains task. Player ends 4/4 manually verified.
- Screenshot: `01-empty-and-validation.png`, `02-task-created.png`, `03-open-filter.png`, `03-task-done.png`, `04-reloaded.png`

### 3. Keep and export the observation trail
- Intent: Preserve results across reload and hand off reviewable evidence.
- Action: Reload player at step four. Export review .json. Save story .md.
- Verify: Current step, notes and 4/4 verified results restore. Actual JSON download includes mode guided-human-reported, original Markdown, summary and separate source cases. Compare Markdown download byte-for-byte when available.
- Screenshot: `05-player-complete.png`

### 4. Handle uncertain and failed results honestly
- Intent: Keep failures and skipped work visible.
- Action: On last step, select Report failure, Skip step, Clear result, then activate Mark verified with Enter. These are deliberate state-control checks, not a failure in the task board.
- Verify: Counts show 1 failed, then 1 skipped, then 1 pending; only verified restores 4/4. Notes remain.
- Screenshot: `09-result-controls.png`

### 5. Reject incomplete stories safely
- Intent: Avoid losing the current review through a bad import.
- Action: Expand Import your story. Paste a title and Purpose only; choose Load pasted story.
- Verify: Missing Preconditions error appears. Previous story, observations and results remain loaded.
- Screenshot: `06-invalid-import.png`

### 6. Import text without executing it
- Intent: Load an ordinary skill control file while treating it as data.
- Action: Paste entire sample with title changed to the literal text <img src=x onerror=alert(1)> UI Story. Load pasted story. Export old log before this action. Restore sample when done.
- Verify: Literal markup appears as heading text; new run starts pending, no injected image or dialog. Malformed stories remain rejected.
- Screenshot: `07-safe-pasted-import.png`

### 7. Verify the installed extension boundary
- Intent: Confirm that Chrome, not just the preview, runs the extension.
- Action: After installation confirmation, load unpacked directory in Chrome. Click user-story toolbar action. Record a synthetic note, mark step verified, reload extension player.
- Verify: Manifest has storage permission only. Toolbar opens chrome-extension origin; selected step and note restore from chrome.storage.local. Opening bundled playground stays on same extension origin.
- Screenshot: `10-extension-installed.png`

## Automation
- Spec: none; this new workspace had no existing browser-test framework. No browser-test dependency added.
- Run: npm run check (10 parser, restoration, export, manifest and JavaScript syntax checks).
- Full gate: same command. Live browser review is separate and does not become regression coverage automatically.
- Replayer: Codex computer control follows this file and records visible assertions/screenshots. The extension itself never runs a browser automation suite.

## Expected Evidence
- 01-player-entry.png and named sample/validation/import screenshots.
- playground-review.json copied from actual Chrome download: four verified sample steps, no failures/skips/pending, source cases unchanged.
- VERIFICATION.md records gaps, mutation state, and browser-tool limits.
- Preview URL remains open for continuation. Installed extension evidence only after genuine installation/launch.

## Known Gaps
- Chrome file-chooser automation failed because ChatGPT extension lacks file URL access. No permission changed. Pasted import demonstrated; native file branch remains unverified.
- Viewport override reported success but DOM width stayed 1534 px. Screenshot 08-viewport-attempt.png is desktop evidence, not mobile validation.
- Chrome download-event wait timed out, but native download history and actual downloaded JSON proved export succeeded.
- The original review verified toolbar launch and initial restoration after manual installation. Edited notes and results were tested in preview only.
- No automatic screenshots/assertions/interactions, JSON run import, multi-story history, cross-tab synchronization, localization, backend, or permission prompts.
- Source table parser supports simple three-column Markdown tables; escaped pipes/complex Markdown are not supported.
