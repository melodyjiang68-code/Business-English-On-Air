import { el } from "./utils/dom.js";
import { CourseCard } from "./CourseCard.js";

export function CourseSection({ id, title, kicker, description, courses, grid = "grid-3" }) {
  const section = el("section", { className: "section", id });
  const wrap = el("div", { className: "container" });

  wrap.appendChild(
    el("div", { className: "section-head", dataset: { reveal: "true" } }, [
      el("div", {}, [
        el("div", { className: "kicker" }, kicker),
        el("h2", { className: "h2" }, title),
        el("p", { className: "lead" }, description),
      ]),
    ]),
  );

  const gridEl = el("div", { className: grid, dataset: { reveal: "true" } });
  for (const c of courses) gridEl.appendChild(CourseCard(c));
  wrap.appendChild(gridEl);
  section.appendChild(wrap);

  return section;
}
