const menu = document.querySelector("#menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  document.querySelector("#links").classList.toggle("open", open);
}
menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});

const languages = document.querySelectorAll("[data-language]");
function translate(code) {
  languages.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === code)));
  document.querySelectorAll(".sample article").forEach(article => {
    article.hidden = article.lang !== code;
  });
}
languages.forEach(button => button.addEventListener("click", () => translate(button.dataset.language)));
document.querySelectorAll("[data-demo]").forEach(link => {
  link.addEventListener("click", () => translate(link.dataset.demo));
});

const cartButtons = document.querySelectorAll(".cart");
cartButtons.forEach(button => button.addEventListener("click", () => {
  const added = button.getAttribute("aria-pressed") !== "true";
  cartButtons.forEach(item => {
    item.setAttribute("aria-pressed", String(added));
    item.textContent = added ? item.dataset.added : item.dataset.add;
  });
}));

window.dataLayer = window.dataLayer || [];
const form = document.querySelector("form");
const fields = [...form.querySelectorAll("input")];
function validate(field) {
  const value = field.value.trim();
  let error = "";
  if (field.id === "name" && !value) error = "Enter your name.";
  if (field.id === "email" && (!field.validity.valid ||
      !/^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@]+\.[a-z]{2,}$/i.test(value))) {
    error = "Enter a valid email, like alex@example.com.";
  }
  document.getElementById(field.id + "-error").textContent = error;
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}
fields.forEach(field => field.addEventListener("input", () => {
  if (field.getAttribute("aria-invalid") === "true") validate(field);
}));
form.addEventListener("submit", event => {
  event.preventDefault();
  if (form.hidden) return;
  fields.forEach(field => { field.value = field.value.trim(); });
  const errors = fields.filter(field => !validate(field));
  if (errors.length) {
    errors[0].focus();
    return;
  }
  form.hidden = true;
  form.reset();
  const success = document.querySelector(".success");
  success.hidden = false;
  success.focus();
  window.dataLayer.push({event: "generate_lead", plan: "starter"})
});
