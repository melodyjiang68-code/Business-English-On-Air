import { el } from "./utils/dom.js";

function iconChevron() {
  return el("svg", { className: "chev", viewBox: "0 0 24 24", "aria-hidden": "true" }, [
    el("path", {
      d: "M6.7 9.3a1 1 0 0 1 1.4 0L12 13.2l3.9-3.9a1 1 0 1 1 1.4 1.4l-4.6 4.6a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4Z",
      fill: "currentColor",
    }),
  ]);
}

export function Navbar({ logoSrc, links }) {
  const nav = el("header", { className: "nav" });
  const inner = el("div", { className: "container nav-inner" });

  const brandImg = el("img", {
    src: logoSrc,
    alt: "\u82f1\u8a9e\u5546\u5b78\u9662 English Business On Air",
    onError: (e) => {
      const host = e.currentTarget?.closest?.(".brand");
      if (host) host.classList.add("is-fallback");
    },
  });

  const brand = el("a", { className: "brand", href: "#" }, [
    brandImg,
    el("span", { className: "brand-title" }, "\u82f1\u8a9e\u5546\u5b78\u9662"),
  ]);

  const dropdownOpen = { value: false };
  const mobileOpen = { value: false };

  const dropdown = el("div", { className: "dropdown", dataset: { open: "false" } });
  const trigger = el("button", { className: "nav-link dropdown-trigger", type: "button" }, [
    "\u5b78\u7fd2\u60c5\u5883",
    iconChevron(),
  ]);

  const menu = el(
    "div",
    { className: "dropdown-menu", role: "menu", "aria-label": "\u5b78\u7fd2\u60c5\u5883" },
    links.map((x) =>
      el("a", { className: "dropdown-item", href: `#${x.id}`, role: "menuitem" }, x.label),
    ),
  );

  function setDropdown(open) {
    dropdownOpen.value = open;
    dropdown.dataset.open = open ? "true" : "false";
  }

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    setDropdown(!dropdownOpen.value);
  });

  dropdown.appendChild(trigger);
  dropdown.appendChild(menu);

  const linksRow = el("nav", { className: "nav-links", "aria-label": "\u4e3b\u9078\u55ae" }, [
    el("a", { className: "nav-link", href: "#featured" }, "\u6240\u6709\u8ab2\u7a0b"),
    dropdown,
    el("a", { className: "nav-link", href: "#free-resources" }, "\u514d\u8cbb\u8cc7\u6e90"),
    el("a", { className: "nav-link", href: "/free/live" }, "\u514d\u8cbb\u76f4\u64ad"),
  ]);

  const actions = el("div", { className: "nav-actions" }, [
    el("a", { className: "btn", href: "/login" }, "\u767b\u5165"),
    el("a", { className: "btn btn-primary", href: "/signup" }, "\u8a3b\u518a"),
    el("button", { className: "hamburger", type: "button", "aria-label": "\u958b\u555f\u9078\u55ae" }, [
      el("span", { className: "lines", "aria-hidden": "true" }, [
        el("span"),
        el("span"),
        el("span"),
      ]),
    ]),
  ]);

  inner.appendChild(brand);
  inner.appendChild(linksRow);
  inner.appendChild(actions);
  nav.appendChild(inner);

  const backdrop = el("div", { className: "mobile-sheet-backdrop", dataset: { open: "false" } });
  const sheet = el("div", { className: "mobile-sheet", dataset: { open: "false" } });

  function setMobile(open) {
    mobileOpen.value = open;
    backdrop.dataset.open = open ? "true" : "false";
    sheet.dataset.open = open ? "true" : "false";
    document.documentElement.style.overflow = open ? "hidden" : "";
  }

  const closeBtn = el("button", { className: "mobile-close", type: "button" }, "\u2715");
  closeBtn.addEventListener("click", () => setMobile(false));
  backdrop.addEventListener("click", () => setMobile(false));

  const mobileNav = el("div", { className: "mobile-nav" }, [
    el("a", { href: "#featured" }, "\u6240\u6709\u8ab2\u7a0b"),
    el("div", { className: "mobile-subhead" }, "\u5b78\u7fd2\u60c5\u5883"),
    ...links.map((x) => el("a", { href: `#${x.id}` }, x.label)),
    el("a", { href: "#free-resources" }, "\u514d\u8cbb\u8cc7\u6e90"),
    el("a", { href: "/free/live" }, "\u514d\u8cbb\u76f4\u64ad"),
    el("a", { href: "/login" }, "\u767b\u5165"),
    el("a", { href: "/signup" }, "\u8a3b\u518a"),
  ]);

  mobileNav.addEventListener("click", (e) => {
    const a = e.target?.closest?.("a");
    if (!a) return;
    if (String(a.getAttribute("href") || "").startsWith("#")) setMobile(false);
  });

  sheet.appendChild(
    el("div", { className: "mobile-sheet-inner" }, [
      el("div", { className: "mobile-top" }, [
        el("div", { className: "brand" }, [el("img", { src: logoSrc, alt: "\u82f1\u8a9e\u5546\u5b78\u9662" })]),
        closeBtn,
      ]),
      mobileNav,
    ]),
  );

  actions.querySelector(".hamburger")?.addEventListener("click", () => setMobile(true));

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 4);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function onDocClick(e) {
    if (!dropdown.contains(e.target)) setDropdown(false);
  }
  document.addEventListener("click", onDocClick);

  function onKey(e) {
    if (e.key === "Escape") {
      setDropdown(false);
      setMobile(false);
    }
  }
  document.addEventListener("keydown", onKey);

  return el("div", {}, [nav, backdrop, sheet]);
}

