const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-bar button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function renderTasks() {
  taskList.innerHTML = "";
  let filtered = tasks.filter(t => {
    if (currentFilter === "all") return true;
    if (currentFilter === "completed") return t.completed;
    if (currentFilter === "pending") return !t.completed;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " completed" : "");
    li.innerHTML = `
      <span class="text">${task.text}</span>
      <div class="actions">
        <button class="completeBtn"><i class="ph ph-check-circle"></i></button>
        <button class="editBtn"><i class="ph ph-pencil"></i></button>
        <button class="deleteBtn"><i class="ph ph-trash"></i></button>
      </div>
    `;

    li.querySelector(".completeBtn").onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    };

    li.querySelector(".editBtn").onclick = () => {
      const newText = prompt("Edit task:", tasks[index].text);
      if (newText) {
        tasks[index].text = newText;
        saveTasks();
      }
    };

    li.querySelector(".deleteBtn").onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
    };

    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = "";
  saveTasks();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
