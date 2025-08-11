const formElement = document.getElementById("taskForm");
const titleInputElement = document.getElementById("taskTitle");
const detailsInputElement = document.getElementById("taskDetails");
const listElement = document.getElementById("taskList");

function createTaskItem(title, details) {
  const listItem = document.createElement("li");
  listItem.className = "task";

  const textContainer = document.createElement("div");
  textContainer.className = "task__text";

  const titleElement = document.createElement("div");
  titleElement.className = "task__title";
  titleElement.textContent = title;

  const detailsElement = document.createElement("p");
  detailsElement.className = "task__details";
  detailsElement.textContent = details || "";

  textContainer.appendChild(titleElement);
  if (details && details.trim() !== "") {
    textContainer.appendChild(detailsElement);
  }

  const actionsContainer = document.createElement("div");
  actionsContainer.className = "task__actions";

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.className = "btn btn--outline";
  completeButton.textContent = "Mark Complete";
  completeButton.addEventListener("click", () => {
    const isCompleted = listItem.classList.toggle("completed");
    completeButton.textContent = isCompleted ? "Undo" : "Mark Complete";
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn--danger";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => {
    listItem.remove();
  });

  actionsContainer.appendChild(completeButton);
  actionsContainer.appendChild(deleteButton);

  listItem.appendChild(textContainer);
  listItem.appendChild(actionsContainer);

  return listItem;
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInputElement.value.trim();
  const details = detailsInputElement.value.trim();

  if (title === "") {
    titleInputElement.focus();
    return;
  }

  const item = createTaskItem(title, details);
  listElement.prepend(item);

  formElement.reset();
  titleInputElement.focus();
});