const stack = document.querySelector(".frame-stack");
const frames = Array.from(document.querySelectorAll(".page-frame"));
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
  if (home) showPage(home, { push: true });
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

const SITE_TITLE = "早安臺灣｜Good Morning Taiwan";

// Page switching: the next page loads in the hidden frame and only fades in
// over the current page once it has finished loading, so there is no blank
// flash and the fade never runs while the page is still being built.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let active = frames[0];
let pending = null; // { frame, page, title } while the next page loads
let busyTimer;

const setBusy = (isBusy) => {
  clearTimeout(busyTimer);
  if (isBusy) {
    // Only show the progress bar if loading is noticeably slow.
    busyTimer = setTimeout(() => stack.classList.add("is-busy"), 150);
  } else {
    stack.classList.remove("is-busy");
  }
};

const activate = (frame, title) => {
  const old = active;
  const hadFocus = document.activeElement === old;
  active = frame;

  frame.title = title;
  frame.removeAttribute("aria-hidden");
  frame.removeAttribute("tabindex");
  old.title = "";
  old.setAttribute("aria-hidden", "true");
  old.setAttribute("tabindex", "-1");

  old.classList.remove("is-active");
  old.classList.add("is-leaving");
  frame.classList.add("is-active");
  if (hadFocus) frame.focus();

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    frame.classList.remove("is-entering");
    old.classList.remove("is-leaving");
  };
  if (reduceMotion.matches) {
    finish();
    return;
  }
  frame.classList.add("is-entering");
  frame.addEventListener("animationend", finish, { once: true });
  setTimeout(finish, 600);
};

const loadPage = (page, title) => {
  if (!active.getAttribute("src")) {
    // First page of the visit: load it directly, nothing to fade from.
    active.src = page;
    active.title = title;
    return;
  }
  if (active.getAttribute("src") === page) {
    // Back on the page already shown: drop any page still loading.
    pending = null;
    setBusy(false);
    active.title = title;
    return;
  }
  if (pending && pending.page === page) return;

  const next = frames.find((item) => item !== active);
  if (next.getAttribute("src") === page && next.dataset.loaded === "true") {
    // The previous page is still loaded in the hidden frame: show it at once.
    pending = null;
    setBusy(false);
    activate(next, title);
    return;
  }
  pending = { frame: next, page, title };
  next.dataset.loaded = "false";
  setBusy(true);
  next.src = page;
};

frames.forEach((item) =>
  item.addEventListener("load", () => {
    item.dataset.loaded = "true";
    if (pending && pending.frame === item && item.getAttribute("src") === pending.page) {
      const { title } = pending;
      pending = null;
      setBusy(false);
      activate(item, title);
    }
  }),
);

// push: add a history entry so the browser's Back button returns here.
const showPage = (button, { push = false } = {}) => {
  buttons.forEach((item) => item.removeAttribute("aria-current"));
  button.setAttribute("aria-current", "page");
  document.title =
    pageKey(button) === "Home" ? SITE_TITLE : `${button.dataset.title}｜${SITE_TITLE}`;

  loadPage(button.dataset.page, button.dataset.title);

  const key = pageKey(button);
  if (push && location.hash !== `#${key}`) {
    history.pushState(null, "", `#${key}`);
  } else {
    history.replaceState(null, "", `#${key}`);
  }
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
    showPage(button, { push: true });

    if (mobileMenuQuery.matches) {
      setMenuState(false);
    }
  }),
);

window.addEventListener("hashchange", restorePage);
window.addEventListener("popstate", restorePage);

// Guide pages ask to switch pages (see shared/page.js).
window.addEventListener("message", (event) => {
  if (event.source !== active.contentWindow) return;
  const { type, page } = event.data || {};
  if (type !== "induction-pack:navigate") return;
  const button = findButton(page);
  if (button) showPage(button, { push: true });
});
restorePage();

menu.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
