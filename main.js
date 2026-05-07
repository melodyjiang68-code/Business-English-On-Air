import { banners, courses, freeResources, scenarioLinks } from "./data.js";
import { Navbar } from "./components/Navbar.js";
import { HeroCarousel } from "./components/HeroCarousel.js";
import { CourseSection } from "./components/CourseSection.js";
import { ScenarioBrowser } from "./components/ScenarioBrowser.js";
import { FreeResources } from "./components/FreeResources.js";
import { Footer } from "./components/Footer.js";
import { mountSectionReveal } from "./components/SectionReveal.js";
import { el } from "./components/utils/dom.js";

const app = document.querySelector("#app");

const page = el("div", { className: "page" });
page.appendChild(el("div", { className: "bg-glow", "aria-hidden": "true" }));

page.appendChild(
  Navbar({
    logoSrc: "./images/logo-official.png",
    links: scenarioLinks,
  }),
);

const main = el("main", { id: "main" });

main.appendChild(
  el("section", { className: "hero" }, [
    el("div", { className: "container" }, [
      HeroCarousel({
        banners,
        ariaLabel: "Homepage Banner",
      }),
    ]),
  ]),
);

main.appendChild(
  CourseSection({
    id: "featured",
    title: "\u73fe\u6b63\u52df\u8cc7\u4e2d",
    kicker: "Featured Courses",
    description:
      "\u73fe\u5728\u6700\u63a8\u85a6\u4f60\u512a\u5148\u5b78\u7684\u8ab2\u7a0b\u3002\u5f9e\u8077\u5834\u8868\u9054\u3001\u5c08\u696d\u5206\u6790\u5230\u82f1\u6587\u8a9e\u611f\uff0c\u627e\u5230\u6700\u9069\u5408\u4f60\u76ee\u524d\u968e\u6bb5\u7684\u5b78\u7fd2\u5165\u53e3\u3002",
    courses: courses.filter((c) => c.section === "featured"),
    grid: "grid-3",
  }),
);

main.appendChild(
  CourseSection({
    id: "classic",
    title: "\u7d93\u5178\u8ab2\u7a0b",
    kicker: "Classic Courses",
    description:
      "\u9577\u671f\u53d7\u5230\u5b78\u54e1\u9078\u64c7\u7684\u6838\u5fc3\u8ab2\u7a0b\uff0c\u9069\u5408\u60f3\u7a69\u5b9a\u88dc\u5f37\u82f1\u6587\u57fa\u790e\u8207\u5c08\u696d\u8868\u9054\u7684\u4eba\u3002",
    courses: courses.filter((c) => c.section === "classic").slice(0, 3),
    grid: "grid-3",
  }),
);

main.appendChild(
  ScenarioBrowser({
    scenarios: scenarioLinks,
    courses,
  }),
);

main.appendChild(FreeResources({ id: "free-resources", items: freeResources }));

page.appendChild(main);
page.appendChild(
  Footer({
    logoSrc: "./images/logo-official.png",
    scenarioLinks,
  }),
);

app?.appendChild(page);
mountSectionReveal();

