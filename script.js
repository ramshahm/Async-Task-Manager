/***********************
 * Async Smart Task Manager
 * Pure JavaScript Project
 ************************/

/* ===== DOM ELEMENTS ===== */
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const loadingText = document.getElementById("loading");

/* ===== GLOBAL STATE ===== */
let tasks = [];

/* ===== FAKE SERVER (PROMISE) ===== */
function fetchTasksFromServer() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const data = JSON.parse(localStorage.getItem("tasks")) || [];
                resolve(data);
            } catch (error) {
                reject("Failed to fetch tasks");
            }
        }, 1500);
    });
}

/* ===== LOAD TASKS (ASYNC/AWAIT) ===== */
async function loadTasks() {
    try {
        loadingText.style.display = "block";
        tasks = await fetchTasksFromServer();
        renderTasks();
    } catch (error) {
        alert(error);
    } finally {
        loadingText.style.display = "none";
    }
}

/* ===== RENDER TASKS ===== */
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="editTask(${index})">✏</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    // Save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ===== ADD TASK ===== */
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
});

/* ===== TOGGLE COMPLETE ===== */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

/* ===== DELETE TASK ===== */
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

/* ===== EDIT TASK ===== */
function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        renderTasks();
    }
}

/* ===== START APPLICATION ===== */
loadTasks();
