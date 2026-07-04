const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();
addBtn.addEventListener("click",addTask);
taskInput.addEventListener("keypress",function (e) {
    if(e.key === "Enter") {
        addTask();

    }
});
function addTask() {
    const text = taskInput.ariaValueMax.trim();
    if(text==="") {
        alert("Please eneter a task.");
        return;
    }
    tasks.push({
        text: text;
        completed:false
    });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task,index)=>
    {
        const li= document.createElement("li");
        li.className = "task";

        if(task.completed) {
            li.classList.add("completed");
        }
        li.innerHTML = <span>${task.text}</</span>
        <div class= "actions">  
        <button class="complete-btn"
        onclick="toggleTask(${index})"></button>
        <button class="edit-btn"
        onclick="deleteTask(${index})"></button></div>
        ;
        taskList.appendChild(li);
    });
    updateCounts();
}
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}
function editTask(index) {
    const newText = prompt("Edit Task",tasks[index].text);
    if(newText !== null && newText.trim() !=="") {
        tasks[index].text = newText.trim();

        saveTasks();
        renderTasks();
    }

}

function deleteTask(index) {
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}
function updateCounts(){
    totalTasks.textContent = tasks.length;
    const completed = tasks.filter(task=>task.completed).length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;
}
function saveTasks() {
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

























