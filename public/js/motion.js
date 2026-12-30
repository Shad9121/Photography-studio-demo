// Menu, smooth scrolling and reveals. The pages read fine if any of this is missing.
(function () {
  const root = document.documentElement;
  root.classList.add("js");

  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  const behind = document.querySelectorAll("main, footer");
  let lenis = null;

  function lock() {
    if (lenis) lenis.stop();
    root.style.overflow = "hidden";
  }

  function unlock() {
    root.style.overflow = "";
    if (lenis) lenis.start();
  }

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    behind.forEach((element) => { element.inert = open; });
    if (open) lock();
    else unlock();
  }

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
    if (event.matches && nav.classList.contains("is-open")) setMenu(false);
  });

  const paintNav = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", paintNav, { passive: true });
  paintNav();

  window.motion = {
    lock,
    unlock,
    refresh() {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    },
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { gsap, ScrollTrigger, Lenis } = window;
  if (reduced || !gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  // The address bar on phones resizes the screen while scrolling; don't jump when it does.
  ScrollTrigger.config({ ignoreMobileResize: true });
  root.classList.add("motion");

  if (Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const TRANSFORMS = "transform,translate,rotate,scale";

  // Set up the pinned reel first: it adds height that later triggers must account for.
  // Not on short landscape phones, where the reel would not fit the screen.
  gsap.matchMedia().add("(min-width: 900px), (min-height: 500px)", () => {
    const strip = document.querySelector(".strip");
    if (!strip) return;
    strip.classList.add("is-pinned");
    const track = strip.querySelector(".strip-track");
    const distance = () => Math.max(0, track.scrollWidth - strip.clientWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: strip,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    return () => strip.classList.remove("is-pinned");
  });

  gsap.from("[data-lines] .line > span", {
    yPercent: 110,
    duration: 1.4,
    ease: "power4.out",
    stagger: 0.14,
    delay: 0.15,
  });

  gsap.utils.toArray('[data-reveal="text"]').forEach((element) => {
    const inHero = element.closest(".hero, .page-head");
    gsap.from(element, {
      y: 36,
      opacity: 0,
      duration: 1.2,
      delay: inHero ? 0.55 : 0,
      ease: "power3.out",
      clearProps: TRANSFORMS + ",opacity",
      scrollTrigger: inHero ? undefined : { trigger: element, start: "top 92%", once: true },
    });
  });

  gsap.utils.toArray('[data-reveal="image"]').forEach((frame) => {
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: frame, start: "top 90%", once: true },
    });
    timeline
      .fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.out", clearProps: "clipPath" }
      )
      .from(frame.querySelector("img"), { scale: 1.3, duration: 1.8, ease: "power3.out", clearProps: TRANSFORMS }, 0);
  });

  gsap.utils.toArray("[data-parallax]").forEach((layer) => {
    gsap.fromTo(
      layer,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
