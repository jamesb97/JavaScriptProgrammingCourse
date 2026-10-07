const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value;
  if (task.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  }
});

clearCompletedBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
});
