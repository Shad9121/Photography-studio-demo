const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../index.js");

let server;
let base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

for (const path of ["/", "/work", "/about", "/contact"]) {
  test(`${path} loads`, async () => {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<\/html>/);
  });
}

test("an unknown address returns a 404 page", async () => {
  const response = await fetch(base + "/nope");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /<\/html>/);
});

test("the animation libraries are served", async () => {
  for (const path of ["/vendor/gsap/gsap.min.js", "/vendor/gsap/ScrollTrigger.min.js", "/vendor/lenis/lenis.min.js"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
  }
});

test("every photo in the gallery list exists", async () => {
  const { photos } = require("../data/gallery.js");
  assert.ok(photos.length > 0);
  for (const photo of photos) {
    const response = await fetch(`${base}/images/${photo.file}`);
    assert.equal(response.status, 200, photo.file);
  }
});
