(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) menu.removeAttribute("hidden");
      else menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  var errorEl = document.getElementById("form-error");
  var successEl = document.getElementById("form-success");
  var mailtoAgain = document.getElementById("mailto-again");
  var preview = document.getElementById("request-preview");

  function value(name) {
    var field = form.elements.namedItem(name);
    return field && "value" in field ? String(field.value).trim() : "";
  }

  function buildMailto() {
    var first = value("firstName");
    var last = value("lastName");
    var phone = value("phone");
    var email = value("email");
    var service = value("service");
    var details = value("details");
    var subject = "Estimate request from " + first + " " + last;
    var body = [
      "Name: " + first + " " + last,
      "Phone: " + phone,
      "Email: " + email,
      "Service: " + service,
      "",
      "Project details:",
      details
    ].join("\n");
    return "mailto:josh@valorremodeling.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorEl.hidden = true;
    successEl.hidden = true;

    if (value("company")) return;

    var required = ["firstName", "lastName", "phone", "email", "service", "details"];
    for (var i = 0; i < required.length; i++) {
      if (!value(required[i])) {
        errorEl.textContent = "Please fill in every field so we can follow up.";
        errorEl.hidden = false;
        return;
      }
    }

    var email = value("email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Please enter a valid email address.";
      errorEl.hidden = false;
      return;
    }

    var href = buildMailto();
    if (mailtoAgain) mailtoAgain.setAttribute("href", href);
    if (preview) {
      preview.textContent = [
        "Name: " + value("firstName") + " " + value("lastName"),
        "Phone: " + value("phone"),
        "Email: " + value("email"),
        "Service: " + value("service"),
        "",
        value("details")
      ].join("\n");
    }
    successEl.hidden = false;
    window.location.href = href;
  });
})();
