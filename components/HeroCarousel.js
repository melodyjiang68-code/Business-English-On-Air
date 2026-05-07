import { clampIndex, el } from "./utils/dom.js";

function iconArrow(dir) {
  const d =
    dir === "left"
      ? "M14.6 6.6a1 1 0 0 1 0 1.4L10.6 12l4 4a1 1 0 1 1-1.4 1.4l-4.7-4.7a1 1 0 0 1 0-1.4l4.7-4.7a1 1 0 0 1 1.4 0Z"
      : "M9.4 17.4a1 1 0 0 1 0-1.4l4-4-4-4a1 1 0 1 1 1.4-1.4l4.7 4.7a1 1 0 0 1 0 1.4l-4.7 4.7a1 1 0 0 1-1.4 0Z";
  return el("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, [
    el("path", { d, fill: "currentColor" }),
  ]);
}

export function HeroCarousel({ banners, ariaLabel = "Banner Carousel", intervalMs = 5200 }) {
  let idx = 0;
  let timer = null;
  let paused = false;

  const root = el("div", { className: "carousel", "aria-label": ariaLabel });
  const viewport = el("div", { className: "carousel-viewport" });
  const track = el("div", { className: "carousel-track" });

  const slides = banners.map((b, i) => {
    const pic = el("picture", {}, [
      el("source", { media: "(max-width: 720px)", srcset: b.mobileImage }),
      el("img", { src: b.desktopImage, alt: "", loading: i === 0 ? "eager" : "lazy" }),
    ]);

    const link = el("a", {
      href: b.url,
      onClick: (e) => {
        e.preventDefault();
        window.location.href = b.url;
      },
    });
    link.appendChild(pic);

    const slide = el("div", {
      className: `slide${i === 0 ? " is-active" : ""}`,
      dataset: { index: String(i) },
    });
    slide.appendChild(link);
    return slide;
  });

  for (const s of slides) track.appendChild(s);
  viewport.appendChild(track);

  const controls = el("div", { className: "carousel-controls" });
  const prev = el(
    "button",
    { className: "carousel-arrow prev", type: "button", "aria-label": "???" },
    [iconArrow("left")],
  );
  const next = el(
    "button",
    { className: "carousel-arrow next", type: "button", "aria-label": "???" },
    [iconArrow("right")],
  );

  controls.appendChild(prev);
  controls.appendChild(next);
  viewport.appendChild(controls);
  root.appendChild(viewport);

  function paint() {
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.toggle("is-active", i === idx);
    }
  }

  function go(nextIdx, { user = false } = {}) {
    idx = clampIndex(nextIdx, slides.length);
    paint();
    if (user) restart();
  }

  function start() {
    stop();
    timer = window.setInterval(() => {
      if (paused) return;
      go(idx + 1);
    }, intervalMs);
  }

  function stop() {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  }

  function restart() {
    start();
  }

  prev.addEventListener("click", () => go(idx - 1, { user: true }));
  next.addEventListener("click", () => go(idx + 1, { user: true }));

  root.addEventListener("mouseenter", () => (paused = true));
  root.addEventListener("mouseleave", () => (paused = false));
  root.addEventListener("focusin", () => (paused = true));
  root.addEventListener("focusout", () => (paused = false));

  start();

  return root;
}
