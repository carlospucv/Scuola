let currentDate = new Date();
let tasks = JSON.parse(localStorage.getItem('calendarTasks')) || {};

function renderCalendar() {
    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const firstDay = new Date(year, month, 1).getDay() || 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    document.getElementById("currentMonthYear").textContent = 
        `${currentDate.toLocaleString('es-ES', { month: 'long' }).toUpperCase()} ${year}`;

    for (let i = 1; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const fullDate = formatDate(new Date(year, month, day));
        const dayTasks = tasks[fullDate] || [];

        let tasksHTML = "";
        dayTasks.forEach(task => {
            let color = "";
            if (task.priority === "low") color = "green";
            if (task.priority === "medium") color = "orange";
            if (task.priority === "high") color = "red";

            tasksHTML += `<div style="font-size: 12px; color: ${color}; text-align:left; overflow:hidden; white-space:nowrap;">• ${task.text}</div>`;
        });

        calendar.innerHTML += `
            <div onclick="showTasks('${fullDate}')">
                <div class="day-number">${day}</div>
                ${tasksHTML}
            </div>`;
    }
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const day = ("0" + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
}

function addTask(e) {
    e.preventDefault();
    const text = document.getElementById("taskText").value;
    const priority = document.getElementById("priority").value;
    const date = document.getElementById("taskDate").value;

    if (!tasks[date]) tasks[date] = [];
    tasks[date].push({ text, priority, completed: false });

    saveTasks();
    renderCalendar();
    showTasks(date);
    e.target.reset();
}

function saveTasks() {
    localStorage.setItem('calendarTasks', JSON.stringify(tasks));
}

function showTasks(date) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = `<h3>Tareas para ${date}</h3>`;

    const dayTasks = tasks[date] || [];
    if (dayTasks.length === 0) {
        taskList.innerHTML += `<p>Sin tareas.</p>`;
        return;
    }

    dayTasks.forEach((task, index) => {
        const taskDiv = document.createElement("div");
        taskDiv.className = `task ${task.priority} ${task.completed ? 'completed' : ''}`;
        taskDiv.innerHTML = `
            <label>
                <input type="checkbox" ${task.completed ? 'checked' : ''} 
                    onchange="toggleCompleted('${date}', ${index})">
                <span>${task.text}</span>
            </label>
            <div>
                <span style="margin-right: 10px;">${capitalize(task.priority)}</span>
                <button onclick="deleteTask('${date}', ${index})">🗑️</button>
            </div>
        `;
        taskList.appendChild(taskDiv);
    });
}

function toggleCompleted(date, index) {
    tasks[date][index].completed = !tasks[date][index].completed;
    saveTasks();
    showTasks(date);
    renderCalendar();
}

function deleteTask(date, index) {
    tasks[date].splice(index, 1);
    if (tasks[date].length === 0) delete tasks[date];
    saveTasks();
    showTasks(date);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

document.addEventListener("DOMContentLoaded", () => {
    renderCalendar();
});
