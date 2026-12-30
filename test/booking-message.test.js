const test = require("node:test");
const assert = require("node:assert/strict");
const booking = require("../public/js/booking-message.js");

const TODAY = "2026-12-30";

function validValues(overrides = {}) {
  return {
    name: "Asha Rao",
    phone: "+91 98765 43210",
    email: "",
    shootType: "Weddings",
    date: "2027-02-14",
    location: "",
    message: "",
    ...overrides,
  };
}

test("a complete request has no errors", () => {
  assert.deepEqual(booking.validate(validValues(), TODAY), {});
});

test("name, phone, shoot type and date are required", () => {
  const errors = booking.validate(
    { name: "   ", phone: "", shootType: "", date: "" },
    TODAY
  );
  assert.deepEqual(Object.keys(errors).sort(), ["date", "name", "phone", "shootType"]);
});

test("phone needs 7 to 15 digits", () => {
  const check = (phone) => booking.validate(validValues({ phone }), TODAY).phone;
  assert.ok(check("123456"));
  assert.ok(check("1234567890123456"));
  assert.equal(check("1234567"), undefined);
  assert.equal(check("(022) 2345-6789"), undefined);
});

test("phone with letters is refused", () => {
  assert.ok(booking.validate(validValues({ phone: "call 9876543210" }), TODAY).phone);
});

test("past dates are refused and today is allowed", () => {
  const check = (date) => booking.validate(validValues({ date }), TODAY).date;
  assert.ok(check("2026-12-29"));
  assert.equal(check("2026-12-30"), undefined);
});

test("a date that does not exist is refused", () => {
  assert.ok(booking.validate(validValues({ date: "2027-02-30" }), TODAY).date);
});

test("email is optional but must look like an address when given", () => {
  const check = (email) => booking.validate(validValues({ email }), TODAY).email;
  assert.equal(check(""), undefined);
  assert.equal(check("asha@example.com"), undefined);
  assert.ok(check("asha@"));
});

test("today is the local calendar date, not the UTC one", () => {
  assert.equal(booking.localDate(new Date(2027, 0, 5, 0, 30)), "2027-01-05");
});

test("the message lists filled fields and leaves out empty ones", () => {
  const message = booking.buildMessage(validValues({ location: "Jaipur" }), "Your Studio");
  assert.match(message, /Your Studio/);
  assert.match(message, /Name: Asha Rao/);
  assert.match(message, /Phone: \+91 98765 43210/);
  assert.match(message, /Shoot: Weddings/);
  assert.match(message, /Date: 14 February 2027/);
  assert.match(message, /Location: Jaipur/);
  assert.doesNotMatch(message, /Email:/);
  assert.doesNotMatch(message, /Message:/);
});

test("the WhatsApp link uses digits only for the number", () => {
  const link = booking.whatsAppLink("+91 98765-43210", "Hi");
  assert.equal(link, "https://wa.me/919876543210?text=Hi");
});

test("an international 00 prefix is removed from the number", () => {
  assert.match(booking.whatsAppLink("0091 98765 43210", "Hi"), /wa\.me\/919876543210\?/);
});

test("special characters, line breaks and non-English text survive the link", () => {
  const text = "Tom & Jo #1\nनमस्ते 💍 ?=+";
  const link = booking.whatsAppLink("919876543210", text);
  assert.equal(new URL(link).searchParams.get("text"), text);
});

test("there is no link when the studio number is not set", () => {
  assert.equal(booking.whatsAppLink("", "Hi"), null);
  assert.equal(booking.whatsAppLink("12", "Hi"), null);
});
