

let tasks = [
    {
        id: 1,
        text: "Finish HTML forms lesson",
        date: "Mon",
        time: "",
        priority: "high",
        done: false
    },
    {
        id: 2,
        text: "Practice building a page in Live Server",
        date: "Tue",
        time: "",
        priority: "medium",
        done: false
    },
    {
        id: 3,
        text: "Update my portfolio with a new project",
        date: "Wed",
        time: "",
        priority: "medium",
        done: false
    },
    {
        id: 4,
        text: "Post my LinkedIn coding update",
        date: "Thu",
        time: "",
        priority: "low",
        done: false
    },
    {
        id: 5,
        text: "Review notes from this week",
        date: "Fri",
        time: "",
        priority: "low",
        done: false
    },
    {
        id: 6,
        text: "Set up VS Code and Live Server",
        date: "",
        time: "",
        priority: "medium",
        done: true
    },
    {
        id: 7,
        text: "Build the HTML structure of the to-do list",
        date: "",
        time: "",
        priority: "medium",
        done: true
    }
];

let currentFilter = "all";
let nextId = 8;




function addTask(text, date, time, priority) {
    const newTask = {
        id: nextId++,
        text: text,
        date: date,
        time: time,
        priority: priority,
        done: false
    };

    tasks = [...tasks, newTask];
}



const form = document.querySelector("#form");
const taskInput = document.querySelector("#task");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const priorityInput = document.querySelector("#priority");
const taskList = document.querySelector("#task-list");
const taskCounter = document.querySelector("#task-counter");

const allBtn = document.querySelector("#all-btn");
const activeBtn = document.querySelector("#active-btn");
const completedBtn = document.querySelector("#completed-btn");



function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.done);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.done);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        li.className = "flex items-center justify-between gap-3 rounded-lg border px-3 py-3 hover:shadow-md transition-shadow cursor-pointer";


        if (task.done) {
            li.classList.add("bg-gray-100", "text-gray-500");
        } else if (task.priority === "high") {
            li.classList.add("bg-indigo-200", "text-indigo-900");
        } else if (task.priority === "medium") {
            li.classList.add("bg-indigo-100", "text-indigo-800");
        } else {
            li.classList.add("bg-gray-100", "text-gray-700");
        }

        li.innerHTML = `
            <span class="task-text flex-1 break-all
                ${task.done ? "line-through text-gray-500" : ""}">
            </span>

            <input type="checkbox"
                aria-label="Toggle task completion"
                class="h-5 w-5 shrink-0 accent-indigo-600"
                ${task.done ? "checked" : ""}>

            <button type="button"
                class="delete-btn rounded-md bg-red-500
                px-2 py-1 text-sm text-white hover:bg-red-700">
                Delete
            </button>
        `;

        let taskDetails = task.text;

        if (task.date) {
            taskDetails += `, due ${task.date}`;
        }

        if (task.time) {
            taskDetails += ` at ${task.time}`;
        }

        if (task.priority) {
            taskDetails += ` (${task.priority})`;
        }

        li.querySelector(".task-text").textContent = taskDetails;

        taskList.appendChild(li);
    });

    

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <li class="text-center text-gray-500 py-4">
                No tasks found.
            </li>
        `;
    }

  

    const tasksLeft = tasks.filter(task => !task.done).length;

    taskCounter.textContent = `${tasksLeft} task${tasksLeft === 1 ? "" : "s"} left`;
}



form.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const priority = priorityInput.value;

    

    if (text === "") {
        return;
    }

    addTask(text, date, time, priority);

    currentFilter = "all";

    form.reset();

    renderTasks();

    taskInput.focus();
});




taskList.addEventListener("click", function (event) {

    const li = event.target.closest("li[data-id]");

    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);

   

    if (event.target.closest(".delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

    } else {

        

        tasks = tasks.map(task => {

            if (task.id === id) {
                return {
                    ...task,
                    done: !task.done
                };
            }

            return task;
        });
    }

    renderTasks();
});



allBtn.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
});

activeBtn.addEventListener("click", function () {
    currentFilter = "active";
    renderTasks();
});

completedBtn.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
});



renderTasks();
