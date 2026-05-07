import { el } from "./utils/dom.js";
import { CourseCard } from "./CourseCard.js";

export function ScenarioBrowser({ scenarios, courses }) {
  const section = el("section", { className: "section", id: "scenarios" });
  const wrap = el("div", { className: "container" });

  wrap.appendChild(
    el("div", { className: "section-head", dataset: { reveal: "true" } }, [
      el("div", {}, [
        el("div", { className: "kicker" }, "Learning Scenarios"),
        el("h2", { className: "h2" }, "\u4f9d\u5b78\u7fd2\u60c5\u5883\u9078\u8ab2"),
        el(
          "p",
          { className: "lead" },
          "\u7528\u60c5\u5883\uff08\u4e0d\u662f\u8ab2\u7a0b\u985e\u578b\uff09\u627e\u5230\u4f60\u73fe\u5728\u6700\u9700\u8981\u7684\u82f1\u6587\u80fd\u529b\u5165\u53e3\u3002",
        ),
      ]),
    ]),
  );

  const availableScenarios = scenarios.filter((s) => s.id !== "free-resources");

  const chips = el(
    "div",
    {
      className: "scenario-chip-wrap",
      dataset: { reveal: "true" },
    },
    [],
  );
  wrap.appendChild(chips);

  const list = el("div", { style: { marginTop: "18px" }, dataset: { reveal: "true" } });

  let activeScenarioId = availableScenarios[0]?.id || "";

  function renderSelected() {
    chips.innerHTML = "";
    for (const s of availableScenarios) {
      const isActive = s.id === activeScenarioId;
      const btn = el(
        "button",
        {
          type: "button",
          className: `scenario-chip${isActive ? " is-active" : ""}`,
          onClick: () => {
            activeScenarioId = s.id;
            renderSelected();
          },
        },
        [el("span", { className: "dot", "aria-hidden": "true" }), s.label],
      );
      chips.appendChild(btn);
    }

    list.innerHTML = "";
    const scenario = availableScenarios.find((s) => s.id === activeScenarioId);
    if (!scenario) return;

    const group = courses
      .filter((c) => c.scenarioId === scenario.id)
      .slice(0, 3);
    if (!group.length) return;

    const block = el("div", { id: scenario.id, style: { paddingTop: "8px" } });
    block.appendChild(
      el("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" } }, [
        el("div", {}, [
          el("div", { className: "kicker" }, "Scenario"),
          el("h3", { className: "h2", style: { marginTop: "6px", fontSize: "18px" } }, scenario.label),
        ]),
        el("a", { className: "nav-link", href: "#featured", style: { padding: "6px 8px" } }, "\u56de\u5230\u8ab2\u7a0b\u5340"),
      ]),
    );

    const grid = el("div", { className: "grid-3", style: { marginTop: "14px" } });
    for (const c of group) grid.appendChild(CourseCard(c));

    block.appendChild(grid);
    list.appendChild(block);
  }
  renderSelected();

  wrap.appendChild(list);
  section.appendChild(wrap);
  return section;
}
