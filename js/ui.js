/* Navigation & motion: mobile drawer, active nav state, scroll progress
   bar, safe IntersectionObserver reveal, icon rendering. */

function initNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const backdrop = document.getElementById("nav-backdrop");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (backdrop) backdrop.hidden = !open;
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });

  if (backdrop) {
    backdrop.addEventListener("click", function () { setOpen(false); });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) setOpen(false);
  });
}

function markActiveLink() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  const path = window.location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll("a").forEach(function (link) {
    if (link.getAttribute("href") === path) {
      link.classList.add("is-current");
      link.setAttribute("aria-current", "page");
    }
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const progress = max > 0 ? (window.scrollY || doc.scrollTop) / max : 0;
    bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, progress)) + ")";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (motionIsReduced() || !("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  // Read all positions first, then update classes together so the initial
  // viewport is visible before paint without repeated layout recalculation.
  const viewportBottom = window.innerHeight + 120;
  const initiallyVisible = [];
  elements.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom >= -120 && rect.top <= viewportBottom) initiallyVisible.push(el);
  });
  initiallyVisible.forEach(function (el) { el.classList.add("is-visible"); });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px 120px 0px" });
  elements.forEach(function (el) {
    if (el.classList.contains("is-visible")) return;
    observer.observe(el);
  });
}

function motionIsReduced() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  function update() {
    const visible = window.scrollY > 320;
    button.classList.toggle("is-visible", visible);
    button.setAttribute("aria-hidden", visible ? "false" : "true");
    button.tabIndex = visible ? 0 : -1;
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: motionIsReduced() ? "auto" : "smooth" });
  });
}

function pageScrollKey() {
  return "portfolio:scroll:" + window.location.pathname + window.location.search;
}

function initScrollRestoration() {
  const restoreKey = "portfolio:restore-scroll";

  function savePosition() {
    try {
      window.sessionStorage.setItem(pageScrollKey(), String(window.scrollY || document.documentElement.scrollTop || 0));
    } catch (e) { /* scroll restoration is optional when storage is unavailable */ }
  }

  window.addEventListener("pagehide", savePosition);
  window.addEventListener("pageshow", function () {
    let shouldRestore = false;
    let savedPosition = null;
    try {
      shouldRestore = window.sessionStorage.getItem(restoreKey) === "1";
      window.sessionStorage.removeItem(restoreKey);
      if (shouldRestore) {
        savedPosition = window.sessionStorage.getItem(pageScrollKey());
        window.sessionStorage.removeItem(pageScrollKey());
      }
    } catch (e) { /* browser history still restores its native scroll position */ }

    if (!shouldRestore || savedPosition === null) return;
    const top = Number(savedPosition);
    if (!Number.isFinite(top) || top < 0) return;
    requestAnimationFrame(function () {
      window.scrollTo({ top: top, behavior: motionIsReduced() ? "auto" : "smooth" });
    });
  });
}

function initPageBackButton() {
  document.querySelectorAll("[data-page-back]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (window.history.length > 1) {
        try {
          window.sessionStorage.setItem("portfolio:restore-scroll", "1");
        } catch (e) { /* history navigation remains available without storage */ }
        window.history.back();
      } else {
        window.location.assign("/index.html");
      }
    });
  });
}

function initImageFallbacks() {
  document.querySelectorAll("img").forEach(function (image) {
    function markMissing() { image.classList.add("is-missing"); }
    image.addEventListener("error", markMissing, { once: true });
    if (image.complete && image.naturalWidth === 0 && image.currentSrc) markMissing();
  });
}

function init() {
  document.documentElement.classList.add("js");
  initNavigation();
  markActiveLink();
  initScrollProgress();
  initReveal();
  initScrollRestoration();
  initPageBackButton();
  initBackToTop();
  initImageFallbacks();
  if (window.lucide) window.lucide.createIcons();
  // The Lucide CDN script is deferred and may load after this module.
  window.addEventListener("load", function () {
    if (window.lucide) window.lucide.createIcons();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
