/**
 * Стек навигации: Главная → Детали → Настройки → «Назад» (pop).
 * FigUI3 подключается до логики (регистрация custom elements).
 */
await import("https://unpkg.com/@rogieking/figui3@latest/fig.js");

const titleEl = document.getElementById("title");
const btnBack = document.getElementById("btn-back");
const viewHome = document.getElementById("view-home");
const viewDetail = document.getElementById("view-detail");
const viewSettings = document.getElementById("view-settings");
const btnOpenDetail = document.getElementById("btn-open-detail");
const btnOpenSettings = document.getElementById("btn-open-settings");

/** @type {{ id: string, title: string }[]} */
const stack = [{ id: "home", title: "Главная" }];

function render() {
  const top = stack[stack.length - 1];
  titleEl.textContent = top.title;
  btnBack.hidden = stack.length <= 1;

  viewHome.hidden = top.id !== "home";
  viewDetail.hidden = top.id !== "detail";
  viewSettings.hidden = top.id !== "settings";
}

btnBack.addEventListener("click", () => {
  if (stack.length <= 1) return;
  stack.pop();
  render();
});

btnOpenDetail.addEventListener("click", () => {
  stack.push({ id: "detail", title: "Детали" });
  render();
});

btnOpenSettings.addEventListener("click", () => {
  stack.push({ id: "settings", title: "Настройки" });
  render();
});

render();
