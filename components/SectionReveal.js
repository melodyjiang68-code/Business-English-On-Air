export function mountSectionReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { threshold: 0.12, rootMargin: "10% 0px -6% 0px" },
  );

  for (const t of targets) {
    t.classList.add("reveal");
    io.observe(t);
  }
}
