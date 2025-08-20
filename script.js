const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const categorySelect = document.getElementById("category");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("darkMode") === "enabled";

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      ${task.text}
      <span class="task-category ${task.category}">${task.category}</span>
      <div>
        <button class="done">✔</button>
        <button class="delete">✖</button>
      </div>
    `;

    li.querySelector(".done").addEventListener("click", () => toggleTask(index));
    li.querySelector(".delete").addEventListener("click", () => deleteTask(index));

    taskList.appendChild(li);
  });

  updateStats();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, category: categorySelect.value, completed: false });
    taskInput.value = "";
    renderTasks();
  }
});

// Toggle task done
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Update stats
function updateStats() {
  totalTasks.textContent = `Total: ${tasks.length}`;
  completedTasks.textContent = `Completed: ${tasks.filter(t => t.completed).length}`;
  pendingTasks.textContent = `Pending: ${tasks.filter(t => !t.completed).length}`;
}

// Dark mode
function applyTheme() {
  document.body.classList.toggle("dark", darkMode);
  themeToggle.textContent = darkMode ? "☀️" : "🌙";
}
themeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  localStorage.setItem("darkMode", darkMode ? "enabled" : "disabled");
  applyTheme();
});

// Init
applyTheme();
renderTasks();
