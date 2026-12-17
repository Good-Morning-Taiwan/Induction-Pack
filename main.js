const stack = document.querySelector(".frame-stack");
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

// Page switching: the next page loads in a hidden frame and only fades in
// over the current page once it has finished loading, so there is no blank
// flash and the fade never runs while the page is still being built.
//
// Every page gets a new <iframe>. Do not change the src of an existing one:
// the browser would add its own history entry for that, on top of ours, and
// the Back button would then show the wrong page.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let active = null; // the frame on screen
let previous = null; // the page before it, kept so going back is instant
let pending = null; // the frame still loading, if any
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
  if (previous && previous !== frame) previous.remove();
  previous = old;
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

const isShowing = (frame, page) => frame !== null && frame.getAttribute("src") === page;

const createFrame = (page) => {
  const frame = document.createElement("iframe");
  frame.className = "page-frame";
  frame.src = page;
  return frame;
};

const cancelPending = () => {
  if (pending) pending.remove();
  pending = null;
  setBusy(false);
};

const loadPage = (page, title) => {
  if (isShowing(pending, page)) return;
  cancelPending();

  if (isShowing(active, page)) return;
  if (isShowing(previous, page)) {
    activate(previous, title);
    return;
  }

  const frame = createFrame(page);
  if (!active) {
    // First page of the visit: show it directly, nothing to fade from.
    active = frame;
    frame.title = title;
    frame.classList.add("is-active");
    stack.append(frame);
    return;
  }

  pending = frame;
  frame.setAttribute("aria-hidden", "true");
  frame.setAttribute("tabindex", "-1");
  frame.addEventListener("load", () => {
    if (pending !== frame) return;
    pending = null;
    setBusy(false);
    activate(frame, title);
  });
  setBusy(true);
  stack.append(frame);
};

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
  if (!active || event.source !== active.contentWindow) return;
  const { type, page } = event.data || {};
  if (type !== "induction-pack:navigate") return;
  const button = findButton(page);
  if (button) showPage(button, { push: true });
});
restorePage();

menu.setAttribute("aria-hidden", String(mobileMenuQuery.matches));
