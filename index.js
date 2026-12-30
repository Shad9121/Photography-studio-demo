const express = require("express");
const path = require("path");

const site = require("./data/site");
const gallery = require("./data/gallery");
const booking = require("./public/js/booking-message");

const app = express();
const PORT = process.env.PORT || 5500;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use("/vendor/gsap", express.static(path.join(__dirname, "node_modules/gsap/dist")));
app.use("/vendor/lenis", express.static(path.join(__dirname, "node_modules/lenis/dist")));

app.locals.site = site;
app.locals.whatsappUrl = booking.whatsAppLink(site.whatsapp, `Hello ${site.name}, I would like to ask about a shoot.`);

const pages = [
  { path: "/", view: "home", title: "Home", label: "Home" },
  { path: "/work", view: "work", title: "Our Work", label: "Our Work" },
  { path: "/about", view: "about", title: "About Us", label: "About Us" },
  { path: "/contact", view: "contact", title: "Contact & Booking", label: "Contact Us" },
];

app.locals.pages = pages;

for (const page of pages) {
  app.get(page.path, (req, res) => {
    res.render(page.view, { title: page.title, current: page.path, ...gallery });
  });
}

app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found", current: "", ...gallery });
});

if (require.main === module) {
  app.listen(PORT, (error) => {
    if (error) throw error;
    console.log(`Open http://localhost:${PORT}`);
  });
}

module.exports = app;
