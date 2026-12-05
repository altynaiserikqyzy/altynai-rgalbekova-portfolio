/* Language switcher: applies translations, updates <html lang> and <title>,
   persists the choice in localStorage, and preserves scroll position. */

(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var SUPPORTED = ["kk", "ru", "en"];

  function getStoredLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return stored && SUPPORTED.indexOf(stored) !== -1 ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function detectLang() {
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("kk") === 0) return "kk";
    if (nav.indexOf("ru") === 0) return "ru";
    return "en";
  }

  function lookup(dict, path) {
    return path.split(".").reduce(function (node, key) {
      return node ? node[key] : undefined;
    }, dict);
  }

  function applyLanguage(lang) {
    var dict = window.TRANSLATIONS && window.TRANSLATIONS[lang];
    if (!dict) return;

    var scrollY = window.scrollY || window.pageYOffset;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = lookup(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var value = lookup(dict, el.getAttribute("data-i18n-placeholder"));
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.title;

    window.scrollTo(0, scrollY);

    document.querySelectorAll("[data-lang-button]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang-button") === lang;
      btn.classList.toggle("active-lang", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* storage unavailable — language still applies for the session */ }

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
  }

  window.applyLanguage = applyLanguage;

  function setupMenu() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var openIcon = toggle.querySelector(".menu-icon-open");
      var closeIcon = toggle.querySelector(".menu-icon-close");
      if (openIcon && closeIcon) {
        openIcon.classList.toggle("hidden", open);
        closeIcon.classList.toggle("hidden", !open);
        if (window.lucide) window.lucide.createIcons();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(menu.classList.contains("hidden"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
  }

  function setupFadeIn() {
    var elements = document.querySelectorAll(".fade-in");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getStoredLang() || detectLang());

    document.querySelectorAll("[data-lang-button]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-button"));
      });
    });

    setupMenu();
    setupFadeIn();

    if (window.lucide) window.lucide.createIcons();
  });
})();
