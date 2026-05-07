import { el } from "./utils/dom.js";

export function Footer({ logoSrc, scenarioLinks }) {
  const footer = el("footer", { className: "footer" });
  const wrap = el("div", { className: "container" });

  const scenario = scenarioLinks
    .filter((s) => s.id !== "free-resources")
    .map((s) => el("a", { href: `#${s.id}` }, s.label));

  const resources = [
    el("a", { href: "#free-resources" }, "\u514d\u8cbb\u8cc7\u6e90"),
    el("a", { href: "/free/live" }, "\u514d\u8cbb\u76f4\u64ad"),
    el("a", { href: "/free/trial" }, "\u514d\u8cbb\u8a66\u807d"),
    el("a", { href: "/free/youtube" }, "YouTube"),
  ];

  const contact = [
    el("a", { href: "/contact" }, "\u806f\u7d61\u6211\u5011"),
    el("a", { href: "/privacy" }, "\u96b1\u79c1\u6b0a\u653f\u7b56"),
    el("a", { href: "/terms" }, "\u670d\u52d9\u689d\u6b3e"),
  ];

  const social = [
    el("a", { href: "/social/youtube" }, "YouTube"),
    el("a", { href: "/social/instagram" }, "Instagram"),
    el("a", { href: "/social/facebook" }, "Facebook"),
  ];

  wrap.appendChild(
    el("div", { className: "footer-grid" }, [
      el("div", { className: "footer-brand" }, [
        el("img", { src: logoSrc, alt: "\u82f1\u8a9e\u5546\u5b78\u9662 English Business On Air" }),
        el("p", { className: "footer-tagline" }, "\u7528\u82f1\u6587\u7406\u89e3\u4e16\u754c\uff0c\u4e5f\u7528\u82f1\u6587\u8aaa\u6e05\u695a\u4f60\u7684\u5c08\u696d\u3002"),
      ]),
      el("div", { className: "footer-col" }, [
        el("h4", {}, "\u5b78\u7fd2\u60c5\u5883"),
        ...scenario,
      ]),
      el("div", { className: "footer-col" }, [
        el("h4", {}, "\u514d\u8cbb\u8cc7\u6e90"),
        ...resources,
      ]),
      el("div", { className: "footer-col" }, [
        el("h4", {}, "\u806f\u7d61\u8207\u793e\u7fa4"),
        ...contact,
        el("div", { style: { height: "10px" } }),
        ...social,
      ]),
    ]),
  );

  wrap.appendChild(
    el(
      "div",
      { className: "footer-meta" },
      `ù ${new Date().getFullYear()} English Business On Air. All rights reserved.`,
    ),
  );

  footer.appendChild(wrap);
  return footer;
}
