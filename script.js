(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Close mobile menu after a link click
  var menuToggle = document.getElementById("menu-toggle");
  document.querySelectorAll(".menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menuToggle) menuToggle.checked = false;
    });
  });

  // Simple contact form check (no backend yet)
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !message) {
      status.classList.add("error");
      status.textContent = "Vyplňte prosím jméno, platný e-mail a zprávu.";
      return;
    }

    status.classList.remove("error");
    status.textContent = "Děkuji! Poptávku jsem přijal. Ozvu se do 24 hodin.";
    form.reset();
  });
})();
