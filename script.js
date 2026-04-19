let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filterMode = "all";

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let priority = document.getElementById("priority").value;
    let dueDate = document.getElementById("dueDate").value;

    let text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter task!");
        return;
    }

    let task = {
        id: Date.now(),
        text: text,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";
    saveData();
    showTasks(filterMode);
}

function showTasks(mode) {
    filterMode = mode;

    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if(mode === "pending") return !task.completed;
        if(mode === "completed") return task.completed;
        return true;
    });

    for(let task of filteredTasks){

        let li = document.createElement("li");

        li.innerHTML = `
        <div class="task-info ${task.completed ? 'completed' : ''}">
            <h3>${task.text}</h3>
            <p class="${task.priority.toLowerCase()}">${task.priority} Priority</p>
            <small>${task.dueDate || "No Due Date"}</small>
        </div>

        <div class="actions">
            <button onclick="toggleTask(${task.id})">✔</button>
            <button onclick="deleteTask(${task.id})">🗑</button>
        </div>
        `;

        taskList.appendChild(li);
    }

    updateStats();
}

function toggleTask(id){
    for(let task of tasks){
        if(task.id === id){
            task.completed = !task.completed;
        }
    }

    saveData();
    showTasks(filterMode);
}

function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    saveData();
    showTasks(filterMode);
}

function clearAll(){
    if(confirm("Delete all tasks?")){
        tasks = [];
        saveData();
        showTasks("all");
    }
}

function updateStats(){
    let total = tasks.length;
    let completed = tasks.filter(task => task.completed).length;
    let pending = total - completed;

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = pending;
}

function saveData(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateClock(){
    let now = new Date();
    document.getElementById("clock").innerText = now.toLocaleString();
}

setInterval(updateClock,1000);

showTasks("all");
updateClock();