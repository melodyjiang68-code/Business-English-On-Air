import { el } from "./utils/dom.js";

export function FreeResources({ id = "free-resources", items }) {
  const section = el("section", { className: "section", id });
  const wrap = el("div", { className: "container" });

  wrap.appendChild(
    el("div", { className: "section-head", dataset: { reveal: "true" } }, [
      el("div", {}, [
        el("div", { className: "kicker" }, "Free Resources"),
        el("h2", { className: "h2" }, "\u514d\u8cbb\u8cc7\u6e90"),
        el(
          "p",
          { className: "lead" },
          "\u9084\u4e0d\u78ba\u5b9a\u9069\u5408\u54ea\u4e00\u5802\u8ab2\uff1f\u4f60\u53ef\u4ee5\u5148\u5f9e\u514d\u8cbb\u5167\u5bb9\u958b\u59cb\uff0c\u8a66\u8a66\u770b\u82f1\u8a9e\u5546\u5b78\u9662\u7684\u6559\u5b78\u65b9\u5f0f\u3002",
        ),
      ]),
    ]),
  );

  const grid = el("div", { className: "grid-2", dataset: { reveal: "true" } });

  for (const it of items) {
    grid.appendChild(
      el("article", { className: "service-card" }, [
        el("div", { className: "service-type" }, it.type),
        el("h3", { className: "service-title" }, it.title),
        el("p", { className: "service-desc" }, it.description),
        el("div", { className: "service-cta" }, [
          el(
            "a",
            {
              className: "btn btn-primary",
              href: it.url,
              onClick: (e) => {
                e.preventDefault();
                window.location.href = it.url;
              },
            },
            it.cta,
          ),
        ]),
      ]),
    );
  }

  wrap.appendChild(grid);
  section.appendChild(wrap);
  return section;
}
