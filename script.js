const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const lerp = (a, b, t) => a + (b - a) * t;

/* ───────── Year + clock ───────── */
$("#year").textContent = new Date().getFullYear();
const clock = $("#clock");
const tickClock = () => {
  const t = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
  clock.textContent = `New Delhi · ${t.toUpperCase()}`;
};
tickClock(); setInterval(tickClock, 30000);

/* ───────── Intro curtain ───────── */
const curtain = $("#curtain");
let introDone = document.documentElement.classList.contains("no-intro") || reduce;
function startPage() {
  $$(".hero .reveal-up, .hero-title").forEach((el, i) => setTimeout(() => el.classList.add("in"), i * 90));
}
if (introDone) { startPage(); }
else {
  setTimeout(() => {
    curtain.classList.add("done");
    try { sessionStorage.setItem("intro", "1"); } catch {}
    setTimeout(startPage, 350);
    setTimeout(() => curtain.remove(), 1400);
  }, 1050);
}

/* ───────── Nav: solid / hide on scroll, mobile menu ───────── */
const nav = $("#nav");
let lastY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("solid", y > 40);
  nav.classList.toggle("hide", y > 700 && y > lastY && !menu.classList.contains("open"));
  lastY = y;
}, { passive: true });

const burger = $("#burger"), menu = $("#menu");
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("open")); }
  else { menu.classList.remove("open"); setTimeout(() => { if (!menu.classList.contains("open")) menu.hidden = true; }, 700); }
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });

/* ───────── Toast + copy ───────── */
const toast = $("#toast");
let toastT;
$$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    toast.textContent = "Email copied. Talk soon.";
    toast.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), 2000);
  } catch { location.href = "mailto:" + b.dataset.copy; }
}));

/* ───────── Hero: rotating word ───────── */
(() => {
  const el = $("#rotator");
  const words = ["effortless.", "fast.", "reliable.", "considered."];
  let i = 0;
  if (reduce) return;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("out"); el.classList.add("pre");
      void el.offsetWidth;
      el.classList.remove("pre");
    }, 450);
  }, 2800);
})();

/* ───────── Hero: interactive dot field ───────── */
(() => {
  const c = $("#dots"), ctx = c.getContext("2d");
  const hero = $(".hero");
  let w, h, dpr, pts = [], mx = -999, my = -999, visible = true, t = 0;
  const GAP = 30;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) pts.push({ x, y, ox: x, oy: y });
  }
  size(); addEventListener("resize", size);
  hero.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mx = my = -999; });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) loop(); }).observe(hero);
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const R = 150;
    for (const p of pts) {
      const dx = p.ox - mx, dy = p.oy - my, d = Math.hypot(dx, dy);
      let tx = p.ox, ty = p.oy, s = 1.1, a = .16;
      if (!reduce) ty += Math.sin(t * .0012 + p.ox * .012) * 2.2;
      if (d < R) {
        const f = 1 - d / R;
        tx += (dx / (d || 1)) * f * 18; ty += (dy / (d || 1)) * f * 18;
        s = 1.1 + f * 2.6; a = .16 + f * .7;
      }
      p.x = lerp(p.x, tx, .12); p.y = lerp(p.y, ty, .12);
      ctx.beginPath();
      ctx.fillStyle = d < R ? `rgba(255,107,91,${a})` : `rgba(20,33,61,${a})`;
      ctx.arc(p.x, p.y, s, 0, 6.283); ctx.fill();
    }
  }
  let raf;
  function loop(now = 0) {
    cancelAnimationFrame(raf);
    t = now; draw();
    if (visible && !reduce) raf = requestAnimationFrame(loop);
  }
  loop();
})();

/* ───────── Marquee with scroll velocity ───────── */
(() => {
  const track = $("#marquee");
  if (reduce) return;
  let x = 0, vel = 0, prev = scrollY;
  const step = () => {
    const dy = scrollY - prev; prev = scrollY;
    vel = lerp(vel, Math.min(Math.abs(dy) * .35, 14), .1);
    x -= .6 + vel;
    const half = track.scrollWidth / 2;
    if (-x >= half) x += half;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
})();

/* ───────── Reveal on scroll + counters ───────── */
function countUp(el) {
  const end = +el.dataset.count;
  if (reduce) { el.textContent = end; return; }
  const t0 = performance.now(), dur = 1600;
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    if (e.target.dataset.count) countUp(e.target);
    io.unobserve(e.target);
  });
}, { threshold: .15, rootMargin: "0px 0px -60px 0px" });
$$(".work-head, .contact-title, .stat-row, .nts-stats, .case-intro, .more-card, .creds > div, .contact-grid, .nts-copy, .deck-wrap").forEach((el) => {
  if (!el.matches(".work-head, .contact-title")) el.classList.add("fade");
  io.observe(el);
});
$$(".tl-item").forEach((el) => io.observe(el));

/* ───────── Statement: words light up as you scroll ───────── */
(() => {
  const st = $("#statement");
  const words = st.textContent.trim().split(/\s+/);
  st.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
  const spans = $$(".w", st);
  const update = () => {
    const r = st.getBoundingClientRect(), vh = innerHeight;
    const p = Math.max(0, Math.min(1, (vh * .82 - r.top) / (r.height + vh * .25)));
    const n = Math.round(p * spans.length);
    spans.forEach((s, i) => s.classList.toggle("lit", i < n));
  };
  addEventListener("scroll", update, { passive: true }); update();
})();

/* ───────── MediaTek: sticky story ───────── */
const visAnim = (() => {
  const timers = new WeakMap();
  const q = (c, id) => c.querySelector(`#${id}, [data-id="${id}"]`);
  function clear(c) { (timers.get(c) || []).forEach(clearTimeout); timers.set(c, []); }
  function later(c, fn, ms) { const id = setTimeout(fn, ms); timers.get(c).push(id); }
  function migrate(c) {
    clear(c);
    const fill = q(c, "mig-fill"), pct = q(c, "mig-pct");
    const t0 = performance.now(), dur = reduce ? 1 : 2200;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      fill.style.width = e * 100 + "%"; pct.textContent = Math.round(e * 100);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function setup(c) {
    clear(c);
    const items = $$(".checks li", c);
    items.forEach((li) => li.classList.remove("done"));
    items.forEach((li, i) => later(c, () => li.classList.add("done"), 250 + i * (reduce ? 0 : 420)));
  }
  function perf(c) {
    clear(c);
    const C = 314.16;
    const rings = [
      { ring: q(c, "g-lcp"), val: q(c, "v-lcp"), from: 4.0, to: 2.4, max: 5, fix: 1 },
      { ring: q(c, "g-cls"), val: q(c, "v-cls"), from: .16, to: .06, max: .25, fix: 2 },
      { ring: q(c, "g-load"), val: q(c, "v-load"), from: 0, to: 30, max: 100, fix: 0 },
    ];
    rings.forEach((r) => { r.ring.style.transition = "none"; r.ring.style.strokeDashoffset = C * (1 - r.from / r.max); r.val.textContent = r.from.toFixed(r.fix); });
    const t0 = performance.now() + 300, dur = reduce ? 1 : 1800;
    const tick = (now) => {
      const p = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
      rings.forEach((r) => {
        const v = r.from + (r.to - r.from) * e;
        r.ring.style.strokeDashoffset = C * (1 - v / r.max);
        r.val.textContent = v.toFixed(r.fix);
      });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const fns = [migrate, setup, perf];
  return (i, c) => fns[i](c);
})();

(() => {
  const stage = $("#stage"), steps = $$(".step"), visEls = $$(".vis", stage);
  let current = -1;
  // mobile: clone each visual into its step
  steps.forEach((step, i) => {
    const holder = document.createElement("div");
    holder.className = "mobile-vis";
    const clone = visEls[i].cloneNode(true);
    $$("[id]", clone).forEach((n) => { n.dataset.id = n.id; n.removeAttribute("id"); });
    clone.classList.add("active");
    holder.appendChild(clone);
    step.appendChild(holder);
    new IntersectionObserver((e, o) => {
      if (e[0].isIntersecting && getComputedStyle(holder).display !== "none") { visAnim(i, clone); }
    }, { threshold: .5 }).observe(holder);
    const rp = $(".replay", clone); if (rp) rp.addEventListener("click", () => visAnim(i, clone));
  });
  const activate = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle("active", k === i));
    visEls.forEach((v, k) => v.classList.toggle("active", k === i));
    visAnim(i, visEls[i]);
  };
  const so = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) activate(+e.target.dataset.step); });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => so.observe(s));
  $("#perf-replay").addEventListener("click", () => visAnim(2, visEls[2]));
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && current === -1) { activate(0); o.disconnect(); } }, { threshold: .3 }).observe(stage);
})();

/* ───────── Novels to Skip: accordion ───────── */
(() => {
  const btns = $$("#feat button");
  btns.forEach((b) => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    btns.forEach((x) => x.setAttribute("aria-expanded", "false"));
    b.setAttribute("aria-expanded", String(!open));
  }));
})();

/* ───────── Novels to Skip: verdict deck ───────── */
(() => {
  const books = [
    { t: "Moby-Dick", a: "Herman Melville", y: 1851, p: 635, v: "Skim it", c: "#ff6b5b",
      th: "A captain's obsession with revenge against a white whale drags his whole crew toward destruction.",
      r: "The story is gripping, but half the book is whaling digressions. Read the first 40 chapters and the final chase." },
    { t: "Pride and Prejudice", a: "Jane Austen", y: 1813, p: 432, v: "Read it", c: "#14213d",
      th: "Two proud, quick-to-judge people have to see past first impressions, and their own egos, before they can find each other.",
      r: "The plot is simple. The pleasure is Austen's dialogue and humour, which a summary can't give you." },
    { t: "Dracula", a: "Bram Stoker", y: 1897, p: 418, v: "Skip it", c: "#ff6b5b",
      th: "A group of friends band together to stop an ancient vampire from spreading through Victorian London.",
      r: "You already know the story from pop culture, and the letter format makes the middle third drag." },
    { t: "The Great Gatsby", a: "F. Scott Fitzgerald", y: 1925, p: 180, v: "Read it", c: "#14213d",
      th: "A self-made millionaire builds his whole life around winning back a woman from his past.",
      r: "Under 200 pages, and the prose is the point. It's quicker to read than to argue about skipping." },
  ];
  const deck = $("#deck"), count = $("#deck-count");
  const cards = books.map((b) => {
    const el = document.createElement("div");
    el.className = "card";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", `${b.t} by ${b.a}. Press to reveal the verdict.`);
    el.dataset.cursor = "Flip";
    el.innerHTML = `<div class="card-in">
      <div class="face front" style="--c:${b.c}">
        <p class="meta">${b.y} · ${b.p} pages</p>
        <h4>${b.t}</h4>
        <p class="author">${b.a}</p>
        <p class="theme">${b.th}</p>
        <span class="tap">Tap to reveal the verdict</span>
      </div>
      <div class="face back">
        <small>The verdict</small>
        <p class="verdict">${b.v}</p>
        <p>${b.r}</p>
        <p class="pages">Novels to Skip · ${b.t}</p>
      </div></div>`;
    deck.appendChild(el);
    return el;
  });
  let order = cards.map((_, i) => i), idx = 0;
  const layout = () => {
    order.forEach((ci, pos) => {
      const el = cards[ci];
      el.className = "card pos-" + Math.min(pos, 3) + (el.classList.contains("flipped") && pos === 0 ? " flipped" : "");
      el.tabIndex = pos === 0 ? 0 : -1;
    });
    count.textContent = `${idx + 1} / ${cards.length}`;
  };
  const flip = () => { const top = cards[order[0]]; top.classList.toggle("flipped"); };
  const next = (dir = 1) => {
    const top = cards[order[0]];
    if (dir === 1) {
      top.classList.add("leave"); top.classList.remove("flipped");
      setTimeout(() => { order.push(order.shift()); idx = (idx + 1) % cards.length; layout(); }, reduce ? 0 : 380);
    } else {
      top.classList.remove("flipped");
      order.unshift(order.pop()); idx = (idx - 1 + cards.length) % cards.length; layout();
    }
  };
  cards.forEach((el) => {
    el.addEventListener("click", () => { if (el === cards[order[0]]) flip(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });
  $("#deck-next").addEventListener("click", () => next(1));
  $("#deck-prev").addEventListener("click", () => next(-1));
  // swipe
  let sx = null;
  deck.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  deck.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 60) next(e.clientX < sx ? 1 : -1); sx = null; });
  layout();
})();

/* ───────── Timeline fill ───────── */
(() => {
  const tl = $("#timeline"), fill = $("#tl-fill");
  const update = () => {
    const r = tl.getBoundingClientRect(), vh = innerHeight;
    const p = Math.max(0, Math.min(1, (vh * .6 - r.top) / r.height));
    fill.style.height = p * 100 + "%";
  };
  addEventListener("scroll", update, { passive: true }); update();
})();

/* ───────── Pointer niceties: cursor, magnetic, tilt ───────── */
if (finePointer && !reduce) {
  const cur = $("#cursor"), label = $("#cursor-label");
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); });
  document.addEventListener("pointerleave", () => cur.classList.remove("on"));
  (function follow() { cx = lerp(cx, tx, .2); cy = lerp(cy, ty, .2); cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(follow); })();
  document.addEventListener("pointerover", (e) => {
    const lab = e.target.closest("[data-cursor]");
    const hov = e.target.closest("a, button, input, textarea, [role=button]");
    cur.classList.toggle("label", !!lab);
    cur.classList.toggle("hover", !lab && !!hov);
    label.textContent = lab ? lab.dataset.cursor : "";
  });

  $$(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * .25}px, ${y * .35}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  $$(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}
