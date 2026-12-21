# A small win UI Story

## Purpose
Capture one small idea, finish it, and find it again. A four-step walkthrough of the bundled local task board.

## Preconditions
- Open the user-story player, then “Open sample playground” in a second tab.
- Use the bundled demo.html board, not a production task system.
- English UI. Start with any viewport at least 360 px wide.

## Safety Boundary
- Allowed: create and reset disposable tasks in this bundled sample board.
- All task changes stay in browser local storage. No backend or external messages.
- For other imported stories, read their safety boundary before acting. The player never executes instructions.

## Case Inventory
| Case | Expected evidence | Status |
| --- | --- | --- |
| Empty state | Reset board shows no tasks | uncovered |
| Validation | Blank task shows “Give your task a name.” | uncovered |
| Create task | New task appears unchecked | uncovered |
| Finish and filter | Done filter shows checked task; Open shows no tasks | uncovered |
| Reload persistence | Task stays checked after reload in Done view | uncovered |

## Journey
### 1. Begin with a clean board
- Intent: See the starting point and check helpful validation.
- Action: Open sample playground. Click “Reset sample board”, then “Add task” with an empty name.
- Verify: Board says “No tasks yet. Start with one small idea.” Error says “Give your task a name.” No task was created.
- Screenshot: `01-empty-and-validation.png`

### 2. Capture one small idea
- Intent: Turn an idea into a visible task.
- Action: Enter “Try a playable UI story” in New task. Click “Add task”.
- Verify: One unchecked task appears. Summary reads “1 task · 0 done”. Validation error disappears. URL ends in #all.
- Screenshot: `02-task-created.png`

### 3. Finish and find it
- Intent: Make completion visible and compare views.
- Action: Check “Try a playable UI story”. Click Open, then Done.
- Verify: Open view says “No tasks in this view.” Done view shows checked task. Summary reads “1 task · 1 done”. URL ends in #done.
- Screenshot: `03-task-done.png`

### 4. Return without losing your place
- Intent: Keep the result after a fresh page load.
- Action: Reload playground tab. Return to player, record observation, mark step verified, and export review .json.
- Verify: Checked task remains in Done view after reload. Export describes manually reported results; source case inventory remains separate from run results.
- Screenshot: `04-reloaded.png`

## Automation
- Spec: none. No browser testing framework exists in this new project.
- Run: guided playback; perform each action, then record observed evidence.
- Full gate: npm run check. This checks parser and package, not live UI assertions.

## Expected Evidence
- Named screenshots captured manually and stored outside the extension source.
- Exported user-story-review.json containing source Markdown, per-step results, notes, and timestamps.
- Source statuses start uncovered; exporting a run does not silently rewrite them.

## Known Gaps
- No automatic interaction, assertions, screenshot capture, or backend integration.
- Sample demonstrates the task board only. Extension review story covers importing and playback controls.
