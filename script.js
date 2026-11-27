
// =============================================
// STUDYMATE - TASK MANAGEMENT + FOCUS SPRINT
// =============================================


// 1. SELECT HTML ELEMENTS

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


// Focus Sprint Elements

const focusTaskSelect = document.getElementById("focusTask");
const focusClock = document.getElementById("focusClock");

const startFocusButton = document.getElementById("startFocus");
const pauseFocusButton = document.getElementById("pauseFocus");
const resetFocusButton = document.getElementById("resetFocus");

const focusStatus = document.getElementById("focusStatus");

const todaySessionsElement = document.getElementById("todaySessions");
const todayFocusMinutesElement = document.getElementById("todayFocusMinutes");


// Validate required HTML elements

const requiredElements = {
    taskForm, taskTitle, taskSubject, taskDate, taskPriority,
    editTaskId, formHeading, submitButton, cancelEdit, taskList,
    totalTasks, completedTasks, pendingTasks, overdueTasks,
    searchInput, filterStatus, filterPriority, progressBar,
    progressText, taskCount, todayDate, focusTaskSelect,
    focusClock, startFocusButton, pauseFocusButton, resetFocusButton,
    focusStatus, todaySessionsElement, todayFocusMinutesElement
};

const missingElements = Object.entries(requiredElements)
    .filter(([, element]) => !element)
    .map(([name]) => name);

if (missingElements.length > 0) {
    throw new Error(
        "StudyMate HTML is missing required element(s): " +
        missingElements.join(", ")
    );
}


// 2. APPLICATION STATE

let tasks = [];

const STORAGE_KEY = "studymate_tasks";


// Focus Sprint State

const FOCUS_STORAGE_KEY = "studymate_focus_sessions";

const FOCUS_DURATION_MINUTES = 25;

const FOCUS_DURATION_SECONDS = FOCUS_DURATION_MINUTES * 60;

let focusSessions = [];

let focusRemainingSeconds = FOCUS_DURATION_SECONDS;

let focusInterval = null;

let focusEndTime = null;


// 3. GENERAL HELPER FUNCTIONS

function getToday() {

    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function createTaskId() {

    if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}


function displayDate() {

    todayDate.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}


// 4. TASK LOCALSTORAGE FUNCTIONS

function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

        return true;

    } catch (error) {

        console.error("Unable to save tasks:", error);

        alert("Unable to save task data in this browser.");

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

        tasks = parsedTasks
            .filter(task =>
                task &&
                typeof task.id === "string" &&
                typeof task.title === "string" &&
                typeof task.subject === "string" &&
                typeof task.date === "string" &&
                ["Low", "Medium", "High"].includes(task.priority) &&
                typeof task.completed === "boolean"
            )
            .map(task => ({
                ...task,
                createdAt: typeof task.createdAt === "string"
                    ? task.createdAt
                    : new Date().toISOString()
            }));

    } catch (error) {

        console.error("Unable to load tasks:", error);

        tasks = [];
    }
}


// 5. ADD AND UPDATE TASKS

function updateTask(id, title, subject, date, priority) {

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return;
    }

    const previousTasks = [...tasks];

    tasks[index] = {
        ...tasks[index],
        title,
        subject,
        date,
        priority
    };

    if (saveTasks()) {

        renderTasks();

    } else {

        tasks = previousTasks;
    }
}


taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const subject = taskSubject.value.trim();
    const date = taskDate.value;
    const priority = taskPriority.value;

    if (!title || !subject || !date) {

        alert("Please fill in all required fields.");

        return;
    }

    // Past deadlines are allowed for overdue tasks.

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

            title,
            subject,
            date,
            priority,

            completed: false,

            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);

        if (saveTasks()) {

            renderTasks();

        } else {

            tasks = tasks.filter(task => task.id !== newTask.id);
        }
    }

    resetForm();

});


// 6. EDIT AND RESET TASK FORM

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


function resetForm() {

    taskForm.reset();

    editTaskId.value = "";

    formHeading.textContent = "Add New Task";

    submitButton.textContent = "+ Add Task";

    cancelEdit.classList.add("hidden");
}


cancelEdit.addEventListener("click", resetForm);


// 7. DELETE AND COMPLETE TASKS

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


function toggleTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) {
        return;
    }

    const previousCompleted = task.completed;

    task.completed = !task.completed;

    if (saveTasks()) {

        renderTasks();

    } else {

        task.completed = previousCompleted;
    }
}


// 8. DASHBOARD STATISTICS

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

    const progressTrack = document.getElementById("progressTrack");

    if (progressTrack) {
        progressTrack.setAttribute(
            "aria-valuenow",
            String(percentage)
        );
    }
}


// 9. SEARCH AND FILTER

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

    }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}


// 10. RENDER TASK LIST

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

            completeButton.type = "button";

            completeButton.className = "action-btn complete-btn";

            completeButton.textContent = task.completed
                ? "Undo"
                : "Complete";

            completeButton.addEventListener("click", () => {
                toggleTask(task.id);
            });

            const editButton = document.createElement("button");

            editButton.type = "button";

            editButton.className = "action-btn";

            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {
                editTask(task.id);
            });

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";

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

    renderFocusTaskOptions();

    updateDashboard();
}


// 11. SEARCH AND FILTER EVENTS

searchInput.addEventListener("input", renderTasks);

filterStatus.addEventListener("change", renderTasks);

filterPriority.addEventListener("change", renderTasks);


// =============================================
// 12. FOCUS SPRINT SYSTEM
// =============================================


// Load Focus Sessions

function loadFocusSessions() {

    try {

        const saved = localStorage.getItem(FOCUS_STORAGE_KEY);

        const parsed = saved ? JSON.parse(saved) : [];

        focusSessions = Array.isArray(parsed)
            ? parsed.filter(session =>
                session &&
                typeof session.id === "string" &&
                typeof session.dateKey === "string" &&
                Number.isFinite(session.durationMinutes)
            )
            : [];

    } catch (error) {

        console.error("Focus session loading error:", error);

        focusSessions = [];
    }
}


// Save Focus Sessions

function saveFocusSessions() {

    try {

        localStorage.setItem(
            FOCUS_STORAGE_KEY,
            JSON.stringify(focusSessions)
        );

        return true;

    } catch (error) {

        console.error("Focus session saving error:", error);

        return false;
    }
}


// Render Focus Task Dropdown

function renderFocusTaskOptions() {

    const selectedTaskId = focusTaskSelect.value;

    focusTaskSelect.replaceChildren(
        new Option("Independent Study", "")
    );

    tasks
        .filter(task => !task.completed)
        .forEach(task => {

            const option = new Option(
                `${task.subject} — ${task.title}`,
                task.id
            );

            focusTaskSelect.appendChild(option);
        });

    const selectedTaskStillExists = tasks.some(
        task => task.id === selectedTaskId && !task.completed
    );

    focusTaskSelect.value = selectedTaskStillExists
        ? selectedTaskId
        : "";
}


// Update Focus Statistics

function updateFocusStats() {

    const sessionsToday = focusSessions.filter(
        session => session.dateKey === getToday()
    );

    const totalMinutes = sessionsToday.reduce(
        (total, session) => total + session.durationMinutes,
        0
    );

    todaySessionsElement.textContent = sessionsToday.length;

    todayFocusMinutesElement.textContent = totalMinutes;
}


// Update Timer Display

function updateFocusDisplay() {

    const minutes = Math.floor(
        focusRemainingSeconds / 60
    );

    const seconds = focusRemainingSeconds % 60;

    focusClock.textContent =
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;

    startFocusButton.disabled = focusInterval !== null;

    pauseFocusButton.disabled = focusInterval === null;

    if (focusInterval !== null) {

        startFocusButton.textContent = "Running...";

    } else if (focusRemainingSeconds === 0) {

        startFocusButton.textContent = "Start New Sprint";

    } else if (focusRemainingSeconds < FOCUS_DURATION_SECONDS) {

        startFocusButton.textContent = "Resume Focus";

    } else {

        startFocusButton.textContent = "Start Focus";
    }
}


// Complete Focus Session

function completeFocusSession() {

    if (focusInterval !== null) {

        clearInterval(focusInterval);

        focusInterval = null;
    }

    focusEndTime = null;

    focusRemainingSeconds = 0;

    const selectedTask = tasks.find(
        task => task.id === focusTaskSelect.value
    );

    const newSession = {

        id: createTaskId(),

        taskId: selectedTask ? selectedTask.id : null,

        taskTitle: selectedTask
            ? selectedTask.title
            : "Independent Study",

        dateKey: getToday(),

        durationMinutes: FOCUS_DURATION_MINUTES,

        completedAt: new Date().toISOString()
    };

    focusSessions.unshift(newSession);

    if (saveFocusSessions()) {

        updateFocusStats();

        focusStatus.textContent =
            "Excellent work! Your Focus Sprint is complete. Take a short break.";

    } else {

        focusSessions = focusSessions.filter(
            session => session.id !== newSession.id
        );

        focusStatus.textContent =
            "Sprint completed, but the session could not be saved in this browser.";
    }

    updateFocusDisplay();

    alert("Focus Sprint completed! Great work. Take a short break.");
}


// Update Running Timer

function updateRunningTimer() {

    if (focusEndTime === null) {
        return;
    }

    focusRemainingSeconds = Math.max(
        0,
        Math.ceil((focusEndTime - Date.now()) / 1000)
    );

    if (focusRemainingSeconds === 0) {

        completeFocusSession();

    } else {

        updateFocusDisplay();
    }
}


// Start Timer

function startFocusTimer() {

    if (focusInterval !== null) {
        return;
    }

    if (focusRemainingSeconds <= 0) {

        focusRemainingSeconds = FOCUS_DURATION_SECONDS;
    }

    focusEndTime =
        Date.now() + focusRemainingSeconds * 1000;

    focusStatus.textContent =
        "Stay focused. You are making progress!";

    focusInterval = setInterval(
        updateRunningTimer,
        250
    );

    updateFocusDisplay();
}


// Pause Timer

function pauseFocusTimer() {

    if (focusInterval === null) {
        return;
    }

    focusRemainingSeconds = Math.max(
        0,
        Math.ceil((focusEndTime - Date.now()) / 1000)
    );

    clearInterval(focusInterval);

    focusInterval = null;

    focusEndTime = null;

    if (focusRemainingSeconds === 0) {

        completeFocusSession();

        return;
    }

    focusStatus.textContent =
        "Focus paused. Resume whenever you are ready.";

    updateFocusDisplay();
}


// Reset Timer

function resetFocusTimer() {

    if (focusInterval !== null) {

        clearInterval(focusInterval);

        focusInterval = null;
    }

    focusEndTime = null;

    focusRemainingSeconds = FOCUS_DURATION_SECONDS;

    focusStatus.textContent =
        "Timer reset. Ready for a new sprint?";

    updateFocusDisplay();
}


// Focus Button Event Listeners

startFocusButton.addEventListener(
    "click",
    startFocusTimer
);

pauseFocusButton.addEventListener(
    "click",
    pauseFocusTimer
);

resetFocusButton.addEventListener(
    "click",
    resetFocusTimer
);


// 13. INITIALIZE APPLICATION

function initializeApp() {

    displayDate();

    loadTasks();

    loadFocusSessions();

    renderTasks();

    updateFocusStats();

    updateFocusDisplay();
}

initializeApp();
