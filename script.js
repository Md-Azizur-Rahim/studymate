
// =====================================
// STUDYMATE - TASK MANAGEMENT SYSTEM
// =====================================

// 1. Select HTML Elements

const taskForm = document.getElementById("taskForm");

const taskTitle = document.getElementById("taskTitle");
const taskSubject = document.getElementById("taskSubject");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");

const editTaskId = document.getElementById("editTaskId");
const formHeading = document.getElementById("formHeading");
const submitButton = document.getElementById("submitButton");
const cancelEdit = document.getElementById("cancelEdit");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const overdueTasks = document.getElementById("overdueTasks");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const taskCount = document.getElementById("taskCount");
const todayDate = document.getElementById("todayDate");


// 2. Application State

let tasks = [];

const STORAGE_KEY = "studymate_tasks";


// 3. Date Helpers

function getToday() {

    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function displayDate() {

    todayDate.textContent = new Date().toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}


// 4. LocalStorage Functions

function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

        return true;

    } catch (error) {

        console.error("Unable to save tasks:", error);

        alert("Unable to save data in this browser.");

        return false;
    }
}

function loadTasks() {

    try {

        const savedTasks = localStorage.getItem(STORAGE_KEY);

        if (!savedTasks) {
            tasks = [];
            return;
        }

        const parsedTasks = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
            tasks = [];
            return;
        }

        tasks = parsedTasks.filter(task =>
            task &&
            typeof task.id === "string" &&
            typeof task.title === "string" &&
            typeof task.subject === "string" &&
            typeof task.date === "string" &&
            ["Low", "Medium", "High"].includes(task.priority) &&
            typeof task.completed === "boolean"
        );

    } catch (error) {

        console.error("Unable to load tasks:", error);

        tasks = [];
    }
}


// 5. Add New Task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const subject = taskSubject.value.trim();
    const date = taskDate.value;
    const priority = taskPriority.value;

    // Validation

    if (!title || !subject || !date) {

        alert("Please fill in all required fields.");

        return;
    }

    if (date < getToday()) {

        alert("Please select today or a future deadline.");

        return;
    }

    // Check edit or add

    const currentId = editTaskId.value;

    if (currentId) {

        updateTask(
            currentId,
            title,
            subject,
            date,
            priority
        );

    } else {

        const newTask = {

            id: createTaskId(),

            title: title,

            subject: subject,

            date: date,

            priority: priority,

            completed: false,

            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);

        saveTasks();

        renderTasks();
    }

    resetForm();

});


// Create unique task ID

function createTaskId() {

    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return Date.now().toString() +
        Math.random().toString(16).slice(2);
}


// 6. Update Task

function updateTask(id, title, subject, date, priority) {

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return;
    }

    tasks[taskIndex].title = title;
    tasks[taskIndex].subject = subject;
    tasks[taskIndex].date = date;
    tasks[taskIndex].priority = priority;

    if (saveTasks()) {
        renderTasks();
    }
}


// 7. Edit Task

function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) {
        return;
    }

    taskTitle.value = task.title;
    taskSubject.value = task.subject;
    taskDate.value = task.date;
    taskPriority.value = task.priority;

    editTaskId.value = task.id;

    formHeading.textContent = "Edit Study Task";

    submitButton.textContent = "Update Task";

    cancelEdit.classList.remove("hidden");

    taskForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// 8. Reset Form

function resetForm() {

    taskForm.reset();

    editTaskId.value = "";

    formHeading.textContent = "Add New Task";

    submitButton.textContent = "+ Add Task";

    cancelEdit.classList.add("hidden");
}

cancelEdit.addEventListener("click", resetForm);


// 9. Delete Task

function deleteTask(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }

    const previousTasks = tasks;

    tasks = tasks.filter(task => task.id !== id);

    if (saveTasks()) {

        if (editTaskId.value === id) {
            resetForm();
        }

        renderTasks();

    } else {

        tasks = previousTasks;
    }
}


// 10. Mark Task Complete / Pending

function toggleTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    if (saveTasks()) {
        renderTasks();
    }
}


// 11. Dashboard Statistics

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const overdue = tasks.filter(
        task => !task.completed && task.date < getToday()
    ).length;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    overdueTasks.textContent = overdue;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressText.textContent = percentage + "%";

    progressBar.style.width = percentage + "%";
}


// 12. Search and Filter

function getFilteredTasks() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const status = filterStatus.value;

    const priority = filterPriority.value;

    return tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(searchText) ||
            task.subject.toLowerCase().includes(searchText);

        const matchesStatus =
            status === "All" ||
            (status === "Completed" && task.completed) ||
            (status === "Pending" && !task.completed);

        const matchesPriority =
            priority === "All" ||
            task.priority === priority;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
        );

    }).sort((a, b) => {

        // Newest tasks first

        return b.createdAt.localeCompare(a.createdAt);
    });
}


// 13. Render Task List

function renderTasks() {

    const filteredTasks = getFilteredTasks();

    taskList.replaceChildren();

    taskCount.textContent =
        `${filteredTasks.length} tasks`;

    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent = tasks.length === 0
            ? "No tasks added yet. Create your first study task!"
            : "No matching tasks found.";

        taskList.appendChild(emptyMessage);

    } else {

        filteredTasks.forEach(task => {

            const card = document.createElement("article");

            card.className = "task-item";

            if (task.completed) {
                card.classList.add("completed");
            }

            const info = document.createElement("div");

            info.className = "task-info";

            const title = document.createElement("h3");

            title.textContent = task.title;

            const subject = document.createElement("p");

            subject.textContent = `Subject: ${task.subject}`;

            const deadline = document.createElement("p");

            deadline.textContent = `Deadline: ${task.date}`;

            const isOverdue =
                !task.completed && task.date < getToday();

            if (isOverdue) {
                deadline.classList.add("overdue");
                deadline.textContent += " (Overdue)";
            }

            const badges = document.createElement("div");

            badges.className = "task-badges";

            const priorityBadge = document.createElement("span");

            priorityBadge.className =
                `badge priority-${task.priority.toLowerCase()}`;

            priorityBadge.textContent = task.priority + " Priority";

            const statusBadge = document.createElement("span");

            statusBadge.className = task.completed
                ? "badge status-completed"
                : "badge status-pending";

            statusBadge.textContent = task.completed
                ? "Completed"
                : "Pending";

            badges.append(priorityBadge, statusBadge);

            info.append(title, subject, deadline, badges);

            const actions = document.createElement("div");

            actions.className = "task-actions";

            const completeButton = document.createElement("button");

            completeButton.className = "action-btn complete-btn";

            completeButton.textContent = task.completed
                ? "Undo"
                : "Complete";

            completeButton.addEventListener("click", () => {
                toggleTask(task.id);
            });

            const editButton = document.createElement("button");

            editButton.className = "action-btn";

            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {
                editTask(task.id);
            });

            const deleteButton = document.createElement("button");

            deleteButton.className = "action-btn delete-btn";

            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteTask(task.id);
            });

            actions.append(
                completeButton,
                editButton,
                deleteButton
            );

            card.append(info, actions);

            taskList.appendChild(card);
        });
    }

    updateDashboard();
}


// 14. Search and Filter Events

searchInput.addEventListener("input", renderTasks);

filterStatus.addEventListener("change", renderTasks);

filterPriority.addEventListener("change", renderTasks);


// 15. Initialize Application

function initializeApp() {

    displayDate();

    loadTasks();

    renderTasks();
}

initializeApp();
