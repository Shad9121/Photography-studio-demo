// Category filter and full-screen viewer for the Our Work page.
(function () {
  const filters = document.querySelector(".filters");
  const buttons = [...filters.querySelectorAll("button")];
  const items = [...document.querySelectorAll(".gallery li")];
  const status = document.querySelector("#filter-status");

  function apply(category) {
    let shown = 0;
    items.forEach((item) => {
      item.hidden = category !== "all" && item.dataset.category !== category;
      if (!item.hidden) shown += 1;
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    });
    status.textContent = `${shown} photos shown`;
    window.motion?.refresh();
  }

  filters.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      apply(category);
      history.replaceState(null, "", category === "all" ? "/work" : `/work?category=${category}`);
    });
  });

  const requested = new URLSearchParams(location.search).get("category");
  if (buttons.some((button) => button.dataset.filter === requested)) apply(requested);

  const viewer = document.querySelector(".viewer");
  const picture = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  let links = [];
  let index = 0;

  function show(next) {
    index = (next + links.length) % links.length;
    const link = links[index];
    picture.src = link.href;
    picture.alt = link.querySelector("img").alt;
    caption.textContent = `${picture.alt} (${index + 1} of ${links.length})`;
  }

  document.querySelector(".gallery").addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    links = items.filter((item) => !item.hidden).map((item) => item.querySelector("a"));
    show(links.indexOf(link));
    viewer.showModal();
    window.motion?.lock();
  });

  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewer.querySelector(".viewer-prev").addEventListener("click", () => show(index - 1));
  viewer.querySelector(".viewer-next").addEventListener("click", () => show(index + 1));

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  // A click on the empty area around the photo closes the viewer.
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target.tagName === "FIGURE") viewer.close();
  });

  let touchStart = null;
  viewer.addEventListener("touchstart", (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  viewer.addEventListener("touchend", (event) => {
    const moved = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(moved) > 50) show(index + (moved < 0 ? 1 : -1));
  }, { passive: true });

  viewer.addEventListener("close", () => {
    window.motion?.unlock();
    links[index]?.focus();
  });
})();
