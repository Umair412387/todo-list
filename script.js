console.log("js connected");

var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");

var tasks = []; 


function addTask() {
  var taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasks.push(taskText);
  taskInput.value = "";

  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}


function showTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i];

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
      deleteTask(i);
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);
  }
}

addBtn.onclick = addTask;























