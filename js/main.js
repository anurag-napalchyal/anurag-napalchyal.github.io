// Renders the home page and case-study pages from SITE, PROJECTS and the game stamps.

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") node.textContent = v;
    else if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) if (child) node.append(child);
  return node;
}

function cover(project, className) {
  if (project.cover) {
    const img = el("img", { src: project.cover, alt: `${project.title} cover`, loading: "lazy", referrerpolicy: "no-referrer" });
    if (project.coverFit === "contain") {
      return el("div", { class: `${className} contain` }, [img]);
    }
    img.className = className;
    return img;
  }
  return el("div", { class: `${className} placeholder`, "aria-hidden": "true" }, [
    el("span", { text: project.title }),
  ]);
}

function paragraphs(body) {
  return [].concat(body).map((p) => el("p", { text: p }));
}

function stampEl(project, className = "") {
  return el("div", { class: `stamp ${className}`, html: stampSVG(project.stamp, { year: stampYear(project) }) });
}

/** Relative luminance check: true when dark text reads better on this colour. */
function isLight(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4;
}

function initials(name) {
  return name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function renderShared() {
  document.querySelectorAll("[data-site-name]").forEach((n) => (n.textContent = SITE.name));
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const logo = $("#logo");
  if (logo) {
    logo.innerHTML = pixelLogoSVG(initials(SITE.name));
    initLogoBounce(logo);
    initLogoTear(logo);
  }
}

/* ------------------------------------------------------------------ */
/* Logo: letters shrink and bounce around the stamp on hover           */
/* ------------------------------------------------------------------ */

function initLogoBounce(logo) {
  if (reduceMotion) return;
  const W = 43, H = 59; // letter size incl. shadow, in stamp units
  const box = { x0: 14, y0: 14, x1: 106, y1: 136 }; // inside the dashed border
  const SMALL = 0.45, GRAVITY = 420;
  let glyphs = [], hovering = false, raf = 0, last = 0;

  function setup() {
    glyphs = [...logo.querySelectorAll(":scope > svg .glyph")].map((node) => {
      const hx = +node.dataset.x, hy = +node.dataset.y;
      return { node, hx, hy, x: hx, y: hy, s: 1, vx: 0, vy: 0, q: 0 };
    });
  }

  function draw(g) {
    const sx = g.s * (1 + 0.28 * g.q), sy = g.s * (1 - 0.28 * g.q); // squash on landing
    const x = g.x - ((sx - g.s) * W) / 2, y = g.y + (g.s - sy) * H;
    g.node.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-g.hx} ${-g.hy})`);
  }

  function step(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    let settled = true;
    for (const g of glyphs) {
      const target = hovering ? SMALL : 1;
      g.s += (target - g.s) * Math.min(1, dt * 9);
      g.q *= Math.pow(0.002, dt);
      if (hovering) {
        g.vy += GRAVITY * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        const maxX = box.x1 - W * g.s, maxY = box.y1 - H * g.s;
        if (g.x < box.x0) { g.x = box.x0; g.vx = Math.abs(g.vx); }
        if (g.x > maxX) { g.x = maxX; g.vx = -Math.abs(g.vx); }
        if (g.y < box.y0) { g.y = box.y0; g.vy = Math.abs(g.vy); }
        if (g.y > maxY) {
          g.y = maxY;
          g.vy = -Math.max(230, Math.abs(g.vy) * 0.92); // keep it bouncing
          g.q = 1;
        }
        settled = false;
      } else {
        g.x += (g.hx - g.x) * Math.min(1, dt * 10);
        g.y += (g.hy - g.y) * Math.min(1, dt * 10);
        if (Math.abs(g.x - g.hx) + Math.abs(g.y - g.hy) + Math.abs(1 - g.s) > 0.05) settled = false;
      }
      draw(g);
    }
    if (settled) {
      glyphs.forEach((g) => { g.x = g.hx; g.y = g.hy; g.s = 1; g.q = 0; g.node.removeAttribute("transform"); });
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(step);
  }

  function run() {
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  }

  logo.addEventListener("pointerenter", () => {
    if (!glyphs.length || !glyphs[0].node.isConnected) setup();
    hovering = true;
    glyphs.forEach((g, i) => {
      g.vx = (i % 2 ? 1 : -1) * (70 + Math.random() * 60);
      g.vy = -(120 + Math.random() * 120);
    });
    run();
  });
  logo.addEventListener("pointerleave", () => { hovering = false; run(); });
  logo._resetBounce = () => { hovering = false; cancelAnimationFrame(raf); raf = 0; glyphs = []; };
}

/* ------------------------------------------------------------------ */
/* Logo: click tears the stamp in two, a fresh one drops back in       */
/* ------------------------------------------------------------------ */

function tearLine() {
  // A ragged line across the stamp, left to right, a little different each time.
  const pts = [];
  let y = 48 + Math.random() * 8;
  const slope = Math.random() * 10 - 5;
  for (let x = 0; x < 100; x += 3 + Math.random() * 4) {
    pts.push([x, y]);
    y = Math.max(38, Math.min(66, y + slope / 18 + (Math.random() * 5 - 2.5)));
  }
  pts.push([100, y]);
  return pts;
}

function initLogoTear(logo) {
  logo.addEventListener("click", (e) => {
    e.preventDefault();
    const goHome = document.body.dataset.page === "project";
    const href = logo.getAttribute("href") || "index.html";
    if (logo.classList.contains("tearing")) return;
    if (reduceMotion) {
      if (goHome) location.href = href;
      else window.scrollTo({ top: 0 });
      return;
    }
    const svg = logo.querySelector(":scope > svg");
    const pts = tearLine();
    const pct = pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`);
    const shapes = {
      top: `polygon(0 0, 100% 0, ${[...pct].reverse().join(", ")})`,
      bottom: `polygon(${pct.join(", ")}, 100% 100%, 0 100%)`,
    };
    // White torn-paper fibres along the tear, drawn on from left to right.
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${(x * 1.2).toFixed(1)} ${(y * 1.5).toFixed(1)}`).join(" ");
    const fibre = `<svg class="tear-fibre" viewBox="0 0 120 150" preserveAspectRatio="none" aria-hidden="true">
      <path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${d}" pathLength="100" fill="none" stroke="#d9d4c7" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="1.2 1.8"/>
    </svg>`;
    const halves = ["top", "bottom"].map((side) => {
      const half = el("div", { class: `logo-half ${side}`, "aria-hidden": "true" });
      const copy = svg.cloneNode(true);
      copy.querySelectorAll(".glyph").forEach((g) => g.removeAttribute("transform"));
      half.append(copy);
      half.insertAdjacentHTML("beforeend", fibre);
      half.style.clipPath = shapes[side];
      // The flap pivots on the far (right) end of the tear, so the left side goes first.
      if (side === "bottom") half.style.transformOrigin = `100% ${pts[pts.length - 1][1].toFixed(1)}%`;
      logo.append(half);
      return half;
    });
    logo._resetBounce?.();
    svg.querySelectorAll(".glyph").forEach((g) => g.removeAttribute("transform"));
    logo.classList.remove("respawn");
    logo.classList.add("tearing");
    if (goHome) setTimeout(() => { location.href = href; }, 780);
    setTimeout(() => {
      halves.forEach((h) => h.remove());
      logo.classList.remove("tearing");
      if (goHome) return;
      void logo.offsetWidth;
      logo.classList.add("respawn");
      setTimeout(() => logo.classList.remove("respawn"), 560);
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "smooth" });
    }, 880);
  });
}

function contactLinks() {
  const items = [];
  if (SITE.email) items.push(el("a", { href: `mailto:${SITE.email}`, text: "Email" }));
  for (const l of SITE.links) items.push(el("a", { href: l.url, text: l.label, target: "_blank", rel: "noopener" }));
  if (SITE.resume) items.push(el("a", { href: SITE.resume, text: "Download résumé", download: "Anurag_Napalchyal_Resume.pdf" }));
  return items;
}

/* ------------------------------------------------------------------ */
/* Hero: Stamp Shooter. Game stamps pop up, shoot them before they go. */
/* Nine stages, each harder than the last. 30-second rounds.            */
/* ------------------------------------------------------------------ */

const ROUND_SECONDS = 30;
const STAGE_COUNT = 9;
const STAGE_NAMES = ["Warm-up", "Easy", "Easy+", "Steady", "Moving", "Moving+", "Quick", "Quicker", "Mayhem"];
const BEST_KEY = "stampShooterBest";

/** Difficulty for stage n (1–9). */
function stageSettings(n) {
  const t = (n - 1) / (STAGE_COUNT - 1);
  return {
    name: STAGE_NAMES[n - 1],
    life: Math.round(1800 - 1150 * t), // ms a stamp stays up
    every: Math.round(950 - 600 * t), // ms between pop-ups
    max: 2 + Math.round(4 * t), // stamps on screen at once
    scale: 1 - 0.35 * t, // stamps get smaller
    drift: n >= 5 ? 50 + 40 * (n - 5) : 0, // px per second, from stage 5
  };
}

function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch { return {}; }
}

function initStage() {
  const hero = $("#hero");
  const stage = $("#stage");
  const rand = (a, b) => a + Math.random() * (b - a);
  const colors = ["#111111", ...PROJECTS.map((p) => p.stamp.color)];
  const best = loadBest();

  // HUD, menu stamps and the side note live inside the stage.
  const hud = el("div", { class: "hud", "aria-live": "off" });
  const hudHits = el("span", { class: "hud-item" });
  const hudAway = el("span", { class: "hud-item" });
  const hudTime = el("span", { class: "hud-item hud-time" });
  const restartBtn = el("button", { type: "button", class: "hud-restart", "aria-label": "Reset round", text: "↺" });
  hud.append(hudHits, hudAway, hudTime, restartBtn);
  const menu = el("div", { class: "menu" });
  const note = el("div", { class: "game-note", "aria-live": "polite" });
  const fxLayer = el("div", { class: "fx-layer" });
  stage.append(fxLayer, hud, menu, note);

  let level = 1;
  let state = "idle"; // idle | playing | paused | over
  let live = [];
  let hits = 0, away = 0, shots = 0;
  let endAt = 0, nextSpawn = 0, last = 0, pausedLeft = 0, pausedAt = 0;
  let z = 10;

  const size = () => Math.max(78, Math.min(150, stage.clientWidth / 7));

  function updateHud(now = performance.now()) {
    const left = state === "playing" ? Math.max(0, endAt - now) : state === "paused" ? pausedLeft : state === "over" ? 0 : ROUND_SECONDS * 1000;
    const s = Math.ceil(left / 1000);
    hudHits.textContent = `Hits ${hits}`;
    hudAway.textContent = `Got away ${away}`;
    hudTime.textContent = `0:${String(s).padStart(2, "0")}`;
    hudTime.classList.toggle("low", state === "playing" && s <= 5);
    restartBtn.hidden = state !== "playing";
  }

  // Menu stamps: shoot one to start, replay or move on.
  const MENU = {
    start: { emblem: "target", color: "#FFD23F", accent: "#FF3B30", label: "Shoot to start" },
    again: { emblem: "again", color: "#FFD23F", accent: "#141414", label: "Play again" },
    next: { emblem: "next", color: "#FFD23F", accent: "#141414", label: "Next stage" },
  };

  function menuStamp(kind, action) {
    const b = el("button", { type: "button", class: `menu-stamp menu-${kind}`, "aria-label": MENU[kind].label, html: stampSVG(MENU[kind]) });
    b.style.setProperty("--r", `${rand(-8, 8).toFixed(1)}deg`);
    b.addEventListener("click", (e) => {
      if (menu.classList.contains("leaving")) return;
      const rect = stage.getBoundingClientRect();
      const r = b.getBoundingClientRect();
      const x = (e.clientX || r.left + r.width / 2) - rect.left;
      const y = (e.clientY || r.top + r.height / 2) - rect.top;
      fx(x, y, "fx-hit", "");
      bulletHole(b, x, y);
      b.classList.add("shot");
      menu.classList.add("leaving");
      setTimeout(action, reduceMotion ? 0 : 420);
    });
    return b;
  }

  function showMenu(mode, isBest) {
    const st = stageSettings(level);
    menu.className = "menu";
    note.replaceChildren();
    if (mode === "start") {
      menu.replaceChildren(menuStamp("start", start));
      note.append(
        el("strong", { text: `Stage ${level} · ${st.name}` }),
        el("span", { text: `Shoot the stamp to start, then hit as many game stamps as you can in ${ROUND_SECONDS} seconds.` }),
        el("span", { text: best[level] ? `Best: ${best[level]} hits` : "No score yet" }),
      );
    } else {
      const acc = shots ? Math.round((hits / shots) * 100) : 0;
      const stamps = [menuStamp("again", start)];
      if (level < STAGE_COUNT) stamps.push(menuStamp("next", () => setLevel(level + 1)));
      menu.replaceChildren(...stamps);
      note.append(
        el("strong", { text: `Time's up · ${hits} hits` }),
        el("span", { text: `${away} got away · ${acc}% accuracy` }),
        el("span", { text: isBest ? "New best for this stage!" : `Best: ${best[level]} hits` }),
      );
    }
    menu.hidden = false;
    note.hidden = false;
  }

  function clearTargets() {
    live.forEach((t) => t.node.remove());
    live = [];
  }

  function setLevel(n) {
    stop();
    level = ((n - 1 + STAGE_COUNT) % STAGE_COUNT) + 1;
    const st = stageSettings(level);
    const color = colors[(level - 1) % colors.length];
    hero.style.setProperty("--scene-bg", color);
    hero.dataset.ink = isLight(color) ? "dark" : "light";
    $("#scene-count").textContent = `Stage ${String(level).padStart(2, "0")} / ${String(STAGE_COUNT).padStart(2, "0")}`;
    const parts = [`${st.name}. Stamps stay up for ${(st.life / 1000).toFixed(1)}s`, `up to ${st.max} at once`];
    if (st.drift) parts.push("and they move");
    $("#scene-caption").textContent = `${parts.join(", ")}.`;
    hits = away = shots = 0;
    updateHud();
    showMenu("start");
  }

  function stop() {
    state = "idle";
    cancelAnimationFrame(initStage._raf);
    clearTargets();
    fxLayer.replaceChildren();
  }

  function start() {
    stop();
    hits = away = shots = 0;
    z = 10;
    state = "playing";
    const now = performance.now();
    endAt = now + ROUND_SECONDS * 1000;
    nextSpawn = now + 350;
    last = now;
    menu.hidden = true;
    note.hidden = true;
    updateHud(now);
    initStage._raf = requestAnimationFrame(loop);
  }

  function finish() {
    state = "over";
    cancelAnimationFrame(initStage._raf);
    live.forEach((t) => vanish(t, false));
    live = [];
    const isBest = hits > (best[level] || 0);
    if (isBest) {
      best[level] = hits;
      try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch {}
    }
    updateHud();
    showMenu("over", isBest);
  }

  function spawn(now) {
    const st = stageSettings(level);
    const W = stage.clientWidth, H = stage.clientHeight;
    const w = size() * st.scale * rand(0.88, 1.1);
    const h = w * 1.25;
    const top = Math.max(0, hud.offsetTop + hud.offsetHeight) + 12;
    let x = 0, y = 0;
    for (let i = 0; i < 10; i++) {
      x = rand(w / 2 + 6, W - w / 2 - 6);
      y = rand(top + h / 2, H - h / 2 - 6);
      if (live.every((t) => Math.hypot(t.x - x, t.y - y) > w * 1.05)) break;
    }
    const project = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    const node = el("div", { class: "piece target", "data-id": project.id }, [
      el("div", { class: "piece-inner", html: stampSVG(project.stamp, { year: stampYear(project) }) }),
    ]);
    node.style.width = `${w}px`;
    node.style.zIndex = ++z;
    if (reduceMotion) node.firstChild.style.animation = "none";
    const angle = rand(0, Math.PI * 2);
    const t = {
      node, x, y, w, h, r: rand(-18, 18),
      vx: Math.cos(angle) * st.drift, vy: Math.sin(angle) * st.drift,
      dies: now + st.life * rand(0.9, 1.15),
    };
    position(t);
    stage.insertBefore(node, hud);
    live.push(t);
  }

  function position(t) {
    t.node.style.left = `${t.x}px`;
    t.node.style.top = `${t.y}px`;
    t.node.style.transform = `translate(-50%, -50%) rotate(${t.r}deg)`;
  }

  function vanish(t, counts) {
    if (counts) away++;
    t.dead = true;
    t.node.classList.add("gone");
    setTimeout(() => t.node.remove(), reduceMotion ? 0 : 260);
  }

  function loop(now) {
    if (state !== "playing") return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const st = stageSettings(level);
    const W = stage.clientWidth, H = stage.clientHeight;
    const top = Math.max(0, hud.offsetTop + hud.offsetHeight) + 12;

    if (now >= nextSpawn) {
      if (live.length < st.max) spawn(now);
      nextSpawn = now + st.every * rand(0.7, 1.3);
    }

    live = live.filter((t) => {
      if (now >= t.dies) { vanish(t, true); return false; }
      if (t.vx || t.vy) {
        t.x += t.vx * dt; t.y += t.vy * dt;
        if (t.x < t.w / 2 || t.x > W - t.w / 2) t.vx *= -1;
        if (t.y < top + t.h / 2 || t.y > H - t.h / 2) t.vy *= -1;
        t.x = Math.max(t.w / 2, Math.min(W - t.w / 2, t.x));
        t.y = Math.max(top + t.h / 2, Math.min(H - t.h / 2, t.y));
        position(t);
      }
      return true;
    });

    updateHud(now);
    if (now >= endAt) { finish(); return; }
    initStage._raf = requestAnimationFrame(loop);
  }

  function fx(x, y, cls, text = "") {
    const n = el("span", { class: `fx ${cls}` });
    n.style.left = `${x}px`;
    n.style.top = `${y}px`;
    if (cls === "fx-hit") {
      if (text) n.append(el("span", { class: "fx-plus", text }));
      // Sparkles fly out in a ring.
      const count = 10;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + rand(-0.25, 0.25);
        const d = rand(38, 70);
        const sp = el("span", { class: i % 3 ? "spark" : "spark star" });
        sp.style.setProperty("--dx", `${Math.cos(a) * d}px`);
        sp.style.setProperty("--dy", `${Math.sin(a) * d}px`);
        sp.style.setProperty("--c", ["#FFD23F", "#fff", "#FF8A3D"][i % 3]);
        n.append(sp);
      }
    }
    fxLayer.append(n);
    setTimeout(() => n.remove(), 900);
  }

  /** Leave a bullet hole in a stamp at the exact spot that was hit. */
  function bulletHole(node, x, y) {
    const rect = stage.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    const cx = box.left + box.width / 2 - rect.left;
    const cy = box.top + box.height / 2 - rect.top;
    const m = (node.style.transform || getComputedStyle(node).getPropertyValue("--r")).match(/-?[\d.]+(?=deg)/);
    const r = (-(m ? parseFloat(m[0]) : 0) * Math.PI) / 180;
    const dx = x - cx, dy = y - cy;
    const lx = dx * Math.cos(r) - dy * Math.sin(r);
    const ly = dx * Math.sin(r) + dy * Math.cos(r);
    const w = node.offsetWidth, h = node.offsetHeight;
    const hole = el("span", { class: "bullet-hole" });
    hole.style.left = `${50 + (lx / w) * 100}%`;
    hole.style.top = `${50 + (ly / h) * 100}%`;
    hole.style.transform = `translate(-50%, -50%) rotate(${rand(0, 360)}deg)`;
    (node.querySelector(".piece-inner") || node).append(hole);
  }

  function bumpHits() {
    hudHits.classList.remove("bump");
    void hudHits.offsetWidth;
    hudHits.classList.add("bump");
  }

  // Shoot: pointerdown so taps feel instant.
  stage.addEventListener("pointerdown", (e) => {
    if (state !== "playing" || e.button > 0) return;
    if (e.target.closest(".hud, .menu")) return;
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    shots++;
    const node = e.target.closest(".target");
    const t = node && live.find((l) => l.node === node && !l.dead);
    if (t) {
      hits++;
      t.dead = true;
      live = live.filter((l) => l !== t);
      node.style.zIndex = ++z;
      bulletHole(node, x, y);
      node.classList.add("hit");
      setTimeout(() => node.remove(), reduceMotion ? 0 : 650);
      fx(x, y, "fx-hit", "+1");
      bumpHits();
    } else {
      fx(x, y, "fx-miss");
    }
    updateHud();
  });

  restartBtn.addEventListener("click", () => setLevel(level)); // back to the "shoot to start" screen
  $("#scene-prev").addEventListener("click", () => setLevel(level - 1));
  $("#scene-next").addEventListener("click", () => setLevel(level + 1));

  // Pause while the tab is hidden so the clock doesn't run out unseen.
  document.addEventListener("visibilitychange", () => {
    const now = performance.now();
    if (document.hidden && state === "playing") {
      state = "paused";
      pausedLeft = endAt - now;
      pausedAt = now;
      cancelAnimationFrame(initStage._raf);
    } else if (!document.hidden && state === "paused") {
      const gap = now - pausedAt;
      live.forEach((t) => (t.dies += gap));
      nextSpawn += gap;
      endAt = now + pausedLeft;
      last = now;
      state = "playing";
      initStage._raf = requestAnimationFrame(loop);
    }
  });

  setLevel(1);
}

/* ------------------------------------------------------------------ */
/* Work grid with filters                                              */
/* ------------------------------------------------------------------ */

const FILTERS = [
  { label: "all", match: null },
  { label: "systems", match: "system" },
  { label: "meta & liveops", match: /meta|liveops|ftue/ },
  { label: "characters", match: "character" },
  { label: "combat", match: "combat" },
  { label: "narrative", match: "narrative" },
  { label: "features & content", match: /feature|content|experience/ },
];

function matches(project, f) {
  if (!f.match) return true;
  const hay = [...project.tags, project.role].join(" ").toLowerCase();
  return typeof f.match === "string" ? hay.includes(f.match) : f.match.test(hay);
}

function renderWork() {
  const grid = $("#project-grid");
  const cards = PROJECTS.map((p) => {
    const card = el("a", { class: "card", href: `project.html?id=${encodeURIComponent(p.id)}` }, [
      el("div", { class: "card-media" }, [cover(p, "card-cover"), stampEl(p, "card-stamp")]),
      el("div", { class: "card-body" }, [
        el("div", { class: "card-meta", text: [p.studio, p.period].filter(Boolean).join(" · ") }),
        el("h3", { text: p.title }),
        el("p", { text: p.tagline }),
        el("ul", { class: "chips small static" }, p.tags.map((t) => el("li", { text: t.toLowerCase() }))),
      ]),
    ]);
    card.style.setProperty("--tilt", `${(Math.random() * 16 - 8).toFixed(1)}deg`);
    card._project = p;
    grid.append(card);
    return card;
  });

  const bar = $("#filters");
  const buttons = FILTERS
    .filter((f) => !f.match || PROJECTS.some((p) => matches(p, f)))
    .map((f, i) => {
      const b = el("button", { type: "button", class: "chip", "aria-pressed": i === 0 ? "true" : "false", text: f.label });
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
        cards.forEach((c) => c.classList.toggle("hidden", !matches(c._project, f)));
      });
      bar.append(b);
      return b;
    });
}

function renderFooterStamps() {
  const strip = $("#stamp-strip");
  if (!strip) return;
  PROJECTS.forEach((p, i) => {
    const s = stampEl(p, "strip-stamp");
    s.style.setProperty("--r", `${(Math.random() * 30 - 15).toFixed(1)}deg`);
    s.style.animationDelay = `${-i * 0.6}s`;
    strip.append(s);
  });
}

function renderHome() {
  document.title = `${SITE.name} — ${SITE.role}`;
  $("#hero-role").textContent = SITE.headline || SITE.role;
  $("#hero-intro").textContent = SITE.intro;

  initStage();
  renderWork();

  const exp = $("#experience");
  for (const job of SITE.experience || []) {
    exp.append(
      el("li", {}, [
        el("span", { class: "exp-period", text: job.period }),
        el("div", {}, [
          el("strong", { text: job.title }),
          el("span", { class: "muted", text: ` · ${job.company}` }),
          job.project ? el("div", { class: "exp-project", text: job.project }) : null,
          job.location ? el("div", { class: "exp-loc", text: job.location }) : null,
        ]),
      ])
    );
  }

  $("#about-text").append(...paragraphs(SITE.about));
  const edu = $("#education");
  if (edu && SITE.education?.length) {
    edu.append(...SITE.education.map((e) => el("li", {}, [
      el("strong", { text: e.degree }),
      el("span", { text: `${e.school} · ${e.period}` }),
    ])));
  } else if (edu) edu.previousElementSibling?.remove(), edu.remove();
  $("#skills").append(...SITE.skills.map((s) => el("li", { text: s.toLowerCase() })));

  const contact = contactLinks();
  if (contact.length) $("#contact-links").append(...contact);
  renderFooterStamps();
}

/* ------------------------------------------------------------------ */
/* Case-study page                                                     */
/* ------------------------------------------------------------------ */

function renderProject() {
  const id = new URLSearchParams(location.search).get("id");
  const index = PROJECTS.findIndex((p) => p.id === id);
  const main = $("#project");

  if (index === -1) {
    document.title = `Not found — ${SITE.name}`;
    main.append(
      el("div", { class: "wrap narrow not-found" }, [
        el("h1", { text: "Project not found" }),
        el("p", {}, [el("a", { href: "index.html#work", text: "← Back to all work" })]),
      ])
    );
    return;
  }

  const p = PROJECTS[index];
  document.title = `${p.title} — ${SITE.name}`;
  document.body.style.setProperty("--project-color", p.stamp.color);

  const facts = [
    ["Role", p.role],
    ["Studio", p.studio],
    ["Period", p.period],
    ["Platform", p.platform],
    ["Tools", (p.tools || []).join(", ")],
  ].filter(([, v]) => v);

  main.append(
    el("header", { class: "wrap narrow project-head" }, [
      el("a", { class: "back", href: "index.html#work", text: "← all work" }),
      el("div", { class: "project-title-row" }, [
        el("h1", { text: p.title }),
        stampEl(p, "project-stamp"),
      ]),
      el("p", { class: "lede", text: p.tagline }),
      el("dl", { class: "facts" }, facts.flatMap(([k, v]) => [el("dt", { text: k }), el("dd", { text: v })])),
      p.links.length
        ? el("div", { class: "buttons" }, p.links.map((l, i) =>
            el("a", { class: i === 0 ? "btn" : "btn ghost", href: l.url, target: "_blank", rel: "noopener", text: l.label })
          ))
        : null,
    ]),
    el("div", { class: "wrap" }, [cover(p, "project-cover")]),
    el("article", { class: "wrap narrow prose" }, [
      el("h2", { text: "Overview" }),
      ...paragraphs(p.overview),
      ...p.sections.flatMap((s) => [
        el("h2", { text: s.heading }),
        ...paragraphs(s.body),
        s.image ? el("img", { src: s.image, alt: s.heading, loading: "lazy" }) : null,
      ]),
    ])
  );

  if (p.gallery && p.gallery.length) {
    main.append(
      el("section", { class: "wrap gallery" }, p.gallery.map((g) =>
        el("figure", {}, [
          el("img", { src: g.src, alt: g.caption || p.title, loading: "lazy" }),
          g.caption ? el("figcaption", { text: g.caption }) : null,
        ])
      ))
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  if (PROJECTS.length > 1) {
    main.append(
      el("nav", { class: "wrap narrow next" }, [
        el("span", { class: "muted", text: "next project" }),
        el("a", { href: `project.html?id=${encodeURIComponent(next.id)}` }, [
          stampEl(next, "next-stamp"),
          el("span", { text: `${next.title} →` }),
        ]),
      ])
    );
  }
}

renderShared();
if (document.body.dataset.page === "home") renderHome();
if (document.body.dataset.page === "project") renderProject();
