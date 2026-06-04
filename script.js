let taskInput = document.getElementById("input-task");

function handleAdd() {
  let newElement = document.createElement("li");
  let list = document.getElementById("list");
  let deleteButton = document.createElement("button");

  if (taskInput.value.length > 0) {
    newElement.textContent = taskInput.value;
    list.appendChild(newElement);

    deleteButton.textContent = "Delete";
    newElement.appendChild(deleteButton);
  }
  taskInput.value = "";
  deleteButton.addEventListener("click", function () {
    newElement.remove();
  });
}
