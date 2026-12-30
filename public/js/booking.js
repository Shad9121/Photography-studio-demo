// Checks the booking form and opens WhatsApp with the request filled in.
(function () {
  const form = document.querySelector(".booking-form");
  const status = form.querySelector(".form-status");
  const { localDate, validate, buildMessage, whatsAppLink } = window.Booking;
  const checked = ["name", "phone", "email", "shootType", "date"];

  form.elements.date.min = localDate(new Date());

  function showError(name, text) {
    const input = form.elements[name];
    document.getElementById(`${name}-error`).textContent = text;
    if (text) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  form.addEventListener("input", (event) => {
    if (checked.includes(event.target.name)) showError(event.target.name, "");
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    const errors = validate(values, localDate(new Date()));
    checked.forEach((name) => showError(name, errors[name] || ""));

    const firstInvalid = checked.find((name) => errors[name]);
    if (firstInvalid) {
      status.textContent = "Please check the highlighted fields.";
      form.elements[firstInvalid].focus();
      return;
    }

    const link = whatsAppLink(form.dataset.number, buildMessage(values, form.dataset.studio));
    if (!link) {
      status.textContent = "Nothing was sent: the studio's WhatsApp number has not been added yet.";
      return;
    }

    const opened = window.open(link, "_blank");
    if (opened) opened.opener = null;

    const fallback = document.createElement("a");
    fallback.href = link;
    fallback.target = "_blank";
    fallback.rel = "noopener";
    fallback.textContent = "Open WhatsApp";
    status.replaceChildren(
      opened
        ? "Press send in WhatsApp to finish your request. Did it not open? "
        : "Your browser blocked the new tab. ",
      fallback
    );
  });
})();
