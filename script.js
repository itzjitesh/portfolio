const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EMAIL = "singhjitesh469@gmail.com";
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ── basics: year, clock ── */
$("#year").textContent = new Date().getFullYear();
const clock = $("#clock");
const tickClock = () => {
  const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
  clock.textContent = `New Delhi · ${t.toUpperCase()} IST`;
};
tickClock(); setInterval(tickClock, 30000);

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
  try { await navigator.clipboard.writeText(text); say("✓ email copied to clipboard"); }
  catch { location.href = `mailto:${text}`; }
}
$$("[data-copy]").forEach((b) => b.addEventListener("click", () => copy(b.dataset.copy)));

/* ── theme ── */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === "dark" ? "#0b0d12" : "#f6f6f2";
  try { localStorage.setItem("theme", t); } catch {}
}
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("#theme").addEventListener("click", toggleTheme);

/* ── scroll: bar border, progress, active nav ── */
const bar = $(".bar"), prog = $("#progress");
const onScroll = () => {
  bar.classList.toggle("scrolled", scrollY > 8);
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const navLinks = $$(".bar-nav a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["work", "skills", "experience", "terminal", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

/* ── reveal + counters ── */
const revealTargets = $$(".case, .earlier, .skills-grid, .certs, .xp, .beyond, .term, .about-grid, .contact-grid");
revealTargets.forEach((el) => el.classList.add("rv"));
function countUp(el) {
  const end = +el.dataset.count;
  if (reduceMotion) { el.textContent = end; return; }
  const t0 = performance.now(), dur = 1100;
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    ro.unobserve(e.target);
  });
}, { threshold: 0.08 });
revealTargets.forEach((el) => ro.observe(el));

/* ═════════ HERO CODE WINDOW ═════════ */
(() => {
  const k = (s) => `<span class="c-kw">${s}</span>`, f = (s) => `<span class="c-fn">${s}</span>`;
  const s = (x) => `<span class="c-str">"${x}"</span>`, n = (x) => `<span class="c-num">${x}</span>`;
  const t = (x) => `<span class="c-type">${x}</span>`, c = (x) => `<span class="c-cm">${x}</span>`;
  const p = (x) => `<span class="c-dim">${x}</span>`, cy = (x) => `<span class="c-cyan">${x}</span>`;
  const files = {
    profile: { lang: "TypeScript", lines: [
      c("// profile.ts — the short version"),
      `${k("const")} ${f("jitesh")}${p(":")} ${t("Developer")} ${p("=")} ${p("{")}`,
      `  ${cy("role")}${p(":")} ${s("Senior Web Developer")}${p(",")}`,
      `  ${cy("company")}${p(":")} ${s("The Hustler Collective")}${p(",")}`,
      `  ${cy("based")}${p(":")} ${s("New Delhi, IN")}${p(",")}`,
      `  ${cy("since")}${p(":")} ${n("2022")}${p(",")}`,
      `  ${cy("promotions")}${p(":")} ${n("2")}${p(",")}`,
      `  ${cy("bestWin")}${p(":")} ${p("{")} ${cy("lcp")}${p(":")} ${s("4.0s → 2.4s")}${p(",")} ${cy("views")}${p(":")} ${s("1M+")} ${p("}")}${p(",")}`,
      `  ${cy("building")}${p(":")} ${p("[")}${s("Novels to Skip")}${p(",")} ${s("Vitals Copilot")}${p("]")}${p(",")}`,
      `  ${cy("openToWork")}${p(":")} ${k("true")}${p(",")}`,
      `${p("};")}`,
      "",
      `${k("export default")} ${f("jitesh")}${p(";")}`,
    ]},
    stack: { lang: "JSON", lines: [
      p("{"),
      `  ${cy('"frontend"')}${p(":")} ${p("[")}${s("React")}${p(",")} ${s("JavaScript ES6+")}${p(",")} ${s("HTML5")}${p(",")} ${s("CSS3")}${p("],")}`,
      `  ${cy('"backend"')}${p(":")}  ${p("[")}${s("Node.js")}${p(",")} ${s("Express")}${p(",")} ${s("PHP")}${p(",")} ${s("REST")}${p("],")}`,
      `  ${cy('"data"')}${p(":")}     ${p("[")}${s("MongoDB")}${p(",")} ${s("Mongoose")}${p("],")}`,
      `  ${cy('"cms"')}${p(":")}      ${p("[")}${s("HubSpot CMS")}${p("],")}`,
      `  ${cy('"perf"')}${p(":")}     ${p("[")}${s("Core Web Vitals")}${p(",")} ${s("Lighthouse")}${p(",")} ${s("SEO")}${p("],")}`,
      `  ${cy('"ship"')}${p(":")}     ${p("[")}${s("Git")}${p(",")} ${s("IIS")}${p(",")} ${s("Render")}${p(",")} ${s("Netlify")}${p("],")}`,
      `  ${cy('"certified"')}${p(":")} ${p("[")}${s("HubSpot CMS")}${p(",")} ${s("Node.js REST APIs")}${p("]")}`,
      p("}"),
    ]},
    now: { lang: "Markdown", lines: [
      `${k("#")} ${f("Now")} ${c("— Nov 2026")}`,
      "",
      `${k("-")} Working through JavaScript, basics ${p("→")} advanced`,
      `${k("-")} Growing ${t("Novels to Skip")} into a real reader community`,
      `${k("-")} Planning ${t("Vitals Copilot")}, an AI perf auditor`,
      `${k("-")} Leading front-end builds at ${t("THC")}`,
      "",
      `${k(">")} ${c("measure, change one thing, measure again")}`,
    ]},
  };
  const view = $("#code-view"), lang = $("#code-lang"), tabs = $$(".win-tabs button");
  let timer;
  function show(name, animate = true) {
    clearTimeout(timer);
    const file = files[name];
    lang.textContent = file.lang;
    view.innerHTML = "";
    let i = 0;
    const add = () => {
      const line = document.createElement("span");
      line.className = "ln";
      line.innerHTML = file.lines[i] || " ";
      view.appendChild(line);
      i++;
      if (i < file.lines.length) timer = setTimeout(add, animate && !reduceMotion ? 55 : 0);
      else line.insertAdjacentHTML("beforeend", '<span class="cursor"></span>');
    };
    add();
  }
  tabs.forEach((b) => b.addEventListener("click", () => {
    tabs.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    show(b.dataset.file);
  }));
  setTimeout(() => show("profile"), reduceMotion ? 0 : 450);
})();

/* ═════════ NOVELS TO SKIP — FEATURE EXPLORER ═════════ */
(() => {
  const data = {
    readers: ["// for readers", [
      "<b>Verdicts</b> on every book: Skip it, Skim it or Read it, plus the hours you save",
      "<b>Spoiler-safe</b> story, with the ending hidden behind a reveal button",
      "<b>⌘K quick search</b> from anywhere, with keyboard navigation and recent searches",
      "<b>Shelves</b>: want to read, reading, finished, skipped. Likes, 1–5 ratings and comments",
      "<b>Reading settings</b>: text size, serif or sans, Paper, Sepia or Night pages",
      "<b>Infinite scroll</b> with filters by verdict and genre and six sort orders",
    ]],
    writers: ["// for writers", [
      "<b>Anyone signed up</b> can write a summary. It goes to a review queue first",
      "<b>Drafts autosave</b> in the browser, so nothing is lost",
      "<b>Suggest an edit</b> on any live summary instead of editing it directly",
      "<b>Your submissions</b> page shows the status of everything sent, with admin notes",
      "<b>Optional AI draft</b>: enter a title and get every field pre-filled to rewrite",
    ]],
    admins: ["// for admins", [
      "<b>Dashboard</b> with live stats and a queue of new summaries",
      "<b>Publish, edit or send back</b> with a reason the writer can see",
      "<b>Side-by-side diffs</b> for edit suggestions (try the demo below)",
      "<b>Stale-edit warning</b> when a summary changed after a suggestion was made",
      "<b>Feature</b> books on the home page, promote or suspend users",
    ]],
    ai: ["// ai features (Gemini or Claude)", [
      "<b>Ask about this book</b>: chat grounded in the summary, and it keeps the ending hidden",
      "<b>Find your next read</b>: describe a mood, get 3–5 picks from the site's own library",
      "<b>AI drafts</b> for writers on the Write page",
      "<b>Rate-limited</b> per hour, with lower limits for guests",
      "<b>Optional</b>: the app works fully without an AI key",
    ]],
    security: ["// under the hood", [
      "<b>httpOnly cookie sessions</b> with JWT, bcrypt-hashed passwords",
      "<b>Rate-limited</b> login and sign-up, Helmet headers with a content security policy",
      "<b>zod validation</b> on every input",
      "<b>Server-rendered SEO</b>: Open Graph, JSON-LD, sitemap.xml and robots.txt",
      "<b>Automated tests</b> with node:test and supertest, one-click Render blueprint",
    ]],
  };
  const panel = $("#ex-panel"), tabs = $$(".ex-tabs button");
  const render = (key) => {
    const [title, items] = data[key];
    panel.innerHTML = `<h4>${title}</h4><ul>${items.map((x, i) => `<li style="animation-delay:${i * 45}ms">${x}</li>`).join("")}</ul>`;
  };
  tabs.forEach((b) => b.addEventListener("click", () => {
    tabs.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    render(b.dataset.ex);
  }));
  render("readers");

  // moderation diff demo
  const diff = $(".diff"), status = $("#diff-status");
  $$("[data-diff]").forEach((b) => b.addEventListener("click", () => {
    const pub = b.dataset.diff === "publish";
    const already = diff.classList.contains(pub ? "published" : "declined");
    diff.classList.remove("published", "declined");
    status.className = "diff-status";
    if (already) { status.textContent = "pending review"; return; }
    diff.classList.add(pub ? "published" : "declined");
    status.classList.add(pub ? "ok" : "no");
    status.textContent = pub ? "✓ published · click again to reset" : "✕ declined · click again to reset";
  }));
})();

/* ═════════ PAGE-LOAD SIMULATOR ═════════ */
(() => {
  const pg = $("#pg"), range = $("#sim-range"), play = $("#sim-play");
  const rTime = $("#r-time"), rLcp = $("#r-lcp"), rCls = $("#r-cls");
  const els = $$("[data-t-before]", pg);
  const tabs = $$(".seg button");
  let mode = "before", raf;

  function render() {
    const t = +range.value;
    els.forEach((el) => el.classList.toggle("shown", t >= +el.dataset[mode === "before" ? "tBefore" : "tAfter"]));
    const lcpAt = mode === "before" ? 4000 : 2400;
    pg.classList.toggle("reserve", mode === "after");
    pg.classList.toggle("shifted", mode === "before" && t >= 2200);
    rTime.textContent = (t / 1000).toFixed(2) + "s";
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
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: 0.5 }).observe($(".sim"));
})();

/* ═════════ SKILLS ═════════ */
const SKILLS = [
  ["HTML5 & semantic markup", "frontend", 3, "Every project since 2022. Semantic HTML and basic WCAG accessibility."],
  ["CSS3 & responsive design", "frontend", 3, "Campaign pages at THC, HubSpot themes at Webplant, this site's hand-written CSS."],
  ["JavaScript (ES6+)", "frontend", 3, "Daily at work. Currently working through it from basics to advanced to deepen the fundamentals."],
  ["React", "frontend", 2, "Responsive apps at THC and the Novels to Skip front end (React 18, Router, TanStack Query)."],
  ["jQuery", "frontend", 2, "HubSpot builds and legacy client sites."],
  ["Bootstrap", "frontend", 2, "Fast, consistent layouts on client projects."],
  ["HubSpot CMS", "frontend", 2, "Certified. Landing pages, blog and template migrations at The Webplant."],
  ["Node.js", "backend", 1, "Novels to Skip API, plus internships at JanBask and Tann Mann Gaadi. Deepening now."],
  ["Express", "backend", 1, "MVC REST APIs at JanBask and the Novels to Skip server."],
  ["MongoDB & Mongoose", "backend", 1, "Novels to Skip's five data models on Atlas, plus CRUD work in internships."],
  ["PHP", "backend", 2, "PHP back ends and API integrations on THC projects."],
  ["REST API integration", "backend", 2, "Front ends talking to PHP and Node/Express services."],
  ["SQL (basics)", "backend", 1, "Core concepts. Most of my data work has been in MongoDB."],
  ["Core Web Vitals", "perf", 3, "LCP 4.0s → 2.4s and CLS 0.16 → 0.06 on the 1M+ view MediaTek page."],
  ["Lighthouse audits", "perf", 3, "The first step before every performance fix."],
  ["SEO (technical basics)", "perf", 2, "Meta tags, JSON-LD and sitemaps, including server-rendered SEO in Novels to Skip."],
  ["Cross-browser testing", "perf", 2, "Part of every campaign release."],
  ["Git & GitHub", "tools", 3, "Daily Git workflows and code reviews at THC. 25+ public repos."],
  ["VS Code", "tools", 3, "Home base."],
  ["Microsoft IIS", "tools", 2, "Production deployments and release operations at THC."],
  ["Postman", "tools", 2, "Testing and debugging APIs."],
  ["Render & Netlify", "tools", 2, "Novels to Skip runs on Render. This portfolio runs on Netlify."],
  ["MongoDB Compass", "tools", 1, "Inspecting and debugging data."],
];
(() => {
  const grid = $("#skills-grid"), detail = $("#skill-detail");
  const catName = { frontend: "frontend", backend: "backend", perf: "performance", tools: "tools" };
  const lvlName = { 3: "daily use", 2: "shipped with it", 1: "familiar / growing" };
  grid.innerHTML = SKILLS.map(([name, cat, lvl], i) =>
    `<button class="skill" data-cat="${cat}" data-level="${lvl}" data-i="${i}">
       <span class="skill-top"><span class="skill-name">${esc(name)}</span><span class="skill-cat">${catName[cat]}</span></span>
       <span class="meter"><i></i></span>
     </button>`).join("");
  const showDetail = (i) => {
    const [name, , lvl, note] = SKILLS[i];
    const col = lvl === 3 ? "c-str" : lvl === 2 ? "c-fn" : "c-type";
    detail.innerHTML = `<span class="c-fn">${esc(name)}</span> <span class="${col}">[${lvlName[lvl]}]</span> <span class="c-cm">→</span> ${esc(note)}`;
  };
  $$(".skill", grid).forEach((el) => {
    ["mouseenter", "focus", "click"].forEach((ev) => el.addEventListener(ev, () => {
      $$(".skill.on", grid).forEach((x) => x.classList.remove("on"));
      el.classList.add("on");
      showDetail(+el.dataset.i);
    }));
  });
  const btns = $$(".filters button");
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const f = b.dataset.filter;
    $$(".skill", grid).forEach((el) => el.classList.toggle("dim", f !== "all" && el.dataset.cat !== f));
  }));
})();

/* ═════════ TERMINAL ═════════ */
const term = (() => {
  const out = $("#term-out"), input = $("#term-input"), form = $("#term-form");
  const hist = []; let hi = 0;
  const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text || href.replace(/^https?:\/\//, "")}</a>`;
  const C = {
    help: () => `available commands:
  <span class="c-fn">whoami</span>       who I am, in one breath
  <span class="c-fn">projects</span>     what I've built
  <span class="c-fn">novels</span>       deep-dive: Novels to Skip
  <span class="c-fn">perf</span>         the MediaTek performance story
  <span class="c-fn">skills</span>       stack, honestly rated
  <span class="c-fn">experience</span>   where I've worked
  <span class="c-fn">education</span>    degrees and results
  <span class="c-fn">contact</span>      ways to reach me
  <span class="c-fn">email</span>        copy my email address
  <span class="c-fn">theme</span>        switch light / dark
  <span class="c-fn">goto</span> &lt;section&gt; scroll to work | skills | experience | contact
  <span class="c-fn">clear</span>        clear the screen
<span class="c-cm">// tip: there's at least one hidden command</span>`,
    whoami: () => `<span class="c-str">Jitesh Singh</span> · Senior Web Developer @ The Hustler Collective · New Delhi
Front-end lead for high-traffic campaign pages. Core Web Vitals nerd.
Builds full-stack apps on the side. Chemistry graduate who stayed curious.`,
    projects: () => `<span class="c-num">01</span> Novels to Skip   <span class="c-str">live</span>   React + Express + MongoDB, AI features  ${link("https://bookskips.onrender.com")}
<span class="c-num">02</span> MediaTek page    <span class="c-str">shipped</span> 1M+ views, LCP 4.0s → 2.4s
<span class="c-num">03</span> Vitals Copilot   <span class="c-type">planned</span> AI Core Web Vitals auditor
<span class="c-num">04</span> TOD              <span class="c-str">live</span>   Node + Express app  ${link("https://tod.onrender.com")}
<span class="c-cm">// run "novels" or "perf" for the deep-dives</span>`,
    novels: () => `<span class="c-fn">Novels to Skip</span> · "Read the summary. Skip the book."
  stack    React 18, Vite, TanStack Query | Node 22, Express, Mongoose, zod
  library  30 starter summaries, seeded once on first boot
  flow     write → admin review queue → publish (or send back with a reason)
  ai       ask-about-this-book chat, next-read picks, AI drafts (Gemini / Claude)
  secure   httpOnly JWT cookies, bcrypt, Helmet CSP, rate limits
  live     ${link("https://bookskips.onrender.com")}  <span class="c-cm">(free tier, may take ~30s to wake)</span>
  code     ${link("https://github.com/itzjitesh/Novels-to-Skip")}`,
    perf: () => `<span class="c-fn">MediaTek campaign page</span> · 1M+ views
  LCP   <span class="c-err">4.0s</span> → <span class="c-str">2.4s</span>   (−40%)
  CLS   <span class="c-err">0.16</span> → <span class="c-str">0.06</span>   (−62%)
  load  −30%
  how   optimised + preloaded hero image, critical CSS, lazy-loading, deferred JS, reserved space
<span class="c-cm">// scroll to the case study and drag the slider to watch it load</span>`,
    skills: () => {
      const g = (lvl) => SKILLS.filter((s) => s[2] === lvl).map((s) => s[0]).join(", ");
      return `<span class="c-str">daily use</span>        ${g(3)}
<span class="c-fn">shipped with it</span>  ${g(2)}
<span class="c-type">familiar/growing</span> ${g(1)}`;
    },
    experience: () => `<span class="c-num">2024–now</span>  The Hustler Collective   Junior → Web Developer → <span class="c-str">Senior Web Developer</span>
<span class="c-num">2023–24</span>   The Webplant Pvt. Ltd.  Web Developer · HubSpot CMS
<span class="c-num">2023</span>      JanBask Consulting      Software Developer Intern (Node, Express, MongoDB)
<span class="c-num">2022–23</span>   The Tann Mann Gaadi     Full Stack Developer Intern`,
    education: () => `B.Sc. (H) Chemistry · Sri Venkateswara College, DU · 2019 · <span class="c-num">8.46 SGPA</span>
CBSE XII · GSV Sarvodaya Bal Vidyalaya, Delhi · 2016 · <span class="c-num">94%</span>`,
    contact: () => `email     <span class="c-str">${EMAIL}</span>  <span class="c-cm">(run "email" to copy)</span>
linkedin  ${link("https://linkedin.com/in/singhjitesh")}
github    ${link("https://github.com/itzjitesh")}`,
    email: () => { copy(EMAIL); return `<span class="c-str">✓</span> copied ${EMAIL}`; },
    theme: () => { toggleTheme(); return `theme → <span class="c-fn">${document.documentElement.dataset.theme}</span>`; },
    ls: () => `<span class="c-fn">work/</span>  <span class="c-fn">skills/</span>  <span class="c-fn">experience/</span>  <span class="c-fn">contact/</span>  resume.md  <span class="c-cm">.secrets</span>`,
    "cat resume.md": () => `<span class="c-cm"># the resume is spread across this page. try "experience" or "skills"</span>`,
    "cat .secrets": () => `<span class="c-err">permission denied</span> <span class="c-cm">// nice try</span>`,
    pwd: () => "/home/jitesh/portfolio",
    date: () => new Date().toString(),
    "sudo hire jitesh": () => `<span class="c-type">[sudo]</span> password for recruiter: ********
<span class="c-str">✓ access granted.</span> Opening a direct line…
  → ${EMAIL}  ·  ${link("https://linkedin.com/in/singhjitesh")}
<span class="c-cm">// or use the form at the bottom of the page</span>`,
    sudo: () => `<span class="c-err">usage:</span> sudo hire jitesh`,
    exit: () => `<span class="c-cm">// there's no escape. but there is a contact form.</span>`,
  };
  const names = Object.keys(C).filter((k) => !k.includes(" ")).concat(["goto", "clear"]);

  function print(html, cls) {
    const d = document.createElement("div");
    if (cls) d.className = cls;
    d.innerHTML = html;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  function run(raw) {
    const cmd = raw.trim().replace(/\s+/g, " ");
    print(esc(cmd), "cmd");
    if (!cmd) return;
    hist.push(cmd); hi = hist.length;
    const lc = cmd.toLowerCase();
    if (lc === "clear") { out.innerHTML = ""; return; }
    if (lc.startsWith("goto")) {
      const target = lc.split(" ")[1];
      const el = target && document.getElementById(target);
      if (el) { el.scrollIntoView({ behavior: "smooth" }); print(`→ jumping to <span class="c-fn">${esc(target)}</span>`); }
      else print(`<span class="c-err">goto:</span> try work, skills, experience or contact`);
      return;
    }
    const fn = C[lc];
    print(fn ? fn() : `<span class="c-err">command not found:</span> ${esc(cmd)} <span class="c-cm">// type "help"</span>`);
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; }
    else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value.trim().toLowerCase();
      const m = names.filter((n) => n.startsWith(v));
      if (m.length === 1) input.value = m[0];
      else if (m.length > 1) print(m.join("   "), "");
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.innerHTML = ""; }
  });
  $$(".term-chips button").forEach((b) => b.addEventListener("click", () => { run(b.dataset.cmd); input.focus({ preventScroll: true }); }));
  $("#term").addEventListener("click", (e) => { if (!e.target.closest("a,button") && !getSelection().toString()) input.focus({ preventScroll: true }); });
  print(`<span class="c-cm">Last login: ${new Date().toDateString()} on ttys001</span>
Welcome. Type <span class="c-str">help</span> or click a command below.`);
  return { run };
})();

/* ═════════ COMMAND PALETTE ═════════ */
(() => {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  $("#kbd-mod").textContent = isMac ? "⌘" : "Ctrl";
  const pal = $("#palette"), input = $("#palette-input"), list = $("#palette-list");
  const go = (id) => () => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  const open = (u) => () => window.open(u, "_blank", "noopener");
  const cmds = [
    ["Selected work", "jump", go("work")],
    ["Novels to Skip (full-stack app)", "jump", go("novels")],
    ["MediaTek performance case study", "jump", go("mediatek")],
    ["Vitals Copilot (AI, planned)", "jump", go("vitals-copilot")],
    ["Skills", "jump", go("skills")],
    ["Experience", "jump", go("experience")],
    ["Terminal", "jump", () => { go("terminal")(); setTimeout(() => $("#term-input").focus({ preventScroll: true }), 600); }],
    ["Contact", "jump", go("contact")],
    ["Open Novels to Skip live", "link", open("https://bookskips.onrender.com")],
    ["Copy email address", "action", () => copy(EMAIL)],
    ["Open LinkedIn", "link", open("https://linkedin.com/in/singhjitesh")],
    ["Open GitHub", "link", open("https://github.com/itzjitesh")],
    ["Toggle light / dark theme", "action", toggleTheme],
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
    if (!shown.length) list.innerHTML = `<li class="mono" style="color:var(--muted)">no matches</li>`;
  }
  function exec(i) { const c = shown[i]; if (!c) return; close(); c[2](); }
  function openPal() { lastFocus = document.activeElement; pal.hidden = false; input.value = ""; shown = cmds; sel = 0; draw(); input.focus(); }
  function close() { pal.hidden = true; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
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
