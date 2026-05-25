"use strict";
// querySelector<E extends Element = Element>(selectors: string): E | null
const input_name = document.querySelector(".input--name") || null;
const input_parent = document.querySelector(".input-parent") || null;
const input_submit = document.querySelector(".input--submit") || null;
const list = document.querySelector(".list") || null;
const list_radio = document.querySelectorAll(".list-option--radio") || null;
const delete_list = document.querySelector(".delete-list") || null;
if (!input_name ||
    !input_parent ||
    !input_submit ||
    !list ||
    !list_radio ||
    !delete_list) {
    throw new Error("Some DOM elements cannot be found");
}
let tasks = [];
const renderTask = function (task) {
    const html = `        
    <div class="list-option ${task.completed ? "inactive" : ""}" data-id="${task.id}">
        <input type="checkbox" ${task.completed ? "checked" : ""} class="list-option--radio" />
        <span class="material-symbols-outlined delete-task">delete</span>
        <p class="list-option--text">
            ${task.text}
        </p>
    </div>`;
    list.insertAdjacentHTML("afterbegin", html);
};
const insertTask = function () {
    //guard
    if (input_name.value.trim() === "") {
        return;
    }
    //create new obj
    const task = {
        id: Date.now(),
        text: input_name.value,
        completed: false,
    };
    //push new obj in array which will be used in local storage
    tasks.push(task);
    setLocalStorage();
    list.classList.remove("hidden");
    //show task
    renderTask(task);
    //delete old task from input
    input_name.value = "";
};
const setLocalStorage = function () {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};
const getLocalStorage = function () {
    const taskJSON = localStorage.getItem("tasks");
    if (!taskJSON)
        return;
    const data = JSON.parse(taskJSON);
    if (!data)
        return;
    data.forEach((task) => {
        tasks.push(task);
        renderTask(task);
    });
    if (list.children.length > 1)
        list.classList.remove("hidden");
};
getLocalStorage();
////////////////////////////
//text line outline
input_name.addEventListener("focus", function () {
    input_parent.classList.add("selected");
});
input_name.addEventListener("blur", function () {
    input_parent.classList.remove("selected");
});
///////////////////////////////////////////////
// adding task with 2 ways
input_submit.addEventListener("click", insertTask);
document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !(input_name.value.trim() === ""))
        insertTask();
});
//deleting task
list.addEventListener("click", function (e) {
    const target = e.target;
    if (!target)
        return;
    const fatherEl = target.parentElement;
    if (target.classList.contains("list-option--radio")) {
        fatherEl.classList.toggle("inactive");
        const taskToChecked = tasks.find((task) => task.id == +fatherEl.dataset.id);
        if (taskToChecked) {
            taskToChecked.completed = !taskToChecked.completed;
        }
        setLocalStorage();
    }
    if (target.classList.contains("delete-task")) {
        fatherEl.classList.add("delete");
        //перезаписування масиву шоб потім оновити localstorage
        tasks = tasks.filter((task) => task.id !== +fatherEl.dataset.id);
        // localStorage.removeItem("tasks"); Не треба нижній ітак перезапише
        setLocalStorage();
        setTimeout(() => {
            fatherEl.remove();
            if (list.children.length < 2) {
                list.classList.add("hidden");
            }
        }, 300);
    }
    if (target.classList.contains("delete-list")) {
        input_name.blur();
        //logic
        tasks = [];
        setLocalStorage();
        //UI
        const listChildren = list.querySelectorAll(".list-option");
        listChildren.forEach((task, i) => {
            setTimeout(() => {
                task.classList.add("delete");
                setTimeout(() => {
                    task.remove();
                    if (i === listChildren.length - 1)
                        list.classList.add("hidden");
                }, 300);
            }, i * 150);
        });
    }
});
//for mobiles to scroll up
input_name.addEventListener("blur", function () {
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
});
export {};
//# sourceMappingURL=script.js.map