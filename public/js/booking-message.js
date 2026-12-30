// Booking rules and the WhatsApp link. Used by the browser and by the tests.
(function (root) {
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const clean = (value) => String(value || "").trim();

  function localDate(now) {
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  function isRealDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split("-").map(Number);
    return localDate(new Date(year, month - 1, day)) === value;
  }

  function validate(values, today) {
    const errors = {};
    const phone = clean(values.phone);
    const digits = phone.replace(/\D/g, "");
    const email = clean(values.email);
    const date = clean(values.date);

    if (!clean(values.name)) errors.name = "Please tell us your name.";

    if (!phone) errors.phone = "Please add a phone number.";
    else if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = "Enter a phone number with 7 to 15 digits.";
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "That email address looks incomplete.";
    }

    if (!clean(values.shootType)) errors.shootType = "Choose the kind of shoot.";

    if (!date) errors.date = "Choose a date.";
    else if (!isRealDate(date)) errors.date = "That date does not exist.";
    else if (date < today) errors.date = "Choose today or a later date.";

    return errors;
  }

  function readableDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
  }

  function buildMessage(values, studioName) {
    const date = clean(values.date);
    const rows = [
      ["Name", clean(values.name)],
      ["Phone", clean(values.phone)],
      ["Email", clean(values.email)],
      ["Shoot", clean(values.shootType)],
      ["Date", date && readableDate(date)],
      ["Location", clean(values.location)],
      ["Message", clean(values.message)],
    ];
    const lines = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    return [`Booking enquiry for ${studioName}`, "", ...lines].join("\n");
  }

  function whatsAppLink(number, message) {
    const digits = String(number || "").replace(/\D/g, "").replace(/^00/, "");
    if (digits.length < 7) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  const api = { localDate, validate, buildMessage, whatsAppLink };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Booking = api;
})(this);
