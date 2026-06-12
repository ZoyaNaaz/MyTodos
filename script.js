const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => renderTasks(task));

addTaskBtn.addEventListener('click', (e) => {
    const taskText = todoInput.value.trim();

    if(taskText == "") return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        isCompleted: false
    }
    tasks.push(newTask);
    saveTask();
    renderTasks(newTask);
    todoInput.value = "";
})

function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks(task) {
    
        const li = document.createElement('li');
        li.setAttribute('data-id', task.id);
        li.innerHTML = `
        <span>${task.text}</span>
        <button>Delete</button>
        `;

        li.addEventListener('click', (e) => {
            if(task.isCompleted) li.classList.add("completed");
            if(e.target.tagName === 'BUTTON'){
                li.classList.toggle("completed");
                task.isCompleted = !task.isCompleted;
                tasks = tasks.filter((t) => t.id !== task.id);
                console.log(tasks);
                li.remove();
                saveTask();                
            }
        })
        todoList.appendChild(li);
}