type TaskStatus = "todo" | "in-progress" | "done";

interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

let nextTaskId = 1;
let tasks: Task[] = [];
let activeFilter: "all" | TaskStatus = "all";

function addTask(currentTasks: Task[], title: string, status: TaskStatus = "todo"): Task[] {
  const newTask: Task = {
    id: nextTaskId++,
    title: title.trim(),
    status,
  };
  return [...currentTasks, newTask];
}

function completeTask(currentTasks: Task[], id: number): Task[] {
  return currentTasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task
  );
}

function filterByStatus(currentTasks: Task[], status: TaskStatus): Task[] {
  return currentTasks.filter((task) => task.status === status);
}

function deleteTask(currentTasks: Task[], id: number): Task[] {
  return currentTasks.filter((task) => task.id !== id);
}

const form = document.getElementById("task-form") as HTMLFormElement | null;
const input = document.getElementById("task-input") as HTMLInputElement | null;
const statusSelect = document.getElementById("status-select") as HTMLSelectElement | null;
const taskList = document.getElementById("task-list") as HTMLUListElement | null;
const summaryEl = document.getElementById("summary") as HTMLParagraphElement | null;
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".filter-btn"));

function getVisibleTasks(): Task[] {
  if (activeFilter === "all") {
    return tasks;
  }
  return filterByStatus(tasks, activeFilter);
}

function renderSummary(): void {
  if (!summaryEl) return;
  const todoCount = filterByStatus(tasks, "todo").length;
  const inProgressCount = filterByStatus(tasks, "in-progress").length;
  const doneCount = filterByStatus(tasks, "done").length;
  summaryEl.textContent = `${todoCount} to do · ${inProgressCount} in progress · ${doneCount} done`;
}

function renderTasks(): void {
  renderSummary();
  if (!taskList) return;

  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = "";

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = "task-item";

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const badgeSpan = document.createElement("span");
    badgeSpan.className = "badge";
    badgeSpan.textContent = task.status;

    meta.append(titleSpan, badgeSpan);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    if (task.status !== "done") {
      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "action-btn";
      doneBtn.textContent = "✓ done";
      doneBtn.addEventListener("click", () => {
        tasks = completeTask(tasks, task.id);
        renderTasks();
      });
      actions.appendChild(doneBtn);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "action-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", `Delete ${task.title}`);
    deleteBtn.addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id);
      renderTasks();
    });
    actions.appendChild(deleteBtn);

    item.append(meta, actions);
    taskList.appendChild(item);
  }
}

form?.addEventListener("submit", (event: Event) => {
  event.preventDefault();
  if (!input) return;

  const trimmedTitle = input.value.trim();
  if (!trimmedTitle) return;

  const selectedStatus = (statusSelect?.value as TaskStatus | undefined) ?? "todo";
  tasks = addTask(tasks, trimmedTitle, selectedStatus);
  input.value = "";
  input.focus();
  renderTasks();
});

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    const filterValue = btn.dataset.filter as "all" | TaskStatus | undefined;
    if (!filterValue) return;

    activeFilter = filterValue;
    for (const otherBtn of filterButtons) {
      otherBtn.classList.toggle("active", otherBtn === btn);
    }
    renderTasks();
  });
}

// Seed initial sample tasks so the UI isn't empty on first load
tasks = addTask(tasks, "Design the Task model", "done");
tasks = addTask(tasks, "Write the typed operations", "in-progress");
tasks = addTask(tasks, "Build the UI (Part 2)", "todo");
renderTasks();