let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

// 🚀 Load on start
window.onload = function () {
  if (darkMode) document.body.classList.add("dark");

  // 🔔 Request notification permission
  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }

  displayTasks();

  // Check every minute
  setInterval(checkDueTasks, 60000);
};

// ➕ Add Task
function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("dueDate").value;

  if (text === "") {
    alert("Enter a task!");
    return;
  }

  tasks.push({
    text,
    date,
    completed: false,
    notified: false
  });

  saveAndRender();
  clearInputs();
}

// 📋 Display Tasks
function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-info">
        
        <input type="checkbox"
          ${task.completed ? "checked" : ""}
          onchange="toggleTask(${index})">

        <span class="${task.completed ? 'completed' : ''}">
          ${task.text}
          <small>${task.date ? `(Due: ${task.date})` : ""}</small>
        </span>

        <div class="task-actions">
          <button onclick="editTask(${index})">✏️</button>
          <button onclick="deleteTask(${index})">❌</button>
        </div>
      </div>
    `;

    list.appendChild(li);
  });
}

// ✅ Toggle Complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

// ❌ Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

// ✏️ Edit Task
function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    tasks[index].notified = false; // reset notification
    saveAndRender();
  }
}

// 🌙 Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  darkMode = !darkMode;
  localStorage.setItem("darkMode", darkMode);
}

// 💾 Save + Render
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// 🧹 Clear Inputs
function clearInputs() {
  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";
}

// 🔔 Show Notification
function showNotification(taskText) {
  if (Notification.permission === "granted") {
    new Notification("⏰ Task Reminder", {
      body: taskText,
    });
  }
}

// 🔔 Check Due Tasks
function checkDueTasks() {
  const today = new Date().toISOString().split("T")[0];

  tasks.forEach(task => {
    if (task.date && task.date <= today && !task.notified) {
      showNotification(task.text + " is due!");
      task.notified = true;
    }
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}