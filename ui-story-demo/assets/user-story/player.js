import { MAX_BYTES, newRun, parseStory, restoreRun, reviewLog } from "./story.js";

const $ = (id) => document.getElementById(id);
const extensionStorage = globalThis.chrome?.storage?.local;
const storageKey = "user-story-active-run-v1";
let run;
let story;
let saveQueue = Promise.resolve();

function showError(message) {
  $("error").textContent = message;
  $("error").hidden = !message;
}

function persist() {
  const snapshot = JSON.stringify(run);
  $("save-state").textContent = "Saving…";
  saveQueue = saveQueue.then(async () => {
    if (extensionStorage) await extensionStorage.set({ [storageKey]: JSON.parse(snapshot) });
    else localStorage.setItem(storageKey, snapshot);
    $("save-state").textContent = extensionStorage ? "Saved on this device" : "Preview · saved in this browser";
  }).catch(() => {
    $("save-state").textContent = "Not saved · export your log";
    showError("Local storage unavailable or full. Current run works in memory; export review log before closing.");
  });
  return saveQueue;
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function render() {
  const step = story.steps[run.index];
  const result = run.results[run.index];
  const counts = Object.fromEntries(["verified", "failed", "skipped", "pending"].map((status) => [status, run.results.filter((item) => item.status === status).length]));
  $("title").textContent = story.title;
  $("purpose").textContent = story.sections.purpose;
  $("step-counter").textContent = `STEP ${String(run.index + 1).padStart(2, "0")} / ${String(story.steps.length).padStart(2, "0")}`;
  $("step-title").textContent = step.title;
  $("step-status").textContent = result.status === "verified" ? "Manually verified" : result.status;
  $("step-status").className = `status-badge ${result.status}`;
  for (const field of ["intent", "action", "verify"]) $(field).textContent = step[field];
  $("screenshot").textContent = `Screenshot: ${step.screenshot.replace(/^`|`$/g, "")}`;
  $("note").value = result.note;
  $("progress").max = story.steps.length;
  $("progress").value = counts.verified;
  $("progress-text").textContent = `${counts.verified} of ${story.steps.length} steps manually verified · ${counts.failed} failed · ${counts.skipped} skipped`;
  $("previous").disabled = run.index === 0;
  $("next").disabled = run.index === story.steps.length - 1;
  $("run-summary").textContent = counts.pending ? `${counts.pending} step${counts.pending === 1 ? "" : "s"} still pending. Navigation never marks a step verified.` : counts.verified === story.steps.length ? "Run complete — all steps manually verified. Export your review log." : "Run reviewed — failures or skipped steps remain. Export your review log.";
  $("steps").replaceChildren(...story.steps.map((item, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.className = "step-link";
    if (index === run.index) button.setAttribute("aria-current", "step");
    const status = run.results[index].status;
    button.setAttribute("aria-label", `Step ${index + 1}: ${item.title}, ${status}`);
    const dot = document.createElement("span");
    dot.className = `step-dot ${status}`;
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = status === "verified" ? "✓" : status === "failed" ? "!" : status === "skipped" ? "–" : index + 1;
    const label = document.createElement("span");
    label.textContent = item.title;
    button.append(dot, label);
    button.addEventListener("click", () => go(index));
    li.append(button);
    return li;
  }));
  for (const [id, section] of Object.entries({ preconditions: "preconditions", safety: "safety boundary", automation: "automation", expected: "expected evidence", gaps: "known gaps" })) $(id).textContent = story.sections[section];
  $("cases").replaceChildren(...story.cases.map((item) => {
    const tr = document.createElement("tr");
    for (const text of [item.name, item.evidence, item.status]) {
      const td = document.createElement("td");
      td.textContent = text;
      tr.append(td);
    }
    return tr;
  }));
  $("player").hidden = false;
  $("main").setAttribute("aria-busy", "false");
}

function go(index) {
  run.index = index;
  render();
  persist();
  $("step-title").focus();
}

async function load(markdown, name) {
  // Validate before changing current run: a bad import never destroys progress.
  const candidate = newRun(markdown, name);
  run = candidate;
  story = parseStory(markdown);
  showError("");
  render();
  await persist();
}

async function sample() {
  const response = await fetch("./docs/review-stories/playground-ui-story.md");
  if (!response.ok) throw new Error("Sample could not load. Reload extension or import a story.");
  await load(await response.text(), "playground-ui-story.md");
}

$("sample").addEventListener("click", () => sample().catch((error) => showError(error.message)));
$("import").addEventListener("click", () => load($("markdown").value, "pasted-story.md").catch((error) => showError(error.message)));
$("file").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (file.size > MAX_BYTES) throw new Error("Story must be at most 500 KB.");
    await load(await file.text(), file.name);
  } catch (error) { showError(error.message); }
  event.target.value = "";
});
$("previous").addEventListener("click", () => go(Math.max(0, run.index - 1)));
$("next").addEventListener("click", () => go(Math.min(story.steps.length - 1, run.index + 1)));
$("note").addEventListener("input", () => {
  run.results[run.index].note = $("note").value;
  run.results[run.index].updatedAt = new Date().toISOString();
  persist();
});
for (const status of ["verified", "failed", "skipped", "pending"]) {
  $(status).addEventListener("click", () => {
    run.results[run.index].status = status;
    run.results[run.index].updatedAt = new Date().toISOString();
    render();
    persist();
  });
}
$("export").addEventListener("click", () => download("user-story-review.json", JSON.stringify(reviewLog(run), null, 2), "application/json"));
$("download-source").addEventListener("click", () => download("ui-story.md", run.markdown, "text/markdown;charset=utf-8"));

async function boot() {
  let recoveryMessage = "";
  try {
    const saved = extensionStorage ? (await extensionStorage.get(storageKey))[storageKey] : JSON.parse(localStorage.getItem(storageKey) || "null");
    if (saved) {
      run = restoreRun(saved);
      story = parseStory(run.markdown);
      render();
      $("save-state").textContent = extensionStorage ? "Restored from this device" : "Preview · restored in this browser";
      return;
    }
  } catch {
    recoveryMessage = "Previous run could not be restored. Sample loaded instead; import original Markdown to start again.";
  }
  await sample();
  if (recoveryMessage) showError(recoveryMessage);
}
boot().catch((error) => {
  showError(error.message);
  $("title").textContent = "Bring your first story.";
  $("purpose").textContent = "Import a skill-format Markdown journey from the sidebar.";
  $("main").setAttribute("aria-busy", "false");
  $("save-state").textContent = "No story loaded";
});
