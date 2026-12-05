/* Contact section: client-side validation, copy-email button,
   and a mailto: link generator. No data is sent to any server. */

(function () {
  "use strict";

  var EMAIL = "altynaiserikqyzyy@gmail.com";

  function dict() {
    var lang = document.documentElement.getAttribute("lang") || "en";
    return (window.TRANSLATIONS && window.TRANSLATIONS[lang]) || window.TRANSLATIONS.en;
  }

  function setupCopyButton() {
    var button = document.getElementById("copy-email");
    var feedback = document.getElementById("copy-feedback");
    if (!button) return;

    var resetTimer = null;

    function showCopied() {
      if (feedback) feedback.textContent = dict().contact.copied;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        if (feedback) feedback.textContent = "";
      }, 2500);
    }

    function fallbackCopy() {
      var helper = document.createElement("textarea");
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
        if (feedback) feedback.textContent = dict().contact.copyFailed;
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

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var nameInput = document.getElementById("name");
    var messageInput = document.getElementById("message");
    var nameError = document.getElementById("name-error");
    var messageError = document.getElementById("message-error");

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

      var messages = dict().contact;
      var name = (nameInput && nameInput.value ? nameInput.value : "").trim();
      var message = (messageInput && messageInput.value ? messageInput.value : "").trim();

      var nameInvalid = name.length < 2;
      var messageInvalid = message.length < 10;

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

      var subject = name + " — portfolio";
      var body = message + "\n\n" + name;
      window.location.href =
        "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupCopyButton();
    setupForm();
  });
})();
