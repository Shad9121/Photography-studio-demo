// Your studio details. Edit this file and restart the server.
module.exports = {
  name: "Noor & Noir",
  tagline: "Where light meets shadow",

  // WhatsApp number with country code, for example "91XXXXXXXXXX".
  // While this is empty the booking form sends nothing.
  whatsapp: "917632020168",

  // Leave empty to hide.
  email: "",
  phone: "",

  address: ["Sessions by appointment"],
  hours: "Monday to Saturday, 10am to 7pm",

  categories: [
    { slug: "weddings", name: "Weddings", line: "Ceremonies and the quiet hours around them.",
      services: ["Ceremony and reception coverage", "Pre-wedding shoots", "Heirloom albums"] },
    { slug: "portraits", name: "Portraits & Family", line: "Couples, children and generations together.",
      services: ["Couple and maternity sittings", "Children and family portraits", "Framed prints"] },
    { slug: "fashion", name: "Fashion & Editorial", line: "Collections, lookbooks and magazine stories.",
      services: ["Lookbooks and campaigns", "Model portfolios", "Editorial stories"] },
    { slug: "events", name: "Events & Commercial", line: "Brands, gatherings, spaces and products.",
      services: ["Conferences and launches", "Product and food photography", "Interiors and spaces"] },
  ],

  // Extra choices for "Kind of shoot" in the booking form, listed after the categories above.
  extraShootTypes: [
    "Pre-wedding & Engagement",
    "Maternity & Newborn",
    "Baby & Kids",
    "Birthday Party",
    "Model Portfolio",
    "Product & Food",
    "Interiors & Real Estate",
    "Other",
  ],
};
