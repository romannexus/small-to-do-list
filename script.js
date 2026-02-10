"use strict";

const input_name = document.querySelector(".input--name");
const input_parent = document.querySelector(".input-parent");
const input_sumbit = document.querySelector(".input--submit");
const list = document.querySelector(".list");
const list_radio = document.querySelectorAll(".list-option--radio");
const delete_list = document.querySelector(".delete-list");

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
  const data = JSON.parse(localStorage.getItem("tasks"));

  if (!data) return;

  data.forEach((task) => {
    tasks.push(task);
    renderTask(task);
  });

  if (list.children.length > 1) list.classList.remove("hidden");
};
getLocalStorage();

////////////////////////////
//text line outline
input_name.addEventListener("focus", function () {
  input_parent.classList.add("selected");
});
input_name.addEventListener("blur", function (e) {
  input_parent.classList.remove("selected");
});
///////////////////////////////////////////////

// adding task with 2 ways
input_sumbit.addEventListener("click", insertTask);
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !(input_name.value.trim() === "")) insertTask();
});

//deleting task
list.addEventListener("click", function (e) {
  const fatherEl = e.target.parentElement;
  if (e.target.classList.contains("list-option--radio")) {
    fatherEl.classList.toggle("inactive");
    const taskToChecked = tasks.find((task) => task.id == +fatherEl.dataset.id);
    taskToChecked.completed = taskToChecked.completed ? false : true;

    setLocalStorage();
  }
  if (e.target.classList.contains("delete-task")) {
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

  if (e.target.classList.contains("delete-list")) {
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
          if (i === listChildren.length - 1) list.classList.add("hidden");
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
