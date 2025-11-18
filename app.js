const form = document.querySelector(".add-tasks");
const input = document.querySelector("input[name='task']");
const wrapper = document.querySelector(".wrapper");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function renderTasks() {

    const oldList = document.querySelector(".task-list");
    if (oldList) oldList.remove();


    const ul = document.createElement("ul");
    ul.className = "task-list";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");


        const span = document.createElement("span");
        span.textContent = task;


        const btn = document.createElement("button");
        btn.textContent = "X";
        btn.style.marginLeft = "10px";
        btn.style.cursor = "pointer";
        btn.style.fontWeight = "bold";
        btn.style.border = "none";
        btn.style.color = "blue";
        btn.style.backgroundColor= "transparent";



        btn.onclick = () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        };

        li.appendChild(span);
        li.appendChild(btn);
        ul.appendChild(li);
        ul.style.listStyleType = "none";
    });

    wrapper.appendChild(ul);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newTask = input.value.trim();
    if (!newTask) return;

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    renderTasks();
    input.value = "";
});


renderTasks();