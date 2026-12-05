// Preview-only router: turns links like "product.html?id=x#y" into in-page navigation.
(function () {
  window.SG_PREVIEW = true;
  const PARAM_KEY = { shop: "c", stories: "t", product: "id", story: "id", contact: "about" };
  const app = document.getElementById("app");

  function parseHash() {
    const raw = decodeURIComponent(location.hash.slice(1)) || "home";
    const [page, arg, anchor] = raw.split("~");
    return { page: document.getElementById("tpl-" + page) ? page : "home", arg, anchor };
  }

  function show() {
    const { page, arg, anchor } = parseHash();
    const params = new URLSearchParams();
    if (arg && PARAM_KEY[page]) params.set(PARAM_KEY[page], arg);
    window.SG_PARAMS = params;
    document.body.dataset.page = page;
    app.innerHTML = document.getElementById("tpl-" + page).innerHTML;
    if (window.SG_go) window.SG_go(page);
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    const panel = document.querySelector(".menu-panel.open");
    if (panel) panel.classList.remove("open");
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const m = a.getAttribute("href").match(/^(\w+)\.html(?:\?(\w+)=([^#]*))?(?:#([\w-]+))?$/);
    if (!m) return;
    e.preventDefault();
    const page = m[1] === "index" ? "home" : m[1];
    const parts = [page, m[3] || "", m[4] || ""];
    while (parts.length > 1 && !parts[parts.length - 1]) parts.pop();
    const hash = "#" + parts.join("~");
    if (location.hash === hash) show(); else location.hash = hash;
  }, true);

  window.addEventListener("hashchange", show);

  // Initial page, before site.js runs so it renders the right one.
  const first = parseHash();
  window.SG_PARAMS = new URLSearchParams(first.arg && PARAM_KEY[first.page] ? { [PARAM_KEY[first.page]]: first.arg } : {});
  document.body.dataset.page = first.page;
  app.innerHTML = document.getElementById("tpl-" + first.page).innerHTML;
})();
