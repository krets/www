// Site navigation.
// Pages can include the nav markup directly (preferred: works without JS and
// is visible to crawlers). If a page only includes this script, the nav is
// injected from NAV_HTML below. Keep NAV_HTML in sync with index.html.
(function () {
  const CSS_HREF = "/css/menu.css?v=2";
  const NAV_HTML =
    '<div id="site-nav-trigger" aria-hidden="true"></div>' +
    '<button id="site-nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' +
    '<span></span><span class="visually-hidden">Menu</span></button>' +
    '<nav id="site-nav" aria-label="Site">' +
    "<ul>" +
    '<li><a href="/">krets.com</a></li>' +
    '<li><a href="/blocks/">Blocks</a></li>' +
    '<li><a href="/testpattern.html">Test Pattern</a></li>' +
    '<li><a href="https://moonphases.krets.com/">Moon Phases</a></li>' +
    '<li><a href="https://weather.krets.com/">Weather</a></li>' +
    "</ul>" +
    "</nav>";

  function init() {
    const root = document.documentElement;
    root.classList.remove("no-js");

    if (!document.querySelector('link[href^="/css/menu.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = CSS_HREF;
      document.head.appendChild(link);
    }

    if (!document.getElementById("site-nav")) {
      document.body.insertAdjacentHTML("afterbegin", NAV_HTML);
    }

    const toggle = document.getElementById("site-nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      root.classList.toggle("site-nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!root.classList.contains("site-nav-open"));
    });

    // Close on outside click/tap or Escape.
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && root.classList.contains("site-nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Keep page-level mouse/touch handlers (e.g. the homepage canvas) from
    // reacting to interactions with the menu itself.
    ["mousedown", "touchstart", "touchmove"].forEach(function (type) {
      [nav, toggle].forEach(function (el) {
        el.addEventListener(type, function (e) {
          e.stopPropagation();
        });
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
