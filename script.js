
// =====================================================
// STUDYMATE PRO
// Task Management + Focus Sprint + Study Analytics
// Theme Management + Notifications
// =====================================================


// =====================================================
// 1. SELECT HTML ELEMENTS
// =====================================================

// Task Form
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskSubject = document.getElementById("taskSubject");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");

const editTaskId = document.getElementById("editTaskId");
const formHeading = document.getElementById("formHeading");
const submitButton = document.getElementById("submitButton");
const cancelEdit = document.getElementById("cancelEdit");

// Task Management
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompletedButton = document.getElementById("clearCompleted");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");

// Dashboard Statistics
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const overdueTasks = document.getElementById("overdueTasks");

// Progress
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressTrack = document.getElementById("progressTrack");

// Header
const todayDate = document.getElementById("todayDate");
const greetingTitle = document.getElementById("greetingTitle");
const footerYear = document.getElementById("footerYear");

// Theme
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

// Focus Sprint
const focusTaskSelect = document.getElementById("focusTask");
const focusClock = document.getElementById("focusClock");

const startFocusButton = document.getElementById("startFocus");
const pauseFocusButton = document.getElementById("pauseFocus");
const resetFocusButton = document.getElementById("resetFocus");

const focusStatus = document.getElementById("focusStatus");

const todaySessionsElement = document.getElementById("todaySessions");
const todayFocusMinutesElement = document.getElementById("todayFocusMinutes");

// Study Analytics
const weeklyFocusMinutesElement =
    document.getElementById("weeklyFocusMinutes");

const weeklySessionsElement =
    document.getElementById("weeklySessions");

const taskCompletionRateElement =
    document.getElementById("taskCompletionRate");

const activeSubjectsElement =
    document.getElementById("activeSubjects");

const weeklyFocusChart =
    document.getElementById("weeklyFocusChart");

const subjectAnalytics =
    document.getElementById("subjectAnalytics");

const analyticsInsight =
    document.getElementById("analyticsInsight");

// Toast
const toastElement = document.getElementById("toast");

// =====================================================
// ACADEMIC CALENDAR ELEMENTS
// =====================================================

// Calendar Navigation

const calendarPrevMonthButton =
    document.getElementById("calendarPrevMonth");

const calendarNextMonthButton =
    document.getElementById("calendarNextMonth");

const calendarTodayButton =
    document.getElementById("calendarTodayButton");


// Calendar Header

const calendarMonthTitle =
    document.getElementById("calendarMonthTitle");

const calendarMonthSubtitle =
    document.getElementById("calendarMonthSubtitle");


// Calendar Grid

const calendarGrid =
    document.getElementById("calendarGrid");


// Selected Date

const calendarSelectedDate =
    document.getElementById("calendarSelectedDate");

const calendarSelectedSummary =
    document.getElementById("calendarSelectedSummary");

const calendarSelectedEvents =
    document.getElementById("calendarSelectedEvents");


// Exam Form

const examForm =
    document.getElementById("examForm");

const examTitle =
    document.getElementById("examTitle");

const examSubject =
    document.getElementById("examSubject");

const examDate =
    document.getElementById("examDate");

const examTime =
    document.getElementById("examTime");

const addExamButton =
    document.getElementById("addExamButton");


// Upcoming Events

const upcomingCalendarEvents =
    document.getElementById("upcomingCalendarEvents");



// =====================================================
// 2. VALIDATE REQUIRED HTML ELEMENTS
// =====================================================

const requiredElements = {
    taskForm,
    taskTitle,
    taskSubject,
    taskDate,
    taskPriority,
    editTaskId,
    formHeading,
    submitButton,
    cancelEdit,
    taskList,
    taskCount,
    clearCompletedButton,
    searchInput,
    filterStatus,
    filterPriority,
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    progressBar,
    progressText,
    progressTrack,
    todayDate,
    greetingTitle,
    footerYear,
    themeToggle,
    themeIcon,
    themeLabel,
    focusTaskSelect,
    focusClock,
    startFocusButton,
    pauseFocusButton,
    resetFocusButton,
    focusStatus,
    todaySessionsElement,
    todayFocusMinutesElement,
    weeklyFocusMinutesElement,
    weeklySessionsElement,
    taskCompletionRateElement,
    activeSubjectsElement,
    weeklyFocusChart,
    subjectAnalytics,
    analyticsInsight,
    toastElement,
    // Academic Calendar Elements
    calendarPrevMonthButton,
    calendarNextMonthButton,
    calendarTodayButton,
    calendarMonthTitle,
    calendarMonthSubtitle,
    calendarGrid,
    calendarSelectedDate,
    calendarSelectedSummary,
    calendarSelectedEvents,

    // Exam Form Elements
    examForm,
    examTitle,
    examSubject,
    examDate,
    examTime,
    addExamButton,

    // Upcoming Events
    upcomingCalendarEvents

};

const missingElements = Object.entries(requiredElements)
    .filter(([, element]) => element === null)
    .map(([name]) => name);

if (missingElements.length > 0) {
    throw new Error(
        "StudyMate is missing HTML elements: " +
        missingElements.join(", ")
    );
}


// =====================================================
// 3. APPLICATION STATE
// =====================================================

let tasks = [];
let focusSessions = [];

const STORAGE_KEY = "studymate_tasks";
const FOCUS_STORAGE_KEY = "studymate_focus_sessions";
const THEME_STORAGE_KEY = "studymate_theme";

const FOCUS_DURATION_MINUTES = 25;
const FOCUS_DURATION_SECONDS = FOCUS_DURATION_MINUTES * 60;

let focusRemainingSeconds = FOCUS_DURATION_SECONDS;
let focusInterval = null;
let focusEndTime = null;


// =====================================================
// ACADEMIC CALENDAR STATE
// =====================================================

let exams = [];

const EXAM_STORAGE_KEY = "studymate_exams";

// Currently displayed month
let calendarCurrentMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
);

// Currently selected calendar date
let calendarSelectedDateKey = getToday();

// Exam editing state
let editingExamId = null;


let focusActiveTask = null;

let toastTimeout = null;


// =====================================================
// 4. GENERAL HELPER FUNCTIONS
// =====================================================

function getToday() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(
        now.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        now.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function createTaskId() {

    if (
        window.crypto &&
        typeof window.crypto.randomUUID === "function"
    ) {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// =====================================================
// CALENDAR DATE VALIDATION
// =====================================================

function isValidCalendarDate(value) {

    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const [year, month, day] = value
        .split("-")
        .map(Number);

    const date = new Date(year, month - 1, day);

    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
}



function displayDate() {

    const now = new Date();

    todayDate.textContent = now.toLocaleDateString(
        "en-US",
        {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );

    footerYear.textContent = now.getFullYear();

    const hour = now.getHours();

    let greeting = "Welcome back";

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 17) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    greetingTitle.textContent = `${greeting}, Student!`;
}


// =====================================================
// 5. TOAST NOTIFICATION SYSTEM
// =====================================================

function showToast(message) {

    if (toastTimeout !== null) {
        clearTimeout(toastTimeout);
    }

    toastElement.textContent = message;

    toastElement.classList.add("show");

    toastTimeout = setTimeout(() => {

        toastElement.classList.remove("show");

        toastTimeout = null;

    }, 2800);
}


// =====================================================
// 6. TASK LOCALSTORAGE
// =====================================================

function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

        return true;

    } catch (error) {

        console.error("Task storage error:", error);

        showToast("Unable to save tasks.");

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
                /^\d{4}-\d{2}-\d{2}$/.test(task.date) &&
                ["Low", "Medium", "High"].includes(task.priority) &&
                typeof task.completed === "boolean"
            )

            .map(task => ({
                ...task,

                createdAt:
                    typeof task.createdAt === "string"
                        ? task.createdAt
                        : new Date().toISOString()
            }));

    } catch (error) {

        console.error("Task loading error:", error);

        tasks = [];
    }
}

// =====================================================
// EXAM LOCALSTORAGE MANAGEMENT
// =====================================================


// Save Exams

function saveExams() {

    try {

        localStorage.setItem(
            EXAM_STORAGE_KEY,
            JSON.stringify(exams)
        );

        return true;

    } catch (error) {

        console.error("Exam storage error:", error);

        showToast("Unable to save exam schedule.");

        return false;
    }
}


// Load Exams

function loadExams() {

    try {

        const savedExams = localStorage.getItem(
            EXAM_STORAGE_KEY
        );

        if (!savedExams) {

            exams = [];

            return;
        }


        const parsedExams = JSON.parse(savedExams);


        if (!Array.isArray(parsedExams)) {

            exams = [];

            return;
        }


        exams = parsedExams

            .filter(exam =>

                exam &&

                typeof exam.id === "string" &&

                typeof exam.title === "string" &&

                typeof exam.subject === "string" &&

                isValidCalendarDate(exam.date) &&

                (
                    exam.time === "" ||
                    (
                        typeof exam.time === "string" &&
                        /^([01]\d|2[0-3]):[0-5]\d$/.test(exam.time)
                    )
                )

            )

            .map(exam => ({

                ...exam,

                time: typeof exam.time === "string"
                    ? exam.time
                    : "",

                createdAt: typeof exam.createdAt === "string"
                    ? exam.createdAt
                    : new Date().toISOString()

            }));


    } catch (error) {

        console.error("Exam loading error:", error);

        exams = [];
    }
}



// =====================================================
// 7. ADD TASK
// =====================================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();
    

    const title = taskTitle.value.trim();

    const subject = taskSubject.value.trim();

    const date = taskDate.value;

    const priority = taskPriority.value;


    if (!title || !subject || !date) {

        showToast("Please complete all required fields.");

        return;
    }


    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {

        showToast("Please select a valid deadline.");

        return;
    }


    if (!["Low", "Medium", "High"].includes(priority)) {

        showToast("Please select a valid priority.");

        return;
    }


    const currentId = editTaskId.value;


    if (currentId) {

        const updated = updateTask(
            currentId,
            title,
            subject,
            date,
            priority
        );

        if (!updated) {
            return;
        }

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

            showToast("New study task added successfully!");

        } else {

            tasks = tasks.filter(
                task => task.id !== newTask.id
            );

            return;
        }
    }


    resetForm();

});


// =====================================================
// 8. UPDATE TASK
// =====================================================

function updateTask(id, title, subject, date, priority) {

    const index = tasks.findIndex(
        task => task.id === id
    );

    if (index === -1) {

        showToast("Task not found.");

        return false;
    }


    const previousTask = { ...tasks[index] };


    tasks[index] = {

        ...tasks[index],

        title,

        subject,

        date,

        priority

    };


    if (saveTasks()) {

        renderTasks();

        showToast("Task updated successfully!");

        return true;

    } else {

        tasks[index] = previousTask;

        return false;
    }
}


// =====================================================
// 9. EDIT TASK
// =====================================================

function editTask(id) {

    const task = tasks.find(
        item => item.id === id
    );

    if (!task) {

        showToast("Task not found.");

        return;
    }


    taskTitle.value = task.title;

    taskSubject.value = task.subject;

    taskDate.value = task.date;

    taskPriority.value = task.priority;

    editTaskId.value = task.id;


    formHeading.textContent = "Edit your task";

    submitButton.innerHTML =
        'Save changes <span aria-hidden="true">✓</span>';

    cancelEdit.classList.remove("hidden");


    taskForm.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


// =====================================================
// 10. RESET TASK FORM
// =====================================================

function resetForm() {

    taskForm.reset();

    editTaskId.value = "";

    formHeading.textContent = "Add a new task";

    submitButton.innerHTML =
        'Add task <span aria-hidden="true">＋</span>';

    cancelEdit.classList.add("hidden");
}


cancelEdit.addEventListener("click", resetForm);


// =====================================================
// 11. DELETE TASK
// =====================================================

function deleteTask(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
        return;
    }


    const previousTasks = tasks;

    tasks = tasks.filter(
        task => task.id !== id
    );


    if (saveTasks()) {

        if (editTaskId.value === id) {
            resetForm();
        }

        renderTasks();

        showToast("Task deleted successfully!");

    } else {

        tasks = previousTasks;
    }
}


// =====================================================
// 12. COMPLETE TASK
// =====================================================

function toggleTask(id) {

    const task = tasks.find(
        item => item.id === id
    );

    if (!task) {
        return;
    }


    const previousStatus = task.completed;

    task.completed = !task.completed;


    if (saveTasks()) {

        renderTasks();

        showToast(
            task.completed
                ? "Great job! Task completed."
                : "Task moved back to pending."
        );

    } else {

        task.completed = previousStatus;
    }
}


// =====================================================
// 13. CLEAR COMPLETED TASKS
// =====================================================

function clearCompletedTasks() {

    const completed = tasks.filter(
        task => task.completed
    );

    if (completed.length === 0) {

        showToast("No completed tasks to clear.");

        return;
    }


    const confirmed = confirm(
        `Delete ${completed.length} completed task(s)?`
    );

    if (!confirmed) {
        return;
    }


    const previousTasks = tasks;

    tasks = tasks.filter(
        task => !task.completed
    );


    if (saveTasks()) {

        if (
            tasks.length === 0 ||
            !tasks.some(task => task.id === editTaskId.value)
        ) {
            resetForm();
        }

        renderTasks();

        showToast("Completed tasks cleared!");

    } else {

        tasks = previousTasks;
    }
}


clearCompletedButton.addEventListener(
    "click",
    clearCompletedTasks
);


// =====================================================
// 14. DASHBOARD STATISTICS
// =====================================================

function updateDashboard() {

    const total = tasks.length;


    const completed = tasks.filter(
        task => task.completed
    ).length;


    const pending = total - completed;


    const overdue = tasks.filter(
        task =>
            !task.completed &&
            task.date < getToday()
    ).length;


    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    overdueTasks.textContent = overdue;


    const percentage = total === 0

        ? 0

        : Math.round(
            (completed / total) * 100
        );


    progressText.textContent = `${percentage}%`;

    progressBar.style.width = `${percentage}%`;

    progressTrack.setAttribute(
        "aria-valuenow",
        String(percentage)
    );


    clearCompletedButton.disabled = completed === 0;
}


// =====================================================
// 15. SEARCH AND FILTER
// =====================================================

function getFilteredTasks() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();


    const status = filterStatus.value;

    const priority = filterPriority.value;


    return tasks

        .filter(task => {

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

        })

        .sort((a, b) => {

            // Earliest deadline first

            const dateCompare = a.date.localeCompare(b.date);

            if (dateCompare !== 0) {
                return dateCompare;
            }

            return b.createdAt.localeCompare(a.createdAt);

        });
}


// =====================================================
// 16. RENDER TASK LIST
// =====================================================

function renderTasks() {

    const filteredTasks = getFilteredTasks();

    taskList.replaceChildren();


    taskCount.textContent =
        `${filteredTasks.length} ${filteredTasks.length === 1 ? "task" : "tasks"}`;


    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent = tasks.length === 0

            ? "No tasks yet. Add your first study task to get started."

            : "No matching tasks found. Try another search or filter.";


        taskList.appendChild(emptyMessage);

    } else {

        filteredTasks.forEach(task => {

            const card = document.createElement("article");

            card.className = "task-item";


            if (task.completed) {
                card.classList.add("completed");
            }


            // Task Information

            const info = document.createElement("div");

            info.className = "task-info";


            const title = document.createElement("h3");

            title.textContent = task.title;


            const subject = document.createElement("p");

            subject.textContent = `Subject: ${task.subject}`;


            const deadline = document.createElement("p");

            deadline.textContent = `Deadline: ${task.date}`;


            const isOverdue =
                !task.completed &&
                task.date < getToday();


            if (isOverdue) {

                deadline.classList.add("overdue");

                deadline.textContent += " (Overdue)";
            }


            // Task Badges

            const badges = document.createElement("div");

            badges.className = "task-badges";


            const priorityBadge = document.createElement("span");

            priorityBadge.className =
                `badge priority-${task.priority.toLowerCase()}`;

            priorityBadge.textContent =
                `${task.priority} priority`;


            const statusBadge = document.createElement("span");

            statusBadge.className = task.completed

                ? "badge status-completed"

                : "badge status-pending";

            statusBadge.textContent = task.completed

                ? "Completed"

                : "Pending";


            badges.append(priorityBadge, statusBadge);

            info.append(title, subject, deadline, badges);


            // Task Actions

            const actions = document.createElement("div");

            actions.className = "task-actions";


            const completeButton = document.createElement("button");

            completeButton.type = "button";

            completeButton.className = "action-btn complete-btn";

            completeButton.textContent = task.completed

                ? "Undo"

                : "Complete";

            completeButton.addEventListener(
                "click",
                () => toggleTask(task.id)
            );


            const editButton = document.createElement("button");

            editButton.type = "button";

            editButton.className = "action-btn";

            editButton.textContent = "Edit";

            editButton.addEventListener(
                "click",
                () => editTask(task.id)
            );


            const deleteButton = document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "action-btn delete-btn";

            deleteButton.textContent = "Delete";

            deleteButton.addEventListener(
                "click",
                () => deleteTask(task.id)
            );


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

    updateAnalytics();

    renderCalendar();
}


// =====================================================
// 17. SEARCH AND FILTER EVENT LISTENERS
// =====================================================

searchInput.addEventListener(
    "input",
    renderTasks
);

filterStatus.addEventListener(
    "change",
    renderTasks
);

filterPriority.addEventListener(
    "change",
    renderTasks
);


// =====================================================
// 18. FOCUS SPRINT - STORAGE
// =====================================================

function loadFocusSessions() {

    try {

        const saved = localStorage.getItem(
            FOCUS_STORAGE_KEY
        );

        const parsed = saved
            ? JSON.parse(saved)
            : [];


        focusSessions = Array.isArray(parsed)

            ? parsed.filter(session =>

                session &&

                typeof session.id === "string" &&

                typeof session.dateKey === "string" &&

                Number.isFinite(session.durationMinutes) &&

                session.durationMinutes > 0

            )

            : [];


    } catch (error) {

        console.error("Focus session loading error:", error);

        focusSessions = [];
    }
}


function saveFocusSessions() {

    try {

        localStorage.setItem(
            FOCUS_STORAGE_KEY,
            JSON.stringify(focusSessions)
        );

        return true;

    } catch (error) {

        console.error("Focus storage error:", error);

        showToast("Unable to save focus session.");

        return false;
    }
}


// =====================================================
// 19. FOCUS TASK DROPDOWN
// =====================================================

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


    const taskExists = tasks.some(
        task =>
            task.id === selectedTaskId &&
            !task.completed
    );


    focusTaskSelect.value = taskExists
        ? selectedTaskId
        : "";


    // Prevent changing task during an active session.

    focusTaskSelect.disabled = focusActiveTask !== null;
}


// =====================================================
// 20. FOCUS STATISTICS
// =====================================================

function updateFocusStats() {

    const sessionsToday = focusSessions.filter(
        session => session.dateKey === getToday()
    );


    const totalMinutes = sessionsToday.reduce(
        (total, session) =>
            total + session.durationMinutes,
        0
    );


    todaySessionsElement.textContent =
        sessionsToday.length;

    todayFocusMinutesElement.textContent =
        totalMinutes;
}


// =====================================================
// 21. FOCUS TIMER DISPLAY
// =====================================================

function updateFocusDisplay() {

    const minutes = Math.floor(
        focusRemainingSeconds / 60
    );

    const seconds = focusRemainingSeconds % 60;


    focusClock.textContent =

        `${String(minutes).padStart(2, "0")}:` +

        `${String(seconds).padStart(2, "0")}`;


    startFocusButton.disabled =
        focusInterval !== null;


    pauseFocusButton.disabled =
        focusInterval === null;


    focusTaskSelect.disabled =
        focusActiveTask !== null;


    if (focusInterval !== null) {

        startFocusButton.innerHTML =
            "Running...";

    } else if (focusRemainingSeconds === 0) {

        startFocusButton.innerHTML =
            "Start new sprint";

    } else if (focusRemainingSeconds < FOCUS_DURATION_SECONDS) {

        startFocusButton.innerHTML =
            "Resume focus";

    } else {

        startFocusButton.innerHTML =
            'Start focus <span aria-hidden="true">→</span>';
    }
}


// =====================================================
// 22. COMPLETE FOCUS SESSION
// =====================================================

function completeFocusSession() {

    if (focusInterval !== null) {

        clearInterval(focusInterval);

        focusInterval = null;
    }


    focusEndTime = null;

    focusRemainingSeconds = 0;


    const selectedTask = focusActiveTask;


    const newSession = {

        id: createTaskId(),

        taskId: selectedTask
            ? selectedTask.id
            : null,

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

        updateAnalytics();

        focusStatus.textContent =
            "Excellent work! Your Focus Sprint is complete. Take a short break.";

        showToast("Focus Sprint completed! Great job.");

    } else {

        focusSessions = focusSessions.filter(
            session => session.id !== newSession.id
        );

        focusStatus.textContent =
            "Session completed, but saving failed.";
    }


    focusActiveTask = null;

    updateFocusDisplay();

    renderFocusTaskOptions();
}


// =====================================================
// 23. UPDATE RUNNING TIMER
// =====================================================

function updateRunningTimer() {

    if (focusEndTime === null) {
        return;
    }


    focusRemainingSeconds = Math.max(

        0,

        Math.ceil(
            (focusEndTime - Date.now()) / 1000
        )

    );


    if (focusRemainingSeconds === 0) {

        completeFocusSession();

    } else {

        updateFocusDisplay();
    }
}


// =====================================================
// 24. START FOCUS TIMER
// =====================================================

function startFocusTimer() {

    if (focusInterval !== null) {
        return;
    }


    if (focusRemainingSeconds <= 0) {

        focusRemainingSeconds =
            FOCUS_DURATION_SECONDS;
    }


    // Capture the selected task when a new sprint begins.

    if (focusActiveTask === null) {

        const selectedTask = tasks.find(
            task => task.id === focusTaskSelect.value
        );

        focusActiveTask = selectedTask

            ? {
                id: selectedTask.id,
                title: selectedTask.title
            }

            : null;
    }


    focusEndTime =

        Date.now() +

        focusRemainingSeconds * 1000;


    focusStatus.textContent =
        "Stay focused. You are making progress!";


    focusInterval = setInterval(
        updateRunningTimer,
        250
    );


    updateFocusDisplay();
}


// =====================================================
// 25. PAUSE FOCUS TIMER
// =====================================================

function pauseFocusTimer() {

    if (focusInterval === null) {
        return;
    }


    focusRemainingSeconds = Math.max(

        0,

        Math.ceil(
            (focusEndTime - Date.now()) / 1000
        )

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


// =====================================================
// 26. RESET FOCUS TIMER
// =====================================================

function resetFocusTimer() {

    if (focusInterval !== null) {

        clearInterval(focusInterval);

        focusInterval = null;
    }


    focusEndTime = null;

    focusActiveTask = null;

    focusRemainingSeconds =
        FOCUS_DURATION_SECONDS;


    focusStatus.textContent =
        "Timer reset. Ready for a new sprint?";


    updateFocusDisplay();

    renderFocusTaskOptions();

}


// Focus Event Listeners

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


// =====================================================
// 27. STUDY ANALYTICS - LAST SEVEN DAYS
// =====================================================

function getLastSevenDays() {

    const days = [];

    const today = new Date();

    today.setHours(0, 0, 0, 0);


    for (let i = 6; i >= 0; i--) {

        const date = new Date(today);

        date.setDate(
            today.getDate() - i
        );


        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");


        days.push({

            key: `${year}-${month}-${day}`,

            label: date.toLocaleDateString(
                "en-US",
                { weekday: "short" }
            )

        });

    }


    return days;
}


// =====================================================
// 28. WEEKLY FOCUS ANALYTICS
// =====================================================

function updateWeeklyFocusAnalytics() {

    const days = getLastSevenDays();

    const startDate = days[0].key;

    const today = getToday();


    const weeklySessionsData = focusSessions.filter(
        session =>

            session.dateKey >= startDate &&

            session.dateKey <= today

    );


    const weeklyMinutes = weeklySessionsData.reduce(

        (total, session) =>

            total + session.durationMinutes,

        0

    );


    weeklyFocusMinutesElement.textContent =
        `${weeklyMinutes} min`;


    weeklySessionsElement.textContent =
        weeklySessionsData.length;


    // Calculate daily focus minutes.

    const dailyData = days.map(day => {

        const minutes = weeklySessionsData

            .filter(
                session => session.dateKey === day.key
            )

            .reduce(

                (total, session) =>
                    total + session.durationMinutes,

                0
            );


        return {
            ...day,
            minutes
        };

    });


    const maximumMinutes = Math.max(

        1,

        ...dailyData.map(day => day.minutes)

    );


    // Generate weekly chart.

    weeklyFocusChart.replaceChildren();


    dailyData.forEach(day => {

        const column = document.createElement("div");

        column.className = "chart-column";


        const value = document.createElement("span");

        value.className = "chart-value";

        value.textContent = `${day.minutes}m`;


        const track = document.createElement("div");

        track.className = "chart-bar-track";


        const bar = document.createElement("div");

        bar.className = "chart-bar";


        const height = day.minutes > 0

            ? Math.max(
                5,
                (day.minutes / maximumMinutes) * 100
            )

            : 0;


        bar.style.height = `${height}%`;


        if (day.minutes > 0) {

            bar.classList.add("has-value");
        }


        bar.title =
            `${day.key}: ${day.minutes} focus minutes`;


        const label = document.createElement("span");

        label.className = "chart-day";

        label.textContent = day.label;


        track.appendChild(bar);

        column.append(value, track, label);

        weeklyFocusChart.appendChild(column);

    });


    // Weekly productivity insight.

    if (weeklySessionsData.length === 0) {

        analyticsInsight.textContent =
            "No completed focus sessions in the last 7 days. Complete your first Focus Sprint to see your activity.";

    } else {

        analyticsInsight.textContent =

            `You completed ${weeklySessionsData.length} focus sessions ` +

            `and studied for ${weeklyMinutes} minutes in the last 7 days. Keep going!`;

    }
}


// =====================================================
// 29. SUBJECT-WISE ANALYTICS
// =====================================================

function updateSubjectAnalytics() {

    const subjectMap = new Map();


    tasks.forEach(task => {

        const subjectName = task.subject.trim();

        const key = subjectName.toLowerCase();


        if (!subjectMap.has(key)) {

            subjectMap.set(key, {

                name: subjectName,

                total: 0,

                completed: 0

            });

        }


        const subject = subjectMap.get(key);

        subject.total++;


        if (task.completed) {

            subject.completed++;

        }

    });


    const subjects = [...subjectMap.values()].sort(

        (a, b) => b.total - a.total

    );


    activeSubjectsElement.textContent =
        subjects.length;


    const completedCount = tasks.filter(

        task => task.completed

    ).length;


    const completionRate = tasks.length === 0

        ? 0

        : Math.round(
            (completedCount / tasks.length) * 100
        );


    taskCompletionRateElement.textContent =
        `${completionRate}%`;


    subjectAnalytics.replaceChildren();


    if (subjects.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-state";

        empty.textContent =
            "Add study tasks to see subject-wise performance.";


        subjectAnalytics.appendChild(empty);

        return;
    }


    subjects.forEach(subject => {

        const percentage = Math.round(

            (subject.completed / subject.total) * 100

        );


        const row = document.createElement("div");

        row.className = "subject-row";


        const info = document.createElement("div");

        info.className = "subject-info";


        const name = document.createElement("strong");

        name.textContent = subject.name;


        const count = document.createElement("span");

        count.textContent =

            `${subject.completed}/${subject.total} completed · ${percentage}%`;


        const track = document.createElement("div");

        track.className = "subject-progress-track";


        const fill = document.createElement("div");

        fill.className = "subject-progress-fill";

        fill.style.width = `${percentage}%`;


        info.append(name, count);

        track.appendChild(fill);

        row.append(info, track);

        subjectAnalytics.appendChild(row);

    });

}


// =====================================================
// 30. REFRESH ANALYTICS
// =====================================================

function updateAnalytics() {

    updateWeeklyFocusAnalytics();

    updateSubjectAnalytics();
}


// =====================================================
// 31. THEME MANAGEMENT
// =====================================================

function applyTheme(theme, save = true) {

    const isDark = theme === "dark";


    document.body.classList.toggle(
        "dark-theme",
        isDark
    );


    themeIcon.textContent = isDark
        ? "☀"
        : "☾";


    themeLabel.textContent = isDark
        ? "Light mode"
        : "Dark mode";


    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );


    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );


    if (save) {

        try {

            localStorage.setItem(
                THEME_STORAGE_KEY,
                theme
            );

        } catch (error) {

            console.error("Theme storage error:", error);
        }
    }
}


function loadTheme() {

    let savedTheme = "light";

    try {

        savedTheme =
            localStorage.getItem(THEME_STORAGE_KEY) || "light";

    } catch (error) {

        console.error("Theme loading error:", error);
    }


    applyTheme(
        savedTheme === "dark" ? "dark" : "light",
        false
    );
}


themeToggle.addEventListener("click", function() {

    const isDark = document.body.classList.contains(
        "dark-theme"
    );


    const newTheme = isDark
        ? "light"
        : "dark";


    applyTheme(newTheme);

    showToast(
        newTheme === "dark"
            ? "Dark mode enabled."
            : "Light mode enabled."
    );
});




// =====================================================
// 32. ACADEMIC CALENDAR - DATE HELPERS
// =====================================================


// Convert Date object to YYYY-MM-DD

function formatCalendarDateKey(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Convert YYYY-MM-DD to local Date object

function parseCalendarDate(dateKey) {

    const [year, month, day] = dateKey
        .split("-")
        .map(Number);

    return new Date(year, month - 1, day);
}


// Get all events for a specific date

function getCalendarEventsForDate(dateKey) {

    const taskEvents = tasks

        .filter(task => task.date === dateKey)

        .map(task => ({

            id: task.id,

            title: task.title,

            subject: task.subject,

            type: "Assignment",

            completed: task.completed,

            priority: task.priority,

            time: ""

        }));


    const examEvents = exams

        .filter(exam => exam.date === dateKey)

        .map(exam => ({

            id: exam.id,

            title: exam.title,

            subject: exam.subject,

            type: "Exam",

            completed: false,

            priority: "High",

            time: exam.time || ""

        }));


    return [...taskEvents, ...examEvents];
}



// =====================================================
// 33. RENDER MONTHLY CALENDAR
// =====================================================

function renderCalendar() {

    const year = calendarCurrentMonth.getFullYear();

    const month = calendarCurrentMonth.getMonth();


    // Display current month and year

    calendarMonthTitle.textContent =
        calendarCurrentMonth.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );


    // Count events in displayed month

    const monthPrefix =
        `${year}-${String(month + 1).padStart(2, "0")}`;


    const monthlyTaskCount = tasks.filter(
        task => task.date.startsWith(monthPrefix)
    ).length;


    const monthlyExamCount = exams.filter(
        exam => exam.date.startsWith(monthPrefix)
    ).length;


    const monthlyTotal =
        monthlyTaskCount + monthlyExamCount;


    calendarMonthSubtitle.textContent =
        `${monthlyTotal} scheduled event${monthlyTotal !== 1 ? "s" : ""} this month`;


    // Clear previous calendar dates

    calendarGrid.replaceChildren();


    // Find first day of the current month

    const firstDay = new Date(year, month, 1);


    // Find the first date displayed in calendar

    const startDate = new Date(
        year,
        month,
        1 - firstDay.getDay()
    );


    // Generate 42 calendar cells (6 weeks)

    for (let i = 0; i < 42; i++) {

        const currentDate = new Date(startDate);

        currentDate.setDate(startDate.getDate() + i);


        const dateKey = formatCalendarDateKey(currentDate);

        const dateNumber = currentDate.getDate();


        const isCurrentMonth =
            currentDate.getMonth() === month;


        const isToday =
            dateKey === getToday();


        const isSelected =
            dateKey === calendarSelectedDateKey;


        // Get events for this date

        const dayEvents =
            getCalendarEventsForDate(dateKey);


        // Create calendar button

        const dayButton = document.createElement("button");

        dayButton.type = "button";

        dayButton.className = "calendar-day-button";


        dayButton.setAttribute(
            "aria-label",
            currentDate.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            ) +
            `, ${dayEvents.length} events`
        );


        // Apply calendar classes

        if (!isCurrentMonth) {

            dayButton.classList.add("other-month");
        }


        if (isToday) {

            dayButton.classList.add("is-today");
        }


        if (isSelected) {

            dayButton.classList.add("is-selected");

            dayButton.setAttribute(
                "aria-pressed",
                "true"
            );

        } else {

            dayButton.setAttribute(
                "aria-pressed",
                "false"
            );
        }


        // Date number

        const numberElement =
            document.createElement("span");

        numberElement.className = "calendar-day-number";

        numberElement.textContent = dateNumber;


        // Event markers

        const markers =
            document.createElement("span");

        markers.className = "calendar-day-markers";


        // Show maximum three event markers

        dayEvents.slice(0, 3).forEach(event => {

            const marker =
                document.createElement("i");

            marker.className =
                event.type === "Exam"
                    ? "calendar-marker exam-marker"
                    : "calendar-marker assignment-marker";


            marker.setAttribute("aria-hidden", "true");

            markers.appendChild(marker);

        });


        // Add remaining event count

        if (dayEvents.length > 3) {

            const more = document.createElement("span");

            more.textContent =
                `+${dayEvents.length - 3}`;

            more.style.fontSize = "8px";

            more.style.color = "var(--text-secondary)";

            markers.appendChild(more);
        }


        // Combine date and markers

        dayButton.append(
            numberElement,
            markers
        );


        // Date selection event

        dayButton.addEventListener("click", function() {

            calendarSelectedDateKey = dateKey;


            // Switch displayed month if another month date is clicked

            calendarCurrentMonth = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            );


            renderCalendar();

        });


        calendarGrid.appendChild(dayButton);

    }


    // Update selected date events

    renderSelectedDateEvents();

    renderUpcomingEvents();

}




function renderSelectedDateEvents() {

    const selectedDate =
        parseCalendarDate(calendarSelectedDateKey);

    const events =
        getCalendarEventsForDate(calendarSelectedDateKey);

    calendarSelectedDate.textContent =
        selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric"
        });

    const eventCount = events.length;

    calendarSelectedSummary.textContent =
        eventCount === 0
            ? "No activities scheduled for this date."
            : `${eventCount} scheduled event${eventCount !== 1 ? "s" : ""} for this day.`;

    calendarSelectedEvents.replaceChildren();

    if (events.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent =
            "No tasks or exams scheduled for this date.";

        calendarSelectedEvents.appendChild(emptyMessage);

        return;
    }

    events.forEach(event => {

        const card = document.createElement("article");

        card.className = "calendar-event-item";

        const indicator = document.createElement("span");

        indicator.className =
            event.type === "Exam"
                ? "calendar-event-indicator exam-indicator"
                : "calendar-event-indicator assignment-indicator";

        const content = document.createElement("div");

        content.className = "calendar-event-content";

        const title = document.createElement("h4");

        title.textContent = event.title;

        const subject = document.createElement("p");

        subject.textContent = `Subject: ${event.subject}`;

        content.append(title, subject);

        if (event.type === "Exam" && event.time) {

            const time = document.createElement("p");

            time.textContent = `Exam time: ${event.time}`;

            content.appendChild(time);
        }

        if (event.type === "Assignment") {

            const status = document.createElement("p");

            status.textContent =
                event.completed
                    ? "Status: Completed"
                    : "Status: Pending";

            content.appendChild(status);
        }

        const badge = document.createElement("span");

        badge.className =
            event.type === "Exam"
                ? "calendar-event-type exam-type"
                : "calendar-event-type assignment-type";

        badge.textContent = event.type;

        content.appendChild(badge);

        card.append(indicator, content);

        // Exam Edit and Delete Buttons

        if (event.type === "Exam") {

            const actions = document.createElement("div");

            actions.className = "calendar-event-actions";

            const editButton = document.createElement("button");

            editButton.type = "button";

            editButton.textContent = "Edit";

            editButton.addEventListener("click", function() {
                editExam(event.id);
            });

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";

            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {
                deleteExam(event.id);
            });

            actions.append(editButton, deleteButton);

            card.appendChild(actions);
        }

        calendarSelectedEvents.appendChild(card);

    });

}

// =====================================================
// RENDER UPCOMING DEADLINES
// =====================================================

function renderUpcomingEvents() {

    const today = getToday();

    // Get pending assignments
    const upcomingTasks = tasks

        .filter(task =>
            !task.completed &&
            isValidCalendarDate(task.date) &&
            task.date >= today
        )

        .map(task => ({
            id: task.id,
            title: task.title,
            subject: task.subject,
            date: task.date,
            time: "",
            type: "Assignment"
        }));


    // Get upcoming exams
    const upcomingExams = exams

        .filter(exam =>
            isValidCalendarDate(exam.date) &&
            exam.date >= today
        )

        .map(exam => ({
            id: exam.id,
            title: exam.title,
            subject: exam.subject,
            date: exam.date,
            time: exam.time || "",
            type: "Exam"
        }));


    // Combine and sort all events
    const events = [...upcomingTasks, ...upcomingExams]

        .sort((a, b) => {

            const dateOrder = a.date.localeCompare(b.date);

            if (dateOrder !== 0) {
                return dateOrder;
            }

            return (a.time || "23:59").localeCompare(
                b.time || "23:59"
            );

        })

        .slice(0, 5);


    // Clear previous events
    upcomingCalendarEvents.replaceChildren();


    // Empty state
    if (events.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-state";

        emptyMessage.textContent =
            "No upcoming deadlines. Add a task or exam to get started.";

        upcomingCalendarEvents.appendChild(emptyMessage);

        return;
    }


    // Render upcoming events
    events.forEach(event => {

        const item = document.createElement("article");

        item.className = "upcoming-event-item";


        // Date badge
        const dateBadge = document.createElement("div");

        dateBadge.className = "upcoming-event-date";


        const eventDate = parseCalendarDate(event.date);


        const day = document.createElement("strong");

        day.textContent = eventDate.getDate();


        const month = document.createElement("span");

        month.textContent = eventDate.toLocaleDateString(
            "en-US",
            { month: "short" }
        );


        dateBadge.append(day, month);


        // Event information
        const content = document.createElement("div");

        content.className = "upcoming-event-content";


        const title = document.createElement("h4");

        title.textContent = event.title;


        const details = document.createElement("p");

        details.textContent =
            `Subject: ${event.subject}` +
            (event.time ? ` · ${event.time}` : "");


        const badge = document.createElement("span");

        badge.className =
            "upcoming-event-type " +
            (event.type === "Exam" ? "exam-type" : "assignment-type");

        badge.textContent = event.type;


        content.append(title, details, badge);

        item.append(dateBadge, content);

        upcomingCalendarEvents.appendChild(item);

    });

}


// =====================================================
// EXAM FORM RESET
// =====================================================

function resetExamForm() {

    examForm.reset();

    editingExamId = null;

    addExamButton.innerHTML =
        'Add Exam <span aria-hidden="true">＋</span>';

}


// =====================================================
// EXAM EDIT FUNCTION
// =====================================================

function editExam(examId) {

    const exam = exams.find(item => item.id === examId);

    if (!exam) {
        showToast("Exam not found.");
        return;
    }

    examTitle.value = exam.title;
    examSubject.value = exam.subject;
    examDate.value = exam.date;
    examTime.value = exam.time || "";

    editingExamId = examId;

    addExamButton.innerHTML =
        'Update Exam <span aria-hidden="true">✓</span>';

    examForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    examTitle.focus();
}


// =====================================================
// EXAM DELETE FUNCTION
// =====================================================

function deleteExam(examId) {

    const confirmed = confirm(
        "Are you sure you want to delete this exam?"
    );

    if (!confirmed) {
        return;
    }

    const previousExams = exams.map(exam => ({
        ...exam
    }));

    exams = exams.filter(
        exam => exam.id !== examId
    );

    if (!saveExams()) {
        exams = previousExams;
        return;
    }

    if (editingExamId === examId) {
        resetExamForm();
    }

    renderCalendar();

    showToast("Exam deleted successfully!");
}


// =====================================================
// EXAM FORM SUBMIT — ADD & UPDATE
// =====================================================

examForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = examTitle.value.trim();
    const subject = examSubject.value.trim();
    const date = examDate.value;
    const time = examTime.value;

    // Validate required fields
    if (!title || !subject || !date) {
        showToast("Please complete all required fields.");
        return;
    }

    // Validate date
    if (!isValidCalendarDate(date)) {
        showToast("Please select a valid exam date.");
        return;
    }

    // Validate optional time
    if (
        time &&
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
    ) {
        showToast("Please enter a valid exam time.");
        return;
    }

    const isEditing = editingExamId !== null;

    // Backup existing data
    const previousExams = exams.map(exam => ({
        ...exam
    }));

    if (isEditing) {

        const examIndex = exams.findIndex(
            exam => exam.id === editingExamId
        );

        if (examIndex === -1) {
            showToast("Exam not found.");
            return;
        }

        exams[examIndex] = {
            ...exams[examIndex],
            title,
            subject,
            date,
            time
        };

    } else {

        const newExam = {
            id: createTaskId(),
            title,
            subject,
            date,
            time,
            createdAt: new Date().toISOString()
        };

        exams.push(newExam);
    }

    // Save to LocalStorage
    if (!saveExams()) {
        exams = previousExams;
        return;
    }

    // Reset form
    resetExamForm();

    // Navigate to the exam's month
    const selectedDate = parseCalendarDate(date);

    calendarCurrentMonth = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1
    );

    calendarSelectedDateKey = date;

    // Refresh calendar
    renderCalendar();

    showToast(
        isEditing
            ? "Exam updated successfully!"
            : "Exam added successfully!"
    );

});



// =====================================================
// 35. CALENDAR MONTH NAVIGATION
// =====================================================


// Previous Month

calendarPrevMonthButton.addEventListener(
    "click",
    function() {

        calendarCurrentMonth = new Date(

            calendarCurrentMonth.getFullYear(),

            calendarCurrentMonth.getMonth() - 1,

            1
        );


        renderCalendar();

    }
);


// Next Month

calendarNextMonthButton.addEventListener(
    "click",
    function() {

        calendarCurrentMonth = new Date(

            calendarCurrentMonth.getFullYear(),

            calendarCurrentMonth.getMonth() + 1,

            1
        );


        renderCalendar();

    }
);


// Today Button

calendarTodayButton.addEventListener(
    "click",
    function() {

        const today = new Date();

        calendarCurrentMonth = new Date(

            today.getFullYear(),

            today.getMonth(),

            1
        );


        calendarSelectedDateKey = getToday();


        renderCalendar();

    }
);



// =====================================================
// INITIALIZE APPLICATION
// =====================================================

function initializeApp() {

    // Display current date and greeting
    displayDate();

    // Load saved theme
    loadTheme();

    // Load saved application data
    loadTasks();

    loadExams();

    loadFocusSessions();

    // Render dashboard, tasks and calendar
    renderTasks();

    // Update focus statistics
    updateFocusStats();

    // Initialize focus timer display
    updateFocusDisplay();

    // Update study analytics
    updateAnalytics();

}


// Start StudyMate Application

initializeApp();

