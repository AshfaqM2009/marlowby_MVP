/* Marlowby: shared behavior (mobile menu, plan preselect) */
(function () {
  "use strict";

  // Mobile menu toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Preselect a plan on the sign-up page, e.g. signup.html?plan=Crate
  var params = new URLSearchParams(window.location.search);
  var plan = params.get("plan");

  if (plan) {
    var safe = plan.replace(/[^A-Za-z]/g, "");
    var radio = document.querySelector('input[name="plan"][value="' + safe + '"]');
    if (radio) {
      radio.checked = true;
    }
  }
})();