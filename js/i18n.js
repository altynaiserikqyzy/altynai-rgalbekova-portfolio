/* Localization engine: applies the dictionary to data-i18n elements,
   updates <html lang> and <title>, persists choice in localStorage,
   preserves scroll position. */

import { TRANSLATIONS } from "./translations.js";

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["kk", "ru", "en"];

function stored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.indexOf(value) !== -1 ? value : null;
  } catch (e) {
    return null;
  }
}

function detect() {
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.indexOf("kk") === 0) return "kk";
  if (nav.indexOf("ru") === 0) return "ru";
  return "en";
}

export function currentLang() {
  const value = document.documentElement.getAttribute("lang");
  return SUPPORTED.indexOf(value) !== -1 ? value : "en";
}

export function lookup(dict, path) {
  return path.split(".").reduce(function (node, key) {
    return node ? node[key] : undefined;
  }, dict);
}

export function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  const scrollY = window.scrollY || window.pageYOffset;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const value = lookup(dict, el.getAttribute("data-i18n"));
    if (typeof value === "string") el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const value = lookup(dict, el.getAttribute("data-i18n-placeholder"));
    if (typeof value === "string") el.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const value = lookup(dict, el.getAttribute("data-i18n-aria"));
    if (typeof value === "string") el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    const value = lookup(dict, el.getAttribute("data-i18n-alt"));
    if (typeof value === "string") el.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-i18n-list]").forEach(function (el) {
    const value = lookup(dict, el.getAttribute("data-i18n-list"));
    if (Array.isArray(value)) {
      el.replaceChildren();
      value.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "chip";
        li.textContent = item;
        el.appendChild(li);
      });
    }
  });

  document.documentElement.setAttribute("lang", lang);

  const page = document.documentElement.getAttribute("data-page");
  if (page && dict.meta && dict.meta[page]) {
    document.title = dict.meta[page];
  }

  // Language updates can change line wrapping. Restore the current position
  // instantly so global smooth scrolling does not animate toward a stale Y.
  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, scrollY);
  root.style.scrollBehavior = previousScrollBehavior;

  document.querySelectorAll("[data-lang-button]").forEach(function (btn) {
    const isActive = btn.getAttribute("data-lang-button") === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) { /* preference applies for the session even without storage */ }

  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
}

function init() {
  applyLanguage(stored() || detect());

  document.querySelectorAll("[data-lang-button]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang-button"));
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
