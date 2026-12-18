const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const count = document.getElementById("task-count");
const list = document.getElementById("task-list");

let tasks = defaultTasks();

function render() {
    count.textContent = "Tâches à faire : " + countRemaining(tasks);
    list.innerHTML = "";

    tasks.forEach(function (task, index) {
        const li = document.createElement("li");
        if (task.done) {
            li.classList.add("done");
        }

        const span = document.createElement("span");
        span.textContent = task.title;
        span.addEventListener("click", function () {
            toggleTask(tasks, index);
            render();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.addEventListener("click", function () {
            removeTask(tasks, index);
            render();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask(tasks, input.value);
    input.value = "";
    render();
});

render();