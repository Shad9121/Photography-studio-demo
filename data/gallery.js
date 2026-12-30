// Every picture on the site is listed here. To use your own photo, put it in
// public/images and change "file", "width", "height" and "alt".
const photos = [
  { file: "wedding-hands.jpg", width: 960, height: 1438, category: "weddings", featured: false, alt: "A couple holding hands, dressed in gold wedding clothes" },
  { file: "portrait-child.jpg", width: 1280, height: 840, category: "portraits", featured: true, alt: "A young child looking up, softly lit from one side" },
  { file: "fashion-evening.jpg", width: 1280, height: 853, category: "fashion", featured: true, alt: "A woman in a dark hat and cream blouse in warm evening light" },
  { file: "event-hall.jpg", width: 1280, height: 852, category: "events", featured: true, alt: "A grand dining hall with tall arched windows" },
  { file: "wedding-pier.jpg", width: 1280, height: 854, category: "weddings", featured: true, alt: "A bride standing on a wooden pier beside a still lake" },
  { file: "portrait-doorway.jpg", width: 960, height: 1440, category: "portraits", featured: true, alt: "A man in a white cap sitting beside a teal doorway" },
  { file: "fashion-straw.jpg", width: 1280, height: 853, category: "fashion", featured: false, alt: "Black and white portrait of a woman in a wide straw hat" },
  { file: "event-performer.jpg", width: 1280, height: 854, category: "events", featured: false, alt: "A performer leaning into a raised crowd, in black and white" },
  { file: "wedding-bouquet.jpg", width: 960, height: 1440, category: "weddings", featured: true, alt: "Hands holding a wrapped bouquet against deep green leaves" },
  { file: "portrait-family.jpg", width: 1280, height: 851, category: "portraits", featured: false, alt: "A family standing together on a lakeside" },
  { file: "fashion-hat.jpg", width: 1280, height: 853, category: "fashion", featured: false, alt: "A smiling woman in a black hat in a dim room" },
  { file: "event-watch.jpg", width: 1280, height: 854, category: "events", featured: false, alt: "A hand holding a dark wristwatch" },
  { file: "wedding-rings.jpg", width: 1280, height: 854, category: "weddings", featured: false, alt: "Two gold wedding rings resting in a bride's open hands" },
  { file: "portrait-garden.jpg", width: 1280, height: 853, category: "portraits", featured: false, alt: "A woman with long hair before a wall of green leaves" },
  { file: "fashion-street.jpg", width: 1280, height: 851, category: "fashion", featured: false, alt: "A straw hat and blush dress on a sunlit street" },
  { file: "event-architecture.jpg", width: 1280, height: 853, category: "events", featured: false, alt: "Curved metal architecture catching warm light" },
];

const art = {
  hero: { file: "hero-lake.jpg", width: 1920, height: 1080, alt: "A couple embracing beside a dark lake and high cliffs" },
  statement: { file: "statement-embrace.jpg", width: 960, height: 1440, alt: "Bride and groom embracing under pine branches" },
  invite: { file: "invite-sunset.jpg", width: 1920, height: 1280, alt: "Silhouettes of two people sitting under a tree at sunset" },
  about: { file: "about-lake.jpg", width: 1920, height: 1280, alt: "A photographer standing before a still lake at dusk" },
  covers: {
    weddings: { file: "wedding-hands.jpg", width: 960, height: 1438, alt: "A couple holding hands, dressed in gold wedding clothes" },
    portraits: { file: "portrait-garden.jpg", width: 1280, height: 853, alt: "A woman with long hair before a wall of green leaves" },
    fashion: { file: "fashion-straw.jpg", width: 1280, height: 853, alt: "Black and white portrait of a woman in a wide straw hat" },
    events: { file: "event-performer.jpg", width: 1280, height: 854, alt: "A performer leaning into a raised crowd, in black and white" },
  },
  team: [
    { file: "team-photography.jpg", width: 1280, height: 853, alt: "A photographer looking through a vintage camera" },
    { file: "team-direction.jpg", width: 960, height: 1445, alt: "A photographer holding a camera on a tree-lined path" },
    { file: "team-editing.jpg", width: 1280, height: 853, alt: "A photographer focusing a camera lens" },
  ],
};

module.exports = { photos, art };
