/*
  GAME STAMPS — a postage-stamp badge for each game.
  Each project in js/projects.js has a `stamp` entry:
    { emblem, color, accent, label }
  emblem: one of the keys in STAMP_EMBLEMS below.
  Stamps are plain SVG, so they stay sharp at any size.
*/

const STAMP_EMBLEMS = {
  // Ludo Hero — a rolling die
  dice: (c, a) => `
    <g transform="rotate(-10 50 54)">
      <rect x="24" y="28" width="52" height="52" rx="12" fill="${a}" opacity=".35" transform="translate(4 5)"/>
      <rect x="24" y="28" width="52" height="52" rx="12" fill="#fff"/>
      ${[[37, 41], [63, 41], [50, 54], [37, 67], [63, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.2" fill="#1b1b1b"/>`).join("")}
    </g>`,

  // Scoop Up! — ice-cream cone
  cone: () => `
    <path d="M34 50 L66 50 L50 92 Z" fill="#E9A23B"/>
    <path d="M38 56 L60 78 M46 52 L64 70 M62 56 L41 77 M54 52 L37 68" stroke="#B8731C" stroke-width="2"/>
    <circle cx="50" cy="44" r="17" fill="#FFF1C9"/>
    <circle cx="50" cy="28" r="14" fill="#FF5C8A"/>
    <path d="M37 47 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="54" cy="13" r="5" fill="#E0213B"/>
    <path d="M54 8 q3 -6 9 -6" fill="none" stroke="#2b7a3d" stroke-width="2"/>`,

  // Hitwicket — bat, ball and stumps
  cricket: () => `
    <rect x="62" y="40" width="5" height="44" rx="1.5" fill="#fff"/>
    <rect x="70" y="40" width="5" height="44" rx="1.5" fill="#fff"/>
    <rect x="78" y="40" width="5" height="44" rx="1.5" fill="#fff"/>
    <rect x="61" y="37" width="23" height="3.5" rx="1.5" fill="#F2D49B"/>
    <g transform="rotate(-35 40 60)">
      <rect x="33" y="40" width="15" height="46" rx="6" fill="#F2D49B"/>
      <rect x="37.5" y="18" width="6" height="24" rx="3" fill="#3b2a1a"/>
    </g>
    <circle cx="26" cy="30" r="10" fill="#D7263D"/>
    <path d="M19 25 q7 5 14 10" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2"/>`,

  // Looney Tunes World of Mayhem — cartoon bomb
  bomb: (c, a) => `
    <circle cx="46" cy="60" r="25" fill="#1b1b1b"/>
    <circle cx="37" cy="51" r="6" fill="#fff" opacity=".35"/>
    <rect x="52" y="30" width="14" height="12" rx="2" transform="rotate(35 59 36)" fill="#3a3a3a"/>
    <path d="M64 30 q8 -12 18 -8" fill="none" stroke="#E9C46A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M84 12 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1 z" fill="${a}"/>`,

  // Battle racer — checkered flag
  flag: () => `
    <rect x="22" y="16" width="5" height="76" rx="2" fill="#1b1b1b"/>
    <g>
      ${Array.from({ length: 12 }, (_, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const x = 27 + col * 13, y = 18 + row * 12 + Math.sin(col) * 3;
        return `<rect x="${x}" y="${y}" width="13" height="12" fill="${(col + row) % 2 ? "#1b1b1b" : "#fff"}"/>`;
      }).join("")}
    </g>
    <path d="M60 64 l-8 14 h8 l-4 14 l14 -18 h-9 l5 -10 z" fill="#FFD23F"/>`,

  // Crimson Tactics: The Rise of The White Banner — white banner with shield
  banner: (c) => `
    <rect x="24" y="12" width="5" height="82" rx="2" fill="#2a1a12"/>
    <circle cx="26.5" cy="12" r="5" fill="#E9C46A"/>
    <path d="M29 20 H78 V70 L66 62 L54 70 L42 62 L29 70 Z" fill="#fff"/>
    <path d="M54 30 l12 4 v10 c0 8 -6 13 -12 15 c-6 -2 -12 -7 -12 -15 v-10 z" fill="${c}"/>
    <path d="M54 36 v18" stroke="#fff" stroke-width="2.4"/>`,

  // Daily Themed Crossword — crossword grid
  grid: () => {
    const cells = ["G", "A", "M", "E", "", "#", "", "#", "P", "L", "A", "Y", "", "#", "", "#"];
    return `<g transform="translate(18 20)">${cells.map((ch, i) => {
      const x = (i % 4) * 16, y = Math.floor(i / 4) * 16;
      const dark = ch === "#";
      return `<rect x="${x}" y="${y}" width="16" height="16" fill="${dark ? "#1b1b1b" : "#fff"}" stroke="#1b1b1b" stroke-width="1.5"/>` +
        (ch && !dark ? `<text x="${x + 8}" y="${y + 12}" text-anchor="middle" font-size="10" font-weight="800" fill="#1b1b1b" font-family="Bricolage Grotesque, sans-serif">${ch}</text>` : "");
    }).join("")}</g>`;
  },

  // Rummy Culture — fanned playing cards
  cards: () => `
    <g transform="rotate(-14 50 60)">
      <rect x="22" y="26" width="36" height="52" rx="5" fill="#fff" stroke="#1b1b1b" stroke-width="1.5"/>
      <text x="28" y="40" font-size="11" font-weight="800" fill="#1b1b1b" font-family="Bricolage Grotesque, sans-serif">A</text>
      <path d="M40 50 c-6 6 -10 10 -10 14 a5 5 0 0 0 9 2 l-2 5 h6 l-2 -5 a5 5 0 0 0 9 -2 c0 -4 -4 -8 -10 -14z" fill="#1b1b1b"/>
    </g>
    <g transform="rotate(12 50 60)">
      <rect x="42" y="24" width="36" height="52" rx="5" fill="#fff" stroke="#1b1b1b" stroke-width="1.5"/>
      <text x="48" y="38" font-size="11" font-weight="800" fill="#D7263D" font-family="Bricolage Grotesque, sans-serif">K</text>
      <path d="M60 68 c-8 -6 -12 -10 -12 -15 a6 6 0 0 1 12 -2 a6 6 0 0 1 12 2 c0 5 -4 9 -12 15z" fill="#D7263D"/>
    </g>`,

  // Personal mark used for the site logo
  // Game menu stamps (shoot to start, play again, next stage)
  target: (c, a) => `
    <circle cx="50" cy="53" r="34" fill="#fff"/>
    <circle cx="50" cy="53" r="26" fill="${a}"/>
    <circle cx="50" cy="53" r="17" fill="#fff"/>
    <circle cx="50" cy="53" r="8" fill="${a}"/>
    <path d="M50 12v14M50 80v14M9 53h14M77 53h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  again: (c, a) => `
    <circle cx="50" cy="53" r="32" fill="#fff"/>
    <path d="M66 44a18 18 0 1 0 2 15" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
    <path d="M58 33l10 11-14 3z" fill="${a}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>`,
  next: (c, a) => `
    <circle cx="50" cy="53" r="32" fill="#fff"/>
    <path d="M34 53h28M52 41l13 12-13 12" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  monogram: (c, a) => `
    <circle cx="50" cy="52" r="30" fill="${a}"/>
    <text x="50" y="62" text-anchor="middle" font-size="28" font-weight="800" fill="#1b1b1b" font-family="Bricolage Grotesque, sans-serif">AN</text>`,
};

/*
  Game logo inside the stamp's picture area (100 × 106).
  logo: { src, fit, crop?, size?, pad? }
    fit   "slice" fills the whole picture (for logo art with a background)
          "meet" fits the logo inside it (for transparent logos)
    crop  [x, y, w, h] part of the source image to show (needs size [w, h])
    pad   space around a "meet" logo, in stamp units
*/
function logoArt(logo) {
  const pad = logo.fit === "meet" ? (logo.pad ?? 8) : 0;
  const box = `x="${pad}" y="${pad}" width="${100 - pad * 2}" height="${106 - pad * 2}"`;
  const fit = `xMidYMid ${logo.fit || "slice"}`;
  if (logo.crop) {
    const [w, h] = logo.size;
    return `<svg ${box} viewBox="${logo.crop.join(" ")}" preserveAspectRatio="${fit}"><image href="${logo.src}" width="${w}" height="${h}"/></svg>`;
  }
  return `<image href="${logo.src}" ${box} preserveAspectRatio="${fit}"/>`;
}

let stampUid = 0;

/** Returns an SVG string for a postage stamp. */
function stampSVG(stamp, { year = "" } = {}) {
  const id = `stamp-perf-${++stampUid}`;
  const W = 120, H = 150, step = 10, r = 4.2;
  const holes = [];
  for (let x = step / 2; x < W; x += step) holes.push([x, 0], [x, H]);
  for (let y = step / 2; y < H; y += step) holes.push([0, y], [W, y]);
  const emblem = stamp.logo
    ? logoArt(stamp.logo)
    : (STAMP_EMBLEMS[stamp.emblem] || STAMP_EMBLEMS.dice)(stamp.color, stamp.accent);
  const label = (stamp.label || "").toUpperCase();
  const fs = label.length > 13 ? 8 : 10;

  return `<svg class="stamp-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <mask id="${id}">
        <rect width="${W}" height="${H}" fill="#fff"/>
        ${holes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`).join("")}
      </mask>
    </defs>
    <g mask="url(#${id})">
      <rect width="${W}" height="${H}" fill="#FFFDF6"/>
      <rect x="10" y="10" width="100" height="106" rx="3" fill="${stamp.color}"/>
      <g transform="translate(10 10)">${emblem}</g>
      <rect x="13" y="13" width="94" height="100" rx="2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1" stroke-dasharray="3 2"/>
      ${year ? `<text x="17" y="27" font-size="9" font-weight="800" fill="#fff" stroke="#000" stroke-opacity=".45" stroke-width="2" paint-order="stroke" font-family="Bricolage Grotesque, sans-serif">${year}</text>` : ""}
      <text x="60" y="134" text-anchor="middle" font-size="${fs}" font-weight="800" letter-spacing=".5" fill="#1b1b1b" font-family="Bricolage Grotesque, sans-serif">${label}</text>
    </g>
  </svg>`;
}

/** Year shown in the stamp corner: the end year of the project period. */
function stampYear(project) {
  const years = (project.period || "").match(/\d{4}/g);
  return years ? years[years.length - 1] : "";
}

const LOGO_STAMP = { emblem: "monogram", color: "#1b1b1b", accent: "#FFD23F", label: "Game Design" };

/*
  Site logo: pixel-art initials on a perforated stamp (ink panel,
  yellow pixels, coral shadow). 5 × 7 pixel letters; add more to
  PIXEL_FONT if your initials need them.
*/
const PIXEL_FONT = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  N: ["10001", "11001", "11001", "10101", "10011", "10011", "10001"],
};

function pixelLogoSVG(letters = "AN", { panel = "#141414", front = "#FFD23F", shadow = "#FF5A5F" } = {}) {
  const id = `logo-perf-${++stampUid}`;
  let holes = "";
  // Same perforation spacing as the game stamps.
  for (let x = 5; x < 120; x += 10) holes += `<circle cx="${x}" cy="0" r="4.2"/><circle cx="${x}" cy="150" r="4.2"/>`;
  for (let y = 5; y < 150; y += 10) holes += `<circle cx="0" cy="${y}" r="4.2"/><circle cx="120" cy="${y}" r="4.2"/>`;
  const glyphs = [...letters.toUpperCase()].map((ch) => PIXEL_FONT[ch]).filter(Boolean);
  const c = 8;
  const cols = glyphs.length * 6 - 1;
  const ox = 10 + (100 - cols * c) / 2, oy = 10 + (130 - 7 * c) / 2;
  // One group per letter (shadow + pixels), so each letter can move on its own.
  const groups = glyphs.map((g, li) => {
    const gx = ox + li * 6 * c;
    let px = "", sh = "";
    g.forEach((row, r) => [...row].forEach((v, ci) => {
      if (v !== "1") return;
      const x = gx + ci * c, y = oy + r * c;
      const col = li * 6 + ci; // column index drives the glint timing
      px += `<rect class="px" style="--c:${col}" x="${x}" y="${y}" width="${c}" height="${c}"/>`;
      sh += `<rect x="${x + 3}" y="${y + 3}" width="${c}" height="${c}"/>`;
    }));
    return `<g class="glyph" data-x="${gx}" data-y="${oy}"><g class="px-shadow" fill="${shadow}">${sh}</g><g class="px-front" fill="${front}">${px}</g></g>`;
  });
  return `<svg class="stamp-svg pixel-logo" viewBox="0 0 120 150" shape-rendering="crispEdges" role="img" aria-label="${letters}" style="--px:${front}">
    <defs>
      <mask id="${id}"><rect width="120" height="150" fill="#fff"/><g fill="#000">${holes}</g></mask>
      <linearGradient id="${id}-shine" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".5" stop-color="#fff" stop-opacity=".9"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g mask="url(#${id})">
      <rect width="120" height="150" fill="#FFFDF6"/>
      <rect x="10" y="10" width="100" height="130" rx="2" fill="${panel}"/>
      <rect x="13.5" y="13.5" width="93" height="123" rx="2" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1" stroke-dasharray="3 2" shape-rendering="auto"/>
      ${groups.join("")}
      <rect class="logo-shine" x="-60" y="-20" width="44" height="190" fill="url(#${id}-shine)" shape-rendering="auto"/>
    </g>
  </svg>`;
}
