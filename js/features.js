/* Page-scoped widgets, all null-guarded so every page runs clean:
   project filter, book modal, email copy, mailto form. */

import { TRANSLATIONS } from "./translations.js";

const EMAIL = "altynaiserikqyzyy@gmail.com";
const MOTION_MS = 200;
const modalTimers = new WeakMap();

function dict() {
  const lang = document.documentElement.getAttribute("lang") || "en";
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function showModal(modal) {
  const timer = modalTimers.get(modal);
  if (timer) clearTimeout(timer);
  modal.hidden = false;
  modal.classList.remove("is-closing");
  requestAnimationFrame(function () { modal.classList.add("is-open"); });
  document.body.classList.add("modal-open");
}

function hideModal(modal, afterClose) {
  const previous = modalTimers.get(modal);
  if (previous) clearTimeout(previous);
  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  const delay = prefersReducedMotion() ? 0 : MOTION_MS;
  const timer = setTimeout(function () {
    modal.hidden = true;
    modal.classList.remove("is-closing");
    if (!document.querySelector(".modal:not([hidden])")) document.body.classList.remove("modal-open");
    if (afterClose) afterClose();
  }, delay);
  modalTimers.set(modal, timer);
}

function trapFocus(modal, event) {
  if (event.key !== "Tab") return;
  const focusable = modal.querySelectorAll(
    'button:not([disabled]):not([hidden]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (!focusable.length) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function setupCopyEmail() {
  const button = document.getElementById("copy-email");
  const feedback = document.getElementById("copy-feedback");
  if (!button) return;

  let resetTimer = null;

  function showCopied() {
    if (feedback) feedback.textContent = dict().p1.contact.copied;
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      if (feedback) feedback.textContent = "";
    }, 2500);
  }

  function fallbackCopy() {
    const helper = document.createElement("textarea");
    helper.value = EMAIL;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      showCopied();
    } catch (e) {
      if (feedback) feedback.textContent = dict().p1.contact.copyFail;
    }
    document.body.removeChild(helper);
  }

  button.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(showCopied, fallbackCopy);
    } else {
      fallbackCopy();
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("cf-name");
  const messageInput = document.getElementById("cf-message");
  const nameError = document.getElementById("cf-name-error");
  const messageError = document.getElementById("cf-message-error");

  function setError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message || "";
    if (input) input.classList.toggle("input-error", Boolean(message));
  }

  [nameInput, messageInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener("input", function () {
      setError(input, input === nameInput ? nameError : messageError, "");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const messages = dict().p1.contact;
    const name = (nameInput && nameInput.value ? nameInput.value : "").trim();
    const message = (messageInput && messageInput.value ? messageInput.value : "").trim();

    const nameInvalid = name.length === 0;
    const messageInvalid = message.length === 0;

    setError(nameInput, nameError, nameInvalid ? messages.errName : "");
    setError(messageInput, messageError, messageInvalid ? messages.errMessage : "");

    if (nameInvalid) {
      if (nameInput) nameInput.focus();
      return;
    }
    if (messageInvalid) {
      if (messageInput) messageInput.focus();
      return;
    }

    const subject = name + " — altynai. portfolio";
    const body = message + "\n\n" + name;
    window.location.href =
      "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });
}

function setupProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll(".project-card");
  if (buttons.length === 0 || cards.length === 0) return;
  const timers = new WeakMap();

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      buttons.forEach(function (other) {
        const isActive = other === button;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      cards.forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-category") === filter;
        const timer = timers.get(card);
        if (timer) clearTimeout(timer);
        if (show) {
          card.hidden = false;
          card.classList.add("is-filtered-out");
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { card.classList.remove("is-filtered-out"); });
          });
        } else {
          card.classList.add("is-filtered-out");
          timers.set(card, setTimeout(function () { card.hidden = true; }, prefersReducedMotion() ? 0 : MOTION_MS));
        }
      });
    });
  });
}

function watchBookCover(image) {
  if (!image) return function () {};
  const frame = image.closest(".book-cover__frame");
  if (!frame) return function () {};

  function update() {
    const available = image.complete && image.naturalWidth > 0;
    frame.classList.toggle("has-cover", available);
    image.classList.toggle("is-loaded", available);
    image.classList.toggle("is-missing", image.complete && !available);
  }

  image.addEventListener("load", update);
  image.addEventListener("error", update);
  update();

  return function (src, alt) {
    image.alt = alt || "";
    if (image.getAttribute("src") === src) {
      update();
      return;
    }
    frame.classList.remove("has-cover");
    image.classList.remove("is-loaded", "is-missing");
    image.src = src;
    update();
  };
}

function setupBookModal() {
  const modal = document.getElementById("book-modal");
  if (!modal) return;

  const titleEl = document.getElementById("book-modal-title");
  const authorEl = document.getElementById("book-modal-author");
  const genreEl = document.getElementById("book-modal-genre");
  const reflectionEl = document.getElementById("book-modal-reflection");
  const editionEl = document.getElementById("book-modal-edition");
  const sourceEl = document.getElementById("book-modal-source");
  const fallbackTitleEl = document.getElementById("book-modal-fallback-title");
  const setModalCover = watchBookCover(document.getElementById("book-modal-cover"));
  const closeBtn = modal.querySelector(".modal__close");

  document.querySelectorAll("[data-book-cover]").forEach(watchBookCover);

  let currentIndex = -1;
  let lastFocus = null;

  function render(index) {
    const book = dict().p4.shelf.featured[index];
    if (!book || !titleEl || !authorEl || !genreEl || !reflectionEl) return;
    titleEl.textContent = book.title;
    authorEl.textContent = book.author;
    genreEl.textContent = book.genre || "";
    reflectionEl.textContent = book.reflection;
    if (editionEl) editionEl.textContent = book.edition || "";
    if (sourceEl) {
      sourceEl.href = book.sourceUrl;
      sourceEl.textContent = book.sourceName;
    }
    if (fallbackTitleEl) fallbackTitleEl.textContent = book.title;
    setModalCover(book.cover, book.coverAlt);
  }

  function open(index, opener) {
    currentIndex = index;
    lastFocus = opener || null;
    render(index);
    showModal(modal);
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    hideModal(modal, function () { if (lastFocus) lastFocus.focus(); });
  }

  document.querySelectorAll("[data-book]").forEach(function (card) {
    card.addEventListener("click", function () {
      const index = parseInt(card.getAttribute("data-book"), 10);
      if (!isNaN(index)) open(index, card);
    });
  });

  modal.querySelectorAll("[data-modal-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;
    if (event.key === "Escape") close();
    else trapFocus(modal, event);
  });

  document.addEventListener("languagechange", function () {
    if (!modal.hidden && currentIndex >= 0) render(currentIndex);
  });
}

function setupGallery() {
  const modal = document.getElementById("gallery-modal");
  if (!modal) return;

  const cards = Array.from(document.querySelectorAll("[data-gallery-index]"));
  const filterButtons = document.querySelectorAll("[data-gallery-filter]");
  const title = document.getElementById("gallery-modal-title");
  const category = document.getElementById("gallery-modal-category");
  const image = document.getElementById("gallery-modal-image");
  const note = document.getElementById("gallery-modal-note");
  const closeButton = modal.querySelector(".modal__close");
  const timers = new WeakMap();
  let currentIndex = -1;
  let lastFocus = null;

  function visibleIndexes() {
    return cards.filter(function (card) { return !card.hidden; }).map(function (card) {
      return Number(card.getAttribute("data-gallery-index"));
    });
  }

  function render(index) {
    const item = dict().p4.gallery.items[index];
    const card = cards.find(function (entry) { return Number(entry.getAttribute("data-gallery-index")) === index; });
    if (!item || !card || !title || !category || !image || !note) return;
    currentIndex = index;
    title.textContent = item.title;
    category.textContent = dict().p4.gallery.filters[item.category];
    image.src = card.querySelector("img").getAttribute("src");
    image.alt = item.alt;
    note.textContent = item.note;
  }

  function open(index, opener) {
    lastFocus = opener || null;
    render(index);
    showModal(modal);
    if (closeButton) closeButton.focus();
  }

  function close() {
    hideModal(modal, function () { if (lastFocus) lastFocus.focus(); });
  }

  function move(step) {
    const indexes = visibleIndexes();
    if (!indexes.length) return;
    let position = indexes.indexOf(currentIndex);
    if (position < 0) position = 0;
    render(indexes[(position + step + indexes.length) % indexes.length]);
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      open(Number(card.getAttribute("data-gallery-index")), card);
    });
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-gallery-filter");
      filterButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      cards.forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-gallery-category") === filter;
        const timer = timers.get(card);
        if (timer) clearTimeout(timer);
        if (show) {
          card.hidden = false;
          card.classList.add("is-hiding");
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { card.classList.remove("is-hiding"); });
          });
        } else {
          card.classList.add("is-hiding");
          timers.set(card, setTimeout(function () { card.hidden = true; }, prefersReducedMotion() ? 0 : MOTION_MS));
        }
      });
    });
  });

  modal.querySelectorAll("[data-gallery-close]").forEach(function (el) { el.addEventListener("click", close); });
  modal.querySelector("[data-gallery-prev]").addEventListener("click", function () { move(-1); });
  modal.querySelector("[data-gallery-next]").addEventListener("click", function () { move(1); });

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;
    if (event.key === "Escape") close();
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "ArrowRight") move(1);
    else trapFocus(modal, event);
  });

  document.addEventListener("languagechange", function () {
    if (currentIndex >= 0 && !modal.hidden) render(currentIndex);
  });
}

function setupArtistSelection() {
  const buttons = document.querySelectorAll("[data-artist]");
  const mood = document.getElementById("artist-mood");
  if (!buttons.length || !mood) return;

  function select(index) {
    const music = dict().p4.music;
    if (index < 0 || index >= music.artists.length) return;
    buttons.forEach(function (button) {
      const active = Number(button.getAttribute("data-artist")) === index;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    mood.textContent = music.moods[index];
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () { select(Number(button.getAttribute("data-artist"))); });
  });
  document.addEventListener("languagechange", function () {
    const selected = document.querySelector("[data-artist][aria-pressed='true']");
    select(selected ? Number(selected.getAttribute("data-artist")) : 0);
  });
  select(0);
}

function init() {
  setupCopyEmail();
  setupContactForm();
  setupProjectFilter();
  setupBookModal();
  setupGallery();
  setupArtistSelection();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
