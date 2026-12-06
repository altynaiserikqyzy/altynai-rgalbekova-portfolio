/* Theme controller: Dark (default) / Light via data-theme attribute,
   persisted in localStorage. */

import { TRANSLATIONS } from "./translations.js";

const STORAGE_KEY = "portfolio-theme";

function stored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch (e) {
    return null;
  }
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function updateToggleLabel() {
  const lang = document.documentElement.getAttribute("lang") || "en";
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  button.setAttribute("aria-label", currentTheme() === "light" ? dict.theme.toDark : dict.theme.toLight);
}

function apply(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (e) { /* preference applies for the session even without storage */ }
  updateToggleLabel();
}

function init() {
  const saved = stored();
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  updateToggleLabel();

  const button = document.getElementById("theme-toggle");
  if (button) {
    button.addEventListener("click", function () {
      apply(currentTheme() === "light" ? "dark" : "light");
    });
  }

  document.addEventListener("languagechange", updateToggleLabel);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
