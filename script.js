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

 var tasks = [];

    function addTask() {
      var input = document.getElementById("taskInput");
      var task = input.value.trim();
      if (task === "") return;
      tasks.push(task);
      input.value = "";
      showTasks();
    }

    function showTasks() {
      var list = document.getElementById("taskList");
      list.innerHTML = "";
      for (var i = 0; i < tasks.length; i++) {
        list.innerHTML +=
         "<li><span class='text'>" + tasks[i] + "</span>" +
          "<div><button onclick='editTask(" + i + ")'>Edit</button>" +
          "<button onclick='deleteTask(" + i + ")'>Delete</button></div></li>";
      }
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      showTasks();
    }

    function editTask(index) {
      var newTask = prompt("Task edit karein:", tasks[index]);
      if (newTask !== null && newTask.trim() !== "") {
        tasks[index] = newTask.trim();
        showTasks();
      }
      

      }























