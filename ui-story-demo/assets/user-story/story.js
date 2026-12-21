// A deliberately small, text-only reader for the ui-story-demo control format.
// Story text is data. Nothing here executes commands, HTML, or instructions.
export const MAX_BYTES = 500_000;
const requiredSections = ["Purpose", "Preconditions", "Safety Boundary", "Case Inventory", "Journey", "Automation", "Expected Evidence", "Known Gaps"];

export function parseStory(markdown) {
  if (typeof markdown !== "string" || new TextEncoder().encode(markdown).length > MAX_BYTES) {
    throw new Error("Story must be UTF-8 text, at most 500 KB.");
  }
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const title = lines.find((line) => /^#\s+\S/.test(line))?.replace(/^#\s+/, "").trim();
  if (!title) throw new Error("Add a title: # Feature UI Story.");
  const sections = {};
  let section = null;
  let fenced = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; }
    const heading = !fenced && line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      section = heading[1].toLowerCase();
      if (Object.hasOwn(sections, section)) throw new Error(`Duplicate section: ${heading[1]}.`);
      sections[section] = [];
    } else if (section) {
      sections[section].push(line);
    }
  }
  for (const name of requiredSections) {
    if (!sections[name.toLowerCase()]?.join("\n").trim()) throw new Error(`Missing or empty section: ## ${name}.`);
  }
  const steps = [];
  let step = null;
  let field = null;
  fenced = false;
  for (const line of sections.journey) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; }
    const heading = !fenced && line.match(/^###\s+(\d+)\.\s+(.+?)\s*$/);
    if (heading) {
      if (Number(heading[1]) !== steps.length + 1) throw new Error("Number journey steps consecutively, starting at 1.");
      step = { title: heading[2], intent: "", action: "", verify: "", screenshot: "" };
      steps.push(step);
      field = null;
      continue;
    }
    const entry = !fenced && line.match(/^\s*-\s+(Intent|Action|Verify|Screenshot):\s*(.*)$/i);
    if (entry && step) {
      field = entry[1].toLowerCase();
      if (step[field]) throw new Error(`Duplicate ${entry[1]} in step ${steps.length}.`);
      step[field] = entry[2];
    } else if (step && field && line.trim()) {
      step[field] += `\n${line.trim()}`;
    }
  }
  if (!steps.length || steps.length > 100) throw new Error("Journey needs between 1 and 100 numbered ### steps.");
  for (const [index, item] of steps.entries()) {
    for (const name of ["intent", "action", "verify", "screenshot"]) {
      if (!item[name].trim()) throw new Error(`Step ${index + 1} needs - ${name[0].toUpperCase() + name.slice(1)}:.`);
    }
  }
  const rows = sections["case inventory"].filter((line) => /^\s*\|/.test(line)).map((line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
  const cases = rows.slice(2).filter((row) => row.length >= 3 && row[0]).map(([name, evidence, status]) => ({ name, evidence, status }));
  if (!cases.length) throw new Error("Case Inventory needs a Markdown table with Case | Expected evidence | Status and at least one case.");
  return { title, steps, cases, sections: Object.fromEntries(Object.entries(sections).map(([key, value]) => [key, value.join("\n").trim()])) };
}

export function newRun(markdown, sourceName) {
  const story = parseStory(markdown);
  return { version: 1, markdown, sourceName, startedAt: new Date().toISOString(), index: 0, results: story.steps.map(() => ({ status: "pending", note: "", updatedAt: null })) };
}

export function restoreRun(saved) {
  const story = parseStory(saved?.markdown);
  const statuses = ["pending", "verified", "failed", "skipped"];
  if (saved.version !== 1 || !Array.isArray(saved.results) || saved.results.length !== story.steps.length || saved.results.some((result) => !result || !statuses.includes(result.status) || typeof result.note !== "string")) {
    throw new Error("Saved run has an unsupported format.");
  }
  return { ...saved, index: Math.min(story.steps.length - 1, Math.max(0, Number.isInteger(saved.index) ? saved.index : 0)) };
}

export function reviewLog(run) {
  const story = parseStory(run.markdown);
  return {
    format: "user-story-review-v1", title: story.title, sourceName: run.sourceName,
    startedAt: run.startedAt, exportedAt: new Date().toISOString(), mode: "guided-human-reported",
    summary: Object.fromEntries(["pending", "verified", "failed", "skipped"].map((status) => [status, run.results.filter((result) => result.status === status).length])),
    notice: "Statuses and notes are manually reported. No automatic assertions, screenshots, or backend verification were performed by this extension.",
    sourceCaseInventory: story.cases,
    steps: story.steps.map((step, index) => ({ number: index + 1, ...step, ...run.results[index] })),
    markdown: run.markdown
  };
}
