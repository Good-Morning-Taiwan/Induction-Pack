// Shared behaviour for every guide page loaded inside the site shell.
(() => {
  // Page order for the previous/next links. Keep it in the same order as the
  // menu buttons in ../index.html. Each entry: [folder, 中文名, English name].
  const PAGES = [
    ["Home", "首頁", "Home"],
    ["Daily_Shopping", "日常採買", "Daily Shopping"],
    ["City_Exploration", "城市探索", "City Exploration"],
    ["Public_Transport", "公共運輸", "Public Transport"],
    ["Laws_Regulations", "生活法規", "Laws & Rules"],
    ["Arrival_Admin", "入學手續", "Arrival & Paperwork"],
    ["Campus_Resources", "校園資源", "Campus Resources"],
    ["Living_Guide", "在臺生活", "Living in Taiwan"],
    ["Career_Path", "畢業職涯", "After Graduation"],
    ["Review", "心得", "Review"],
  ];

  // ".../Arrival_Admin/index.html" -> "Arrival_Admin"
  const parts = location.pathname.split("/").filter(Boolean);
  const current = decodeURIComponent(parts[parts.length - 2] || "");
  const embedded = window.parent !== window;
  const shellLink = (key) => `../index.html#${key}`;

  // Links to another page ("../index.html#Key") switch the page in the shell
  // instead of reloading the whole site. Opened on its own, the link still
  // works as a normal link to the shell.
  document.addEventListener("click", (event) => {
    if (!embedded || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    const match = link && link.getAttribute("href").match(/^\.\.\/index\.html#([\w-]+)$/);
    if (!match) return;
    event.preventDefault();
    window.parent.postMessage({ type: "induction-pack:navigate", page: match[1] }, "*");
  });

  // Links within a page ("#section") scroll without adding a history entry, so
  // the browser's Back button always returns to the previously viewed page.
  document.addEventListener("click", (event) => {
    if (!embedded || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const target = link && document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  const make = (html) => {
    const template = document.createElement("template");
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  };

  // Previous / next page links above the footer.
  const index = PAGES.findIndex(([key]) => key === current);
  const footer = document.querySelector("body > footer, main > footer");
  if (index > 0 && footer) {
    const prev = PAGES[index - 1];
    const next = PAGES[index + 1] || PAGES[0];
    const nextLabel = index + 1 < PAGES.length ? "下一頁 Next" : "回到首頁 Back to home";
    const card = ([key, zh, en], cls, label) =>
      `<a class="${cls}" href="${shellLink(key)}" target="_top">` +
      `<small>${label}</small><b>${zh}</b><span>${en.replace("&", "&amp;")}</span></a>`;
    footer.before(
      make(
        `<nav class="gm-pager" aria-label="上一頁與下一頁 Previous and next page"><div>` +
          card(prev, "gm-prev", "上一頁 Previous") +
          card(next, "gm-next", nextLabel) +
          `</div></nav>`,
      ),
    );
  }

  // Back-to-top button for long pages.
  const topButton = make(
    `<button class="gm-top" type="button" aria-label="回到頁首 Back to top" title="回到頁首 Back to top">` +
      `<span aria-hidden="true">↑</span></button>`,
  );
  document.body.append(topButton);
  const updateTopButton = () =>
    topButton.classList.toggle("is-visible", window.scrollY > window.innerHeight * 1.2);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0 });
    const target = document.querySelector("h1");
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
})();
