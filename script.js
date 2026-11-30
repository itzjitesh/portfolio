const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

/* Nav: hairline on scroll, active link, mobile menu */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 4), { passive: true });

const toggle = $("#nav-toggle"), links = $("#nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
$$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const navLinks = $$(".nav-links a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["work", "about", "experience", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

/* Copy email */
const toast = $("#toast");
let toastTimer;
$$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    toast.textContent = "Email address copied";
    toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("on"), 1800);
  } catch { location.href = "mailto:" + b.dataset.copy; }
}));

/* Gentle reveal */
const revealEls = $$(".hero-stats, .section-head, .tile, .more, .statement, .about-grid, .role, .cap-grid, .credentials, .form");
revealEls.forEach((el) => el.classList.add("reveal"));
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
revealEls.forEach((el) => ro.observe(el));

/* Before / after page-load comparison */
(() => {
  const pg = $("#pg"), range = $("#sim-range"), play = $("#sim-play");
  const rTime = $("#r-time"), rLcp = $("#r-lcp"), rCls = $("#r-cls");
  const els = $$("[data-t-before]", pg);
  const tabs = $$(".segmented button");
  let mode = "before", raf;

  function render() {
    const t = +range.value;
    els.forEach((el) => el.classList.toggle("shown", t >= +el.dataset[mode === "before" ? "tBefore" : "tAfter"]));
    const lcpAt = mode === "before" ? 4000 : 2400;
    pg.classList.toggle("reserve", mode === "after");
    pg.classList.toggle("shifted", mode === "before" && t >= 2200);
    rTime.textContent = (t / 1000).toFixed(1) + "s";
    if (t >= lcpAt) { rLcp.textContent = (lcpAt / 1000).toFixed(1) + "s"; rLcp.className = lcpAt <= 2500 ? "good" : "bad"; }
    else { rLcp.textContent = "—"; rLcp.className = ""; }
    const cls = mode === "before" ? (t >= 2200 ? 0.16 : 0) : (t >= 800 ? 0.06 : 0);
    rCls.textContent = cls.toFixed(2);
    rCls.className = cls === 0 ? "" : cls <= 0.1 ? "good" : "bad";
  }
  function run() {
    cancelAnimationFrame(raf);
    const start = performance.now();
    const step = (now) => {
      range.value = Math.min(4500, now - start);
      render();
      if (+range.value < 4500) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  tabs.forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    tabs.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    run();
  }));
  range.addEventListener("input", () => { cancelAnimationFrame(raf); render(); });
  play.addEventListener("click", run);
  render();
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.5 }).observe($(".compare"));
})();
