"use strict";

const input_name = document.querySelector(".input--name");
const input_parent = document.querySelector(".input-parent");
const input_sumbit = document.querySelector(".input--submit");
const list = document.querySelector(".list");
const list_radio = document.querySelectorAll(".list-option--radio");

const tasks = [];
function insertTask() {
  if (input_name.value.trim() === "") {
    return;
  }
  // tasks.push(input_name.value);
  list.classList.remove("hidden");
  const html = `        
  <div class="list-option">
        <input type="checkbox" class="list-option--radio" />
        <span class="material-symbols-outlined">delete</span>
        <p class="list-option--text">
            ${input_name.value}
        </p>
  </div>`;
  list.insertAdjacentHTML("beforeend", html);
  input_name.value = "";
}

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

list.addEventListener("click", function (e) {
  const fatherEl = e.target.parentElement;
  if (e.target.classList.contains("list-option--radio")) {
    fatherEl.classList.toggle("inactive");
  }
  if (
    e.target.classList.contains("material-symbols-outlined") &&
    fatherEl.classList.contains("inactive")
  ) {
    fatherEl.classList.add("delete");
    setTimeout(() => {
      fatherEl.remove();
      if (list.children.length === 0) {
        list.classList.add("hidden");
      }
    }, 600);
  }
});
//for mobiles to scroll up
input_name.addEventListener("blur", function () {
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 50);
});
