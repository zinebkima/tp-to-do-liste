var input = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var list = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

  
  var taskText = input.value;

  if (taskText === "") {
    alert("Entrer une tâche");
    return;
  }

  var li = document.createElement("li");

  var span = document.createElement("span");
  span.textContent = taskText + " ";

  var doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";

  doneBtn.addEventListener("click", function () {
    span.classList.toggle("done");
  });

  
  li.appendChild(span);
  li.appendChild(doneBtn);
  list.appendChild(li);

  
  input.value = "";
});

