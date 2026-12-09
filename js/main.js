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
    const svg = stampSVG({ ...LOGO_STAMP, label: "" });
    logo.innerHTML = svg.replace(">AN<", `>${initials(SITE.name)}<`);
  }
}

function contactLinks() {
  const items = [];
  if (SITE.email) items.push(el("a", { href: `mailto:${SITE.email}`, text: "Email" }));
  for (const l of SITE.links) items.push(el("a", { href: l.url, text: l.label, target: "_blank", rel: "noopener" }));
  if (SITE.resume) items.push(el("a", { href: SITE.resume, text: "Résumé", target: "_blank", rel: "noopener" }));
  return items;
}

/* ------------------------------------------------------------------ */
/* Hero: a stamp playground with one scene per game                     */
/* ------------------------------------------------------------------ */

function initStage() {
  const hero = $("#hero");
  const stage = $("#stage");
  const scenes = [
    { all: true, color: "#111111", caption: "Game stamps. Click anywhere to stamp, drag one to move and turn it." },
    ...PROJECTS.map((p) => ({ project: p, color: p.stamp.color, caption: `${p.title}. ${[p.role, p.studio].filter(Boolean).join(", ")}` })),
  ];
  let current = 0;
  let z = 10;
  let dropped = [];

  const size = () => Math.max(84, Math.min(170, stage.clientWidth / 6.5));

  function place(piece, x, y, r) {
    piece._x = x; piece._y = y; piece._r = r;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.transform = `translate(-50%, -50%) rotate(${r}deg)`;
  }

  function addPiece(project, x, y, r, w, delay = 0) {
    const piece = el("div", { class: "piece", "data-id": project.id }, [
      el("div", { class: "piece-inner", html: stampSVG(project.stamp, { year: stampYear(project) }) }),
    ]);
    piece.style.width = `${w}px`;
    piece.style.zIndex = ++z;
    if (!reduceMotion) piece.firstChild.style.animationDelay = `${delay}ms`;
    else piece.firstChild.style.animation = "none";
    place(piece, x, y, r);
    stage.append(piece);
    return piece;
  }

  function layout() {
    stage.querySelectorAll(".piece").forEach((n) => n.remove());
    dropped = [];
    const scene = scenes[current];
    const W = stage.clientWidth, H = stage.clientHeight, s = size();
    const rand = (a, b) => a + Math.random() * (b - a);

    if (scene.all) {
      const n = PROJECTS.length;
      const cols = W < 720 ? 4 : n;
      const rows = Math.ceil(n / cols);
      const w = Math.min(s, (W / cols) * 0.78);
      PROJECTS.forEach((p, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const x = ((col + 0.5) / cols) * W;
        const y = H / 2 + (row - (rows - 1) / 2) * w * 1.45;
        addPiece(p, x, y, rand(-14, 14), w, i * 70);
      });
    } else {
      const spots = [[0.16, 0.38], [0.4, 0.66], [0.62, 0.3], [0.84, 0.62], [0.3, 0.2], [0.7, 0.82]];
      const count = W < 720 ? 4 : 6;
      spots.slice(0, count).forEach(([fx, fy], i) => {
        addPiece(scene.project, fx * W, fy * H, rand(-28, 28), s * rand(0.8, 1.15), i * 80);
      });
    }
  }

  function setScene(i) {
    current = (i + scenes.length) % scenes.length;
    const scene = scenes[current];
    hero.style.setProperty("--scene-bg", scene.color);
    hero.dataset.ink = isLight(scene.color) ? "dark" : "light";
    $("#scene-count").textContent = `${String(current + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
    $("#scene-caption").textContent = scene.caption;
    layout();
  }

  // Click to stamp, drag to move and turn, tap a stamp to open its game.
  let drag = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const piece = e.target.closest(".piece");
    const rect = stage.getBoundingClientRect();
    drag = { piece, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, moved: 0, rect };
    if (piece) {
      piece.style.zIndex = ++z;
      piece.classList.add("dragging");
      stage.setPointerCapture(e.pointerId);
    }
  });

  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.lastX, dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX; drag.lastY = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.piece && drag.moved > 4) {
      const p = drag.piece;
      place(p, p._x + dx, p._y + dy, Math.max(-50, Math.min(50, p._r + dx * 0.15)));
    }
  });

  function endDrag(e) {
    if (!drag) return;
    const { piece, moved, rect } = drag;
    if (piece) piece.classList.remove("dragging");
    if (moved <= 4) {
      if (!piece && e.type === "pointerup") {
        const scene = scenes[current];
        const project = scene.all ? PROJECTS[Math.floor(Math.random() * PROJECTS.length)] : scene.project;
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        dropped.push(addPiece(project, x, y, -30 + Math.random() * 60, size() * (0.75 + Math.random() * 0.4)));
        if (dropped.length > 24) dropped.shift().remove();
      }
    }
    drag = null;
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  $("#scene-prev").addEventListener("click", () => setScene(current - 1));
  $("#scene-next").addEventListener("click", () => setScene(current + 1));

  let lastW = stage.clientWidth;
  window.addEventListener("resize", () => {
    clearTimeout(initStage._t);
    initStage._t = setTimeout(() => {
      if (Math.abs(stage.clientWidth - lastW) > 40) { lastW = stage.clientWidth; layout(); }
    }, 200);
  });

  setScene(0);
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
          job.location ? el("div", { class: "exp-loc", text: job.location }) : null,
        ]),
      ])
    );
  }

  $("#about-text").append(...paragraphs(SITE.about));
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
