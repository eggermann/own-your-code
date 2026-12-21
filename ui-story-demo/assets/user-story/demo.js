const $ = (id) => document.getElementById(id);
const key = "user-story-playground-v1";
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(saved)) tasks = saved.filter((task) => task && typeof task.title === "string" && typeof task.done === "boolean");
} catch { $("demo-message").textContent = "Saved sample data unavailable. Started with an empty board."; }

function persist() {
  try { localStorage.setItem(key, JSON.stringify(tasks)); }
  catch { $("demo-message").textContent = "Browser storage unavailable. Changes will last only in this tab."; }
}
function render() {
  const mode = ["#all", "#open", "#done"].includes(location.hash) ? location.hash : "#all";
  for (const link of document.querySelectorAll(".filter a")) {
    if (link.hash === mode) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const visible = tasks.map((task, index) => ({ ...task, index })).filter((task) => mode === "#all" || (mode === "#done" ? task.done : !task.done));
  $("tasks").replaceChildren(...visible.map((task) => {
    const li = document.createElement("li"); li.className = "task";
    const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.id = `task-${task.index}`; checkbox.checked = task.done;
    const label = document.createElement("label"); label.htmlFor = checkbox.id; label.textContent = task.title;
    checkbox.addEventListener("change", () => { tasks[task.index].done = checkbox.checked; persist(); render(); document.getElementById(checkbox.id)?.focus(); });
    li.append(checkbox, label); return li;
  }));
  $("empty").hidden = visible.length > 0;
  $("empty").textContent = tasks.length ? "No tasks in this view." : "No tasks yet. Start with one small idea.";
  $("task-summary").textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"} · ${tasks.filter((task) => task.done).length} done`;
}
$("task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = $("task").value.trim();
  $("task-error").hidden = !!title;
  $("task").setAttribute("aria-invalid", String(!title));
  if (!title) { $("task-error").textContent = "Give your task a name."; $("task").focus(); return; }
  tasks.push({ title, done: false }); persist(); $("task").value = ""; location.hash = "all"; render(); $("task").focus();
});
$("reset-demo").addEventListener("click", () => { tasks = []; persist(); location.hash = "all"; $("task-error").hidden = true; $("task").setAttribute("aria-invalid", "false"); $("demo-message").textContent = "Sample board reset."; render(); });
window.addEventListener("hashchange", render);
render();
