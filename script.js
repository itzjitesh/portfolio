document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ── year ── */
$("#year").textContent = new Date().getFullYear();

/* ── live New Delhi clock ── */
const clock = $("#clock");
const tick = () => {
  const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
  clock.textContent = `New Delhi · ${t.toUpperCase()} IST`;
};
tick(); setInterval(tick, 30000);

/* ── toast + copy ── */
const toast = $("#toast");
let toastTimer;
function say(msg) {
  toast.textContent = msg;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 2000);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); say("Email copied ✓"); }
  catch { location.href = `mailto:${text}`; }
}
$$("[data-copy]").forEach((b) => b.addEventListener("click", () => copy(b.dataset.copy)));

/* ── theme ── */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === "dark" ? "#0c0c0b" : "#f6f5f1";
  try { localStorage.setItem("theme", t); } catch {}
}
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("#theme").addEventListener("click", toggleTheme);

/* ── bar border on scroll + active nav ── */
const bar = $(".bar");
addEventListener("scroll", () => bar.classList.toggle("scrolled", scrollY > 8), { passive: true });
const navLinks = $$(".bar-nav a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["work", "about", "experience", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

/* ── reveal on scroll ── */
const revealTargets = $$(".case, .earlier, .about-grid, .now, .xp-row, .stack, .contact-grid");
revealTargets.forEach((el) => el.classList.add("rv"));
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
}, { threshold: 0.08 });
revealTargets.forEach((el) => ro.observe(el));

/* ── page-load simulator ── */
(() => {
  const pg = $("#pg"), range = $("#sim-range"), play = $("#sim-play");
  const rTime = $("#r-time"), rLcp = $("#r-lcp"), rCls = $("#r-cls");
  const els = $$("[data-t-before]", pg);
  const tabs = $$(".seg button");
  let mode = "before", raf;

  function render() {
    const t = +range.value;
    els.forEach((el) => el.classList.toggle("shown", t >= +el.dataset["t" + (mode === "before" ? "Before" : "After")]));
    const lcpAt = mode === "before" ? 4000 : 2400;
    // before: banner pushes content down when it arrives. after: space reserved from the start.
    pg.classList.toggle("reserve", mode === "after");
    pg.classList.toggle("shifted", mode === "before" && t >= 2200);
    rTime.textContent = (t / 1000).toFixed(2) + "s";
    if (t >= lcpAt) {
      rLcp.textContent = (lcpAt / 1000).toFixed(1) + "s";
      rLcp.className = lcpAt <= 2500 ? "good" : "bad";
    } else { rLcp.textContent = "—"; rLcp.className = ""; }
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

  // auto-play once when it scrolls into view
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.5 }).observe($(".sim"));
})();

/* ── command palette ── */
(() => {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  $("#kbd-mod").textContent = isMac ? "⌘" : "Ctrl";
  const pal = $("#palette"), input = $("#palette-input"), list = $("#palette-list");
  const go = (id) => () => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  const open = (u) => () => window.open(u, "_blank", "noopener");
  const cmds = [
    ["Selected work", "jump", go("work")],
    ["Case study: MediaTek performance", "jump", go("mediatek")],
    ["Case study: Vitals Copilot (AI)", "jump", go("vitals-copilot")],
    ["About", "jump", go("about")],
    ["Experience", "jump", go("experience")],
    ["Contact", "jump", go("contact")],
    ["Copy email address", "action", () => copy("singhjitesh469@gmail.com")],
    ["Open LinkedIn", "link", open("https://linkedin.com/in/singhjitesh")],
    ["Open GitHub", "link", open("https://github.com/itzjitesh")],
    ["Toggle dark mode", "action", toggleTheme],
  ];
  let shown = cmds, sel = 0, lastFocus;

  function draw() {
    list.innerHTML = "";
    shown.forEach(([label, kind], i) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(i === sel));
      li.innerHTML = `<span></span><span>${kind}</span>`;
      li.firstChild.textContent = label;
      li.addEventListener("mousemove", () => { if (sel !== i) { sel = i; draw(); } });
      li.addEventListener("click", () => exec(i));
      list.appendChild(li);
    });
  }
  function exec(i) { const c = shown[i]; if (!c) return; close(); c[2](); }
  function openPal() {
    lastFocus = document.activeElement;
    pal.hidden = false; input.value = ""; shown = cmds; sel = 0; draw();
    input.focus();
  }
  function close() { pal.hidden = true; lastFocus && lastFocus.focus && lastFocus.focus(); }

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    shown = cmds.filter(([l]) => l.toLowerCase().includes(q)); sel = 0; draw();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(shown.length, 1); draw(); }
    if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(shown.length, 1); draw(); }
    if (e.key === "Enter") { e.preventDefault(); exec(sel); }
  });
  pal.addEventListener("click", (e) => { if (e.target === pal) close(); });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : close(); }
    if (e.key === "Escape" && !pal.hidden) close();
  });
  $("#open-palette").addEventListener("click", openPal);
  $("#open-menu").addEventListener("click", openPal);
})();
