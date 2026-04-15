import "../sass/main.scss";

const navBar = document.getElementById("nav-menu");
const toggle = document.getElementById("nav-toggle");
const close = document.getElementById("nav-close");

if (toggle) {
  toggle.addEventListener("click", () => {
    navBar.classList.add("show-menu");
  });
}

if (close) {
  close.addEventListener("click", () => {
    navBar.classList.remove("show-menu");
  });
}
