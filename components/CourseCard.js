import { el } from "./utils/dom.js";

function statusAccent(tone) {
  if (tone === "ok") return "ok";
  if (tone === "soon") return "soon";
  if (tone === "plan") return "plan";
  return "gold";
}

export function CourseCard(course) {
  const scenario = el(
    "span",
    { className: "pill", title: "\u5b78\u7fd2\u60c5\u5883", dataset: { accent: "gold" } },
    [el("span", { className: "dot" }), course.scenario],
  );

  const status = el(
    "span",
    { className: "pill", title: "\u8ab2\u7a0b\u72c0\u614b", dataset: { accent: statusAccent(course.statusTone) } },
    [el("span", { className: "dot" }), course.status],
  );

  const card = el("article", { className: "card" });

  card.appendChild(
    el("div", { className: "card-media" }, [
      el("img", { src: course.image, alt: `${course.title} \u8ab2\u7a0b\u5c01\u9762`, loading: "lazy" }),
    ]),
  );

  const ul = el(
    "ul",
    { className: "card-list" },
    (course.highlights || []).slice(0, 3).map((h) => el("li", {}, h)),
  );

  const go = (e) => {
    e.preventDefault();
    window.location.href = course.url || `/courses/${course.id}`;
  };

  card.appendChild(
    el("div", { className: "card-body" }, [
      el("div", { className: "card-top" }, [scenario, status]),
      el("h3", { className: "card-title" }, course.title),
      el("p", { className: "card-desc" }, course.description),
      ul,
      el("div", { className: "card-cta" }, [
        el("a", { className: "btn btn-primary", href: course.url, onClick: go }, "\u67e5\u770b\u8ab2\u7a0b"),
      ]),
    ]),
  );

  return card;
}

