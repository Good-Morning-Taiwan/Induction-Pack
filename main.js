const frame = document.querySelector("#page-frame");
const buttons = document.querySelectorAll("[data-page]");
const menu = document.querySelector("#page-navigation");
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const brand = document.querySelector(".brand");
const mobileMenuQuery = window.matchMedia("(max-width: 1024px)");

const setMenuState = (isOpen) => {
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-hidden", String(!isOpen));

  if (isOpen) {
    menuClose.focus();
  } else if (mobileMenuQuery.matches) {
    menuToggle.focus();
  }
};

menuToggle.addEventListener("click", () => setMenuState(true));
menuClose.addEventListener("click", () => setMenuState(false));
brand.addEventListener("click", (event) => {
  event.preventDefault();
  const home = findButton("Home");
  if (home) showPage(home);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
    setMenuState(false);
  }
});

mobileMenuQuery.addEventListener("change", (event) => {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", String(event.matches));
});

const STORAGE_KEY = "induction-pack:current-page";

// "Arrival_Admin/index.html" -> "Arrival_Admin"
const pageKey = (button) => button.dataset.page.split("/")[0];

const findButton = (key) =>
  Array.from(buttons).find((button) => pageKey(button) === key);

const showPage = (button) => {
  buttons.forEach((item) => item.removeAttribute("aria-current"));
  button.setAttribute("aria-current", "page");
  frame.title = button.dataset.title;

  if (frame.getAttribute("src") !== button.dataset.page) {
    frame.src = button.dataset.page;
  }

  const key = pageKey(button);
  history.replaceState(null, "", `#${key}`);
  try {
    localStorage.setItem(STORAGE_KEY, key);
  } catch {
    // Storage can be unavailable (e.g. private mode); the URL hash still works.
  }
};

const restorePage = () => {
  let savedKey = null;
  try {
    savedKey = localStorage.getItem(STORAGE_KEY);
  } catch {
    savedKey = null;
  }
  const button =
    findButton(decodeURIComponent(location.hash.slice(1))) ||
    findButton(savedKey);

  showPage(button || findButton("Home"));
};

buttons.forEach((button) =>
  button.addEventListener("click", () => {
    showPage(button);

    if (mobileMenuQuery.matches) {
      setMenuState(false);
    }
  }),
);

window.addEventListener("hashchange", restorePage);
restorePage();

menu.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
