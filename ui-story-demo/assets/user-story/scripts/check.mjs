import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { MAX_BYTES, parseStory, newRun, restoreRun, reviewLog } from "../story.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sample = readFileSync(resolve(root, "docs/review-stories/playground-ui-story.md"), "utf8");
let count = 0;
function check(name, action) { action(); count += 1; process.stdout.write(`✓ ${name}\n`); }

check("Skill-format sample: four complete steps, five source cases", () => {
  const story = parseStory(sample);
  assert.equal(story.title, "A small win UI Story");
  assert.equal(story.steps.length, 4);
  assert.equal(story.cases.length, 5);
  assert.match(story.steps[3].screenshot, /04-reloaded/);
});
check("CRLF files and multiline instructions", () => {
  const story = parseStory(sample.replace("- Verify: Board", "  Continue on this line.\n- Verify: Board").replaceAll("\n", "\r\n"));
  assert.match(story.steps[0].action, /Continue on this line/);
});
check("Missing title, safety boundary, fields, and duplicate sections rejected", () => {
  assert.throws(() => parseStory(sample.replace(/^# .+\n/, "")), /title/);
  assert.throws(() => parseStory(sample.replace("## Safety Boundary", "## Other")), /Safety Boundary/);
  assert.throws(() => parseStory(sample.replace(/- Screenshot: `01.+\n/, "")), /Screenshot/);
  assert.throws(() => parseStory(`${sample}\n## Purpose\nDuplicate`), /Duplicate section/);
});
check("Invalid numbering and missing case inventory rejected", () => {
  assert.throws(() => parseStory(sample.replace("### 2.", "### 8.")), /consecutively/);
  assert.throws(() => parseStory(sample.replace(/\| Empty state[\s\S]*?\n\n## Journey/, "\n## Journey")), /table/);
});
check("UTF-8 byte limit enforced", () => {
  assert.throws(() => parseStory("a".repeat(MAX_BYTES + 1)), /500 KB/);
  assert.throws(() => parseStory("€".repeat(170000)), /500 KB/);
});
check("Imported markup stays text data", () => {
  const story = parseStory(sample.replace("# A small win UI Story", "# <img src=x onerror=alert(1)>"));
  assert.equal(story.title, "<img src=x onerror=alert(1)>");
});
check("Run restoration preserves notes and clamps invalid cursor", () => {
  const run = newRun(sample, "sample.md");
  run.results[1] = { status: "failed", note: "Observed missing task", updatedAt: "2026-10-27T17:00:00Z" };
  assert.equal(restoreRun({ ...run, index: 999 }).index, 3);
  assert.equal(restoreRun({ ...run, index: -3 }).index, 0);
  assert.equal(restoreRun(JSON.parse(JSON.stringify(run))).results[1].note, "Observed missing task");
  assert.throws(() => restoreRun({ ...run, results: [] }), /unsupported/);
  assert.throws(() => restoreRun({ ...run, version: 99 }), /unsupported/);
});
check("Export distinguishes manual run status from source case claims", () => {
  const run = newRun(sample, "sample.md");
  run.results[0].status = "verified";
  run.results[1].status = "failed";
  run.results[2].status = "skipped";
  const report = reviewLog(run);
  assert.deepEqual(report.summary, { pending: 1, verified: 1, failed: 1, skipped: 1 });
  assert.equal(report.mode, "guided-human-reported");
  assert.ok(report.sourceCaseInventory.every((item) => item.status === "uncovered"));
  assert.equal(report.markdown, sample);
});
check("Manifest paths exist; no host permissions or content scripts", () => {
  const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual(manifest.permissions, ["storage"]);
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.content_scripts, undefined);
  for (const file of [manifest.background.service_worker, manifest.options_page]) assert.ok(existsSync(resolve(root, file)));
});
check("All shipped JavaScript parses", () => {
  for (const file of readdirSync(root).filter((name) => name.endsWith(".js"))) execFileSync(process.execPath, ["--check", resolve(root, file)]);
});
process.stdout.write(`${count} checks passed. Live UI review remains separate.\n`);
