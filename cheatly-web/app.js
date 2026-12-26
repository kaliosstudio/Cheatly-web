/* Cheatly Web — KALIOS STUDIO */

const STORAGE = {
  theme: "cheatly_theme",
  game: "cheatly_game_id",
  platform: "cheatly_platform_id",
  recentSearches: "cheatly_recent_searches",
  recentCheats: "cheatly_recently_viewed"
};

const POSTER_MAP = {
  gta_vi: "assets/posters/gta_vi.png",
  gta_v: "assets/posters/gta_v.png",
  gta_san_andreas: "assets/posters/gta_san_andreas.jpg",
  gta_vice_city: "assets/posters/gta_vice_city.jpg",
  gta_iv: "assets/posters/gta_iv.jpg",
  gta_iii: "assets/posters/gta_iii.jpg"
};

const PLATFORM_ICON = {
  PLAYSTATION: "assets/icons/ic_logo_playstation.svg",
  XBOX: "assets/icons/ic_logo_xbox.svg",
  PC: "assets/icons/ic_platform_pc.svg"
};

const PS_BUTTONS = {
  TRIANGLE: { file: "btn_ps_triangle.svg", kind: "face", label: "Triangle" },
  CIRCLE: { file: "btn_ps_circle.svg", kind: "face", label: "Circle" },
  CROSS: { file: "btn_ps_cross.svg", kind: "face", label: "Cross" },
  X: { file: "btn_ps_cross.svg", kind: "face", label: "Cross" },
  SQUARE: { file: "btn_ps_square.svg", kind: "face", label: "Square" },
  UP: { file: "btn_ps_dpad_up.svg", kind: "dpad", label: "Up" },
  DOWN: { file: "btn_ps_dpad_down.svg", kind: "dpad", label: "Down" },
  LEFT: { file: "btn_ps_dpad_left.svg", kind: "dpad", label: "Left" },
  RIGHT: { file: "btn_ps_dpad_right.svg", kind: "dpad", label: "Right" },
  L1: { file: "btn_ps_l1.svg", kind: "shoulder", label: "L1" },
  L2: { file: "btn_ps_l2.svg", kind: "shoulder", label: "L2" },
  R1: { file: "btn_ps_r1.svg", kind: "shoulder", label: "R1" },
  R2: { file: "btn_ps_r2.svg", kind: "shoulder", label: "R2" }
};

const XBOX_BUTTONS = {
  A: { file: "btn_xbox_a.svg", kind: "face", label: "A" },
  B: { file: "btn_xbox_b.svg", kind: "face", label: "B" },
  X: { file: "btn_xbox_x.svg", kind: "face", label: "X" },
  Y: { file: "btn_xbox_y.svg", kind: "face", label: "Y" },
  UP: { file: "btn_xbox_dpad_up.svg", kind: "dpad", label: "Up" },
  DOWN: { file: "btn_xbox_dpad_down.svg", kind: "dpad", label: "Down" },
  LEFT: { file: "btn_xbox_dpad_left.svg", kind: "dpad", label: "Left" },
  RIGHT: { file: "btn_xbox_dpad_right.svg", kind: "dpad", label: "Right" },
  LB: { file: "btn_xbox_lb.svg", kind: "shoulder", label: "LB" },
  LT: { file: "btn_xbox_lt.svg", kind: "shoulder", label: "LT" },
  RB: { file: "btn_xbox_rb.svg", kind: "shoulder", label: "RB" },
  RT: { file: "btn_xbox_rt.svg", kind: "shoulder", label: "RT" }
};

const DEMO_PRESETS = [
  {
    family: "PLAYSTATION",
    inputType: "CONTROLLER",
    sequence: ["RIGHT", "CROSS", "RIGHT", "LEFT", "R1", "TRIANGLE"],
    hint: "Invincibility · DualSense"
  },
  {
    family: "XBOX",
    inputType: "CONTROLLER",
    sequence: ["RIGHT", "A", "RIGHT", "LEFT", "RB", "Y"],
    hint: "Invincibility · Xbox Series"
  },
  {
    family: "PC",
    inputType: "KEYBOARD",
    sequence: ["P", "A", "I", "N", "K", "I", "L", "L", "E", "R"],
    hint: "Invincibility · Console Key"
  }
];

const QUICK_KEYWORDS = [
  "no police",
  "5 stars police",
  "god mode",
  "full health",
  "all weapons",
  "tank",
  "helicopter",
  "fast car"
];

/* Smart intent & synonym ranking engine (ported from SearchQueryEngine.kt) */
const FILLER_WORDS = new Set([
  "cheat", "cheats", "code", "codes", "how", "to", "get", "give", "me", "the", "a", "an", "for", "in", "of"
]);

const INTENT_RULES = [
  {
    triggers: ["no police", "remove police", "clear police", "no cops", "lose cops", "remove cops", "clear cops", "zero stars", "no stars", "clear stars", "no wanted", "remove wanted", "clear wanted", "lower wanted", "stop police"],
    positive: ["lower wanted", "clear wanted", "never wanted", "lawyerup", "leavemealone", "asnaeb", "nopoliceplease", "no police", "remove police"],
    negative: ["raise wanted", "raise heat", "6-star", "morepoliceplease", "fugitive", "bringiton", "youwonttakemealive", "osrblhh"]
  },
  {
    triggers: ["5 stars", "5 star", "five stars", "6 stars", "6 star", "six stars", "max stars", "more police", "add stars", "max wanted", "high wanted", "more cops", "raise wanted"],
    positive: ["raise wanted", "raise heat", "6-star", "5 stars", "6 stars", "max stars", "fugitive", "bringiton", "morepoliceplease", "osrblhh", "youwonttakemealive"],
    negative: ["clear wanted", "lower wanted", "never wanted", "no police", "lawyerup", "asnaeb", "leavemealone", "nopoliceplease"]
  },
  {
    triggers: ["police", "cops", "cop", "wanted", "star", "stars", "heat", "swat", "fbi"],
    positive: ["wanted", "police", "cops", "stars", "heat", "fib", "fugitive", "lawyerup"],
    negative: []
  },
  {
    triggers: ["god mode", "godmode", "immortal", "invincible", "invincibility", "infinite health", "no die", "cant die", "never die"],
    positive: ["invincibility", "infinite health", "god mode", "painkiller", "baguvix"],
    negative: []
  },
  {
    triggers: ["full health", "heal", "health", "hp", "life", "medkit", "armor", "armour", "vest", "shield"],
    positive: ["health", "armor", "turtle", "hesoyam", "aspirine", "gesundheit", "tortoise", "preciousprotection", "body armor"],
    negative: []
  },
  {
    triggers: ["money", "cash", "rich", "dollars", "dollar", "250k", "million", "bank"],
    positive: ["cash", "money", "$250,000", "250k", "hesoyam", "ifiwerearichman"],
    negative: []
  },
  {
    triggers: ["all weapons", "guns", "gun", "weapons", "weapon", "ammo", "bullets", "bullet", "rpg", "loadout", "arsenal"],
    positive: ["weapon", "weapons", "ammo", "bullets", "loadout", "toolup", "fullclip", "explosive", "flaming", "gunsgunsguns", "uzumymw", "nuttertools"],
    negative: []
  },
  {
    triggers: ["no reload", "infinite ammo", "unlimited ammo"],
    positive: ["infinite ammo", "no reload", "max ammo", "fullclip"],
    negative: []
  },
  {
    triggers: ["helicopter", "heli", "chopper", "gunship"],
    positive: ["helicopter", "buzzard", "hunter", "annihilator", "chopper", "buzzoff", "ohdude"],
    negative: []
  },
  {
    triggers: ["tank", "panzer", "rhino", "military"],
    positive: ["tank", "rhino", "panzer", "giveusatank", "aiwprton"],
    negative: []
  },
  {
    triggers: ["jet", "plane", "airplane", "seaplane", "aircraft", "fly", "flying"],
    positive: ["jet", "plane", "hydra", "stunt plane", "duster", "dodo", "jetpack", "flying cars", "skyfall", "parachute", "fly"],
    negative: []
  },
  {
    triggers: ["bike", "motorcycle", "dirt bike", "bicycle", "bmx"],
    positive: ["bike", "motorcycle", "sanchez", "pcj-600", "nrg-900", "bmx"],
    negative: []
  },
  {
    triggers: ["boat", "water", "sub", "submarine", "ship"],
    positive: ["boat", "jetmax", "kraken", "submarine", "water", "seaways", "dodo", "swim"],
    negative: []
  },
  {
    triggers: ["car", "cars", "sports car", "supercar", "fast car", "drift", "repair"],
    positive: ["car", "comet", "turismo", "rapid gt", "super gt", "sabre", "duke", "hotring", "bloodring", "limo", "nitro", "slippery", "repair", "flying cars"],
    negative: []
  },
  {
    triggers: ["weather", "rain", "rainy", "storm", "sunny", "sun", "snow", "fog", "cloud", "cloudy"],
    positive: ["weather", "rain", "storm", "sunny", "snow", "fog", "clear"],
    negative: []
  },
  {
    triggers: ["slow", "slowmo", "slow mo", "slow motion", "time", "night", "midnight", "clock", "fast"],
    positive: ["slow", "time", "midnight", "clock", "fast", "speed up"],
    negative: []
  },
  {
    triggers: ["funny", "crazy", "chaos", "riot", "drunk", "jump", "super jump", "moon gravity"],
    positive: ["drunk", "chaos", "riot", "super jump", "moon gravity", "explosive melee", "pink", "aggressive", "attack force", "flying cars"],
    negative: []
  }
];

function normalizeQuery(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function rankAndFilterCheats(items, rawQuery) {
  const normalized = normalizeQuery(rawQuery);
  if (!normalized) return items;

  const rawTokens = normalized.split(" ").filter(Boolean);
  const filteredTokens = rawTokens.filter(t => !FILLER_WORDS.has(t));
  const tokens = filteredTokens.length ? filteredTokens : rawTokens;
  const cleanedPhrase = tokens.join(" ");

  const matchedRules = INTENT_RULES.filter(rule =>
    rule.triggers.some(tr => cleanedPhrase.includes(tr) || normalized.includes(tr))
  );

  const scored = [];
  for (const cheat of items) {
    const title = normalizeQuery(cheat.title);
    const desc = normalizeQuery(cheat.description);
    const effect = normalizeQuery(cheat.effect);
    const tagsText = (cheat.tags || []).map(normalizeQuery).join(" ");
    const cat = normalizeQuery(cheat.categoryName);
    const game = normalizeQuery(cheat.gameTitle);
    const searchable = `${title} ${tagsText} ${desc} ${effect} ${cat} ${game}`;

    let score = 0;
    if (title === normalized || title === cleanedPhrase) score += 200;
    if (title.startsWith(cleanedPhrase)) score += 120;
    if (title.includes(cleanedPhrase)) score += 85;
    if (tagsText.includes(cleanedPhrase)) score += 70;
    if (desc.includes(cleanedPhrase) || effect.includes(cleanedPhrase)) score += 40;

    let matchedTokenCount = 0;
    for (const token of tokens) {
      if (title.includes(token)) { score += 32; matchedTokenCount++; }
      else if (tagsText.includes(token)) { score += 24; matchedTokenCount++; }
      else if (desc.includes(token) || effect.includes(token)) { score += 12; matchedTokenCount++; }
      else if (cat.includes(token) || game.includes(token)) { score += 8; matchedTokenCount++; }
    }
    if (tokens.length > 1 && matchedTokenCount === tokens.length) score += 35;

    let boost = 0;
    let penalty = 0;
    for (const rule of matchedRules) {
      if (rule.negative.some(term => searchable.includes(normalizeQuery(term)))) penalty += 90;
      else if (rule.positive.some(term => searchable.includes(normalizeQuery(term)))) boost += 65;
    }
    score = Math.max(0, score + boost - penalty);
    if (score > 0) scored.push({ cheat, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (Boolean(b.cheat.isPopular) !== Boolean(a.cheat.isPopular)) return b.cheat.isPopular ? 1 : -1;
    return a.cheat.title.localeCompare(b.cheat.title);
  });
  return scored.map(x => x.cheat);
}

/* Persistence helpers */
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatCopySequence(input) {
  if (!input || !Array.isArray(input.sequence)) return "";
  if (input.inputType === "PHONE") return input.sequence.join("");
  if (input.inputType === "KEYBOARD") return input.sequence.join("");
  const glyphs = {
    UP: "↑", DOWN: "↓", LEFT: "←", RIGHT: "→",
    TRIANGLE: "△", CIRCLE: "○", CROSS: "✕", SQUARE: "□"
  };
  return input.sequence.map(t => glyphs[t.toUpperCase()] || t.toUpperCase()).join(", ");
}

/* Global State */
const state = {
  catalog: null,
  games: [],
  gamesById: new Map(),
  platforms: [],
  platformsById: new Map(),
  gamePlatforms: new Map(),
  categoriesByGame: new Map(),
  cheats: [],
  cheatsById: new Map(),
  activeGameId: localStorage.getItem(STORAGE.game) || "gta_vi",
  activePlatformId: localStorage.getItem(STORAGE.platform) || "playstation_5",
  activeCategorySlug: "all",
  searchQuery: "",
  searchAllGames: false,
  recentSearches: readJson(STORAGE.recentSearches, []),
  recentlyViewed: readJson(STORAGE.recentCheats, []),
  modalCheatId: null,
  modalPlatformId: null
};

const els = {
  carouselStage: document.getElementById("carouselStage"),
  carouselDots: document.getElementById("carouselDots"),
  demoHint: document.getElementById("demoHint"),
  demoTray: document.getElementById("demoTray"),
  headerPlatformIcon: document.getElementById("headerPlatformIcon"),
  headerPlatformLabel: document.getElementById("headerPlatformLabel"),
  platformPickerBtn: document.getElementById("platformPickerBtn"),
  themeToggle: document.getElementById("themeToggle"),
  themeIconSun: document.getElementById("themeIconSun"),
  themeIconMoon: document.getElementById("themeIconMoon"),
  navCheats: document.getElementById("navCheats"),
  gameEyebrow: document.getElementById("gameEyebrow"),
  gameTitle: document.getElementById("gameTitle"),
  gamesRail: document.getElementById("gamesRail"),
  searchInput: document.getElementById("searchInput"),
  searchClear: document.getElementById("searchClear"),
  toggleAllGames: document.getElementById("toggleAllGames"),
  categoryPills: document.getElementById("categoryPills"),
  recentSearchesRow: document.getElementById("recentSearchesRow"),
  recentSearchesList: document.getElementById("recentSearchesList"),
  clearRecentSearches: document.getElementById("clearRecentSearches"),
  quickKeywords: document.getElementById("quickKeywords"),
  recentlyViewedSection: document.getElementById("recentlyViewedSection"),
  recentlyViewedList: document.getElementById("recentlyViewedList"),
  resultsCount: document.getElementById("resultsCount"),
  cheatsGrid: document.getElementById("cheatsGrid"),
  footerVersion: document.getElementById("footerVersion"),
  cheatModal: document.getElementById("cheatModal"),
  closeCheatModal: document.getElementById("closeCheatModal"),
  modalEyebrow: document.getElementById("modalEyebrow"),
  modalTitle: document.getElementById("modalTitle"),
  modalDesc: document.getElementById("modalDesc"),
  modalPlatformTabs: document.getElementById("modalPlatformTabs"),
  modalSequenceBox: document.getElementById("modalSequenceBox"),
  modalCopyBtn: document.getElementById("modalCopyBtn"),
  modalShareBtn: document.getElementById("modalShareBtn"),
  modalInfoList: document.getElementById("modalInfoList"),
  platformModal: document.getElementById("platformModal"),
  closePlatformModal: document.getElementById("closePlatformModal"),
  platformModalGame: document.getElementById("platformModalGame"),
  platformModalList: document.getElementById("platformModalList"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2000);
}

/* Theme toggle */
function syncThemeIcons() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  els.themeIconSun.style.display = isLight ? "none" : "block";
  els.themeIconMoon.style.display = isLight ? "block" : "none";
}

els.themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE.theme, next);
  syncThemeIcons();
});
syncThemeIcons();

/* Sequence Renderer */
function renderSequenceHtml(input, family, { large = false, maxCompact = 0 } = {}) {
  if (!input || !Array.isArray(input.sequence) || !input.sequence.length) {
    return `<span class="seq-unavailable">Sequence pending verification</span>`;
  }

  if (input.inputType === "PHONE") {
    const phone = input.sequence.join("");
    return `
      <div class="phone-plate ${large ? "is-large" : ""}">
        <span class="phone-number">${escapeHtml(phone)}</span>
        <button class="copy-mini" type="button" data-copy-phone="${escapeHtml(phone)}">Copy</button>
      </div>
    `;
  }

  const seq = maxCompact > 0 && input.sequence.length > maxCompact
    ? input.sequence.slice(0, maxCompact)
    : input.sequence;
  const remaining = maxCompact > 0 ? Math.max(0, input.sequence.length - maxCompact) : 0;

  if (input.inputType === "KEYBOARD") {
    const keys = seq.map(k => `<span class="keycap">${escapeHtml(k.toUpperCase())}</span>`).join("");
    const more = remaining > 0 ? `<span class="seq-more">+${remaining}</span>` : "";
    return `<div class="seq-flow ${large ? "is-large" : ""}">${keys}${more}</div>`;
  }

  const table = family === "PLAYSTATION" ? PS_BUTTONS : XBOX_BUTTONS;
  const items = seq.map(tok => {
    const info = table[tok.toUpperCase()];
    if (!info) return `<span class="btn-fallback">${escapeHtml(tok.toUpperCase())}</span>`;
    const cls = info.kind === "shoulder" ? "btn-shoulder" : info.kind === "dpad" ? "btn-dpad" : "";
    return `<img class="seq-btn-img ${cls}" src="assets/buttons/${info.file}" alt="${escapeHtml(info.label)}" title="${escapeHtml(info.label)}" />`;
  }).join("");
  const more = remaining > 0 ? `<span class="seq-more">+${remaining}</span>` : "";
  return `<div class="seq-flow ${large ? "is-large" : ""}">${items}${more}</div>`;
}

/* 3D Circular Orbital Carousel */
const CAROUSEL_GAMES = ["gta_vi", "gta_v", "gta_san_andreas", "gta_vice_city", "gta_iv", "gta_iii"];
let orbitValue = 0;
let orbitAnimFrame = null;
let orbitAutoTimer = null;
const carouselCards = [];
const carouselDots = [];

function initCarousel() {
  els.carouselStage.innerHTML = "";
  els.carouselDots.innerHTML = "";

  CAROUSEL_GAMES.forEach((gameId, idx) => {
    const card = document.createElement("div");
    card.className = "carousel-card";
    card.innerHTML = `<img src="${POSTER_MAP[gameId]}" alt="${escapeHtml(gameId)}" /><div class="card-dim"></div>`;
    card.dataset.index = String(idx);
    els.carouselStage.appendChild(card);
    carouselCards.push(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Focus title ${idx + 1}`);
    dot.addEventListener("click", () => {
      spinTo(idx);
      restartOrbitTimer();
    });
    els.carouselDots.appendChild(dot);
    carouselDots.push(dot);
  });

  els.carouselStage.addEventListener("click", () => {
    spinTo(Math.round(orbitValue) + 1);
    restartOrbitTimer();
  });

  layoutCarousel(0);
  restartOrbitTimer();
}

function layoutCarousel(step) {
  const count = CAROUSEL_GAMES.length;
  const mobile = window.innerWidth < 640;
  const radiusX = mobile ? 108 : 148;
  const radiusY = mobile ? 14 : 18;
  const focusedIdx = ((Math.round(step) % count) + count) % count;

  carouselCards.forEach((card, i) => {
    const theta = (i - step) * ((Math.PI * 2) / count);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const zNorm = Math.max(0, Math.min(1, (cosT + 1) * 0.5));
    const focus = Math.max(0, Math.min(1, (zNorm - 0.82) / 0.18));

    const x = sinT * radiusX;
    const y = cosT * radiusY;
    const scale = 0.54 + 0.46 * Math.pow(zNorm, 1.45);
    const yaw = -sinT * 28;
    const dim = Math.max(0, Math.min(0.78, Math.pow(1 - zNorm, 0.75) * 0.78));

    card.style.zIndex = String(Math.round(zNorm * 100));
    card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${yaw.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    card.style.borderColor = `rgba(255, 255, 255, ${(0.12 + focus * 0.52).toFixed(2)})`;
    card.style.boxShadow = focus > 0.4 ? `0 18px 42px rgba(0, 0, 0, ${(0.55 * focus).toFixed(2)})` : "none";
    card.querySelector(".card-dim").style.opacity = dim.toFixed(3);
  });

  carouselDots.forEach((dot, i) => dot.classList.toggle("is-active", i === focusedIdx));
}

function easeOutQuintCubic(t) {
  return 1 - Math.pow(1 - t, 3.2);
}

function spinTo(targetStep) {
  if (orbitAnimFrame) cancelAnimationFrame(orbitAnimFrame);
  const start = orbitValue;
  const count = CAROUSEL_GAMES.length;
  // Normalize shortest forward delta if clicking a dot directly
  let target = targetStep;
  if (Math.abs(target - start) > count / 2) {
    target = start + (((target - start) % count) + count) % count;
  }
  const startTime = performance.now();
  const duration = 700;

  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    orbitValue = start + (target - start) * easeOutQuintCubic(progress);
    layoutCarousel(orbitValue);
    if (progress < 1) {
      orbitAnimFrame = requestAnimationFrame(tick);
    } else {
      orbitValue = ((orbitValue % count) + count) % count;
      layoutCarousel(orbitValue);
      orbitAnimFrame = null;
    }
  }
  orbitAnimFrame = requestAnimationFrame(tick);
}

function restartOrbitTimer() {
  clearInterval(orbitAutoTimer);
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  orbitAutoTimer = setInterval(() => {
    if (!document.hidden) spinTo(Math.round(orbitValue) + 1);
  }, 2600);
}

window.addEventListener("resize", () => layoutCarousel(orbitValue));

/* Hero Live Platform Demo */
let demoIdx = 0;
let demoInteracted = false;
let demoTimer = null;

function renderDemo(idx) {
  demoIdx = idx;
  const preset = DEMO_PRESETS[idx];
  els.demoHint.textContent = preset.hint;
  els.demoTray.innerHTML = renderSequenceHtml(preset, preset.family);

  document.querySelectorAll("[data-demo]").forEach(btn => {
    const active = Number(btn.dataset.demo) === idx;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    const icon = btn.querySelector("img");
    icon.classList.toggle("active-invert", active);
    icon.classList.toggle("mono-icon", !active);
  });
}

document.querySelectorAll("[data-demo]").forEach(btn => {
  btn.addEventListener("click", () => {
    demoInteracted = true;
    clearInterval(demoTimer);
    renderDemo(Number(btn.dataset.demo));
  });
});

renderDemo(0);
demoTimer = setInterval(() => {
  if (!demoInteracted && !document.hidden) {
    renderDemo((demoIdx + 1) % DEMO_PRESETS.length);
  }
}, 3200);

/* Data Loading */
async function loadAllData() {
  try {
    const catalogResp = await fetch("data/catalog.json");
    if (!catalogResp.ok) throw new Error("Failed to load catalog.json");
    const catalog = await catalogResp.json();
    state.catalog = catalog;
    state.games = catalog.games.sort((a, b) => a.sortOrder - b.sortOrder);
    state.platforms = catalog.platforms.sort((a, b) => a.sortOrder - b.sortOrder);

    state.games.forEach(g => state.gamesById.set(g.id, g));
    state.platforms.forEach(p => state.platformsById.set(p.id, p));

    catalog.gamePlatforms.forEach(gp => {
      if (!state.gamePlatforms.has(gp.gameId)) state.gamePlatforms.set(gp.gameId, []);
      state.gamePlatforms.get(gp.gameId).push(gp.platformId);
    });

    catalog.categories.forEach(cat => {
      if (!state.categoriesByGame.has(cat.gameId)) state.categoriesByGame.set(cat.gameId, []);
      state.categoriesByGame.get(cat.gameId).push(cat);
    });

    const datasets = await Promise.all(
      catalog.datasetFiles.map(file => fetch(`data/${file}`).then(r => {
        if (!r.ok) throw new Error(`Failed to load ${file}`);
        return r.json();
      }))
    );

    const allCheats = [];
    for (const ds of datasets) {
      const game = state.gamesById.get(ds.gameId);
      const cats = state.categoriesByGame.get(ds.gameId) || [];
      const catBySlug = new Map(cats.map(c => [c.slug, c]));

      for (const raw of ds.cheats || []) {
        const cat = catBySlug.get(raw.categorySlug);
        const cheat = {
          ...raw,
          gameId: ds.gameId,
          gameTitle: game ? game.shortTitle : ds.gameId,
          gameFullTitle: game ? game.title : ds.gameId,
          categoryName: cat ? cat.name : raw.categorySlug
        };
        allCheats.push(cheat);
        state.cheatsById.set(cheat.id, cheat);
      }
    }
    state.cheats = allCheats;

    if (!state.gamesById.has(state.activeGameId)) {
      state.activeGameId = state.games[0]?.id || "gta_vi";
    }
    ensureCompatiblePlatform();

    els.footerVersion.textContent = `Content v${catalog.contentVersion} · Last updated ${catalog.lastUpdated}`;
    renderAll();
  } catch (err) {
    els.resultsCount.textContent = "Could not load cheat library";
    els.cheatsGrid.innerHTML = `
      <div class="empty-state">
        <h3>Serve over HTTP to load JSON data</h3>
        <p>Run <code>python3 -m http.server 8080</code> inside <code>cheatly-web/</code> and open <code>http://localhost:8080</code>.</p>
      </div>
    `;
    console.error(err);
  }
}

function getCompatiblePlatformIds(gameId) {
  return state.gamePlatforms.get(gameId) || [];
}

function ensureCompatiblePlatform() {
  const compatible = getCompatiblePlatformIds(state.activeGameId);
  if (compatible.length && !compatible.includes(state.activePlatformId)) {
    state.activePlatformId = compatible[0];
    localStorage.setItem(STORAGE.platform, state.activePlatformId);
  }
}

function pickBestInput(cheat, platformId) {
  if (!cheat.inputs || !cheat.inputs.length) return null;
  const exact = cheat.inputs.find(inp => (inp.platforms || []).includes(platformId));
  return exact || null;
}

/* Rendering */
function renderAll() {
  renderHeaderPlatform();
  renderGamesRail();
  renderCategoryPills();
  renderRecentSearches();
  renderQuickKeywords();
  renderRecentlyViewed();
  renderCheats();
  els.toggleAllGames.classList.toggle("is-active", state.searchAllGames);
  els.navCheats.classList.add("is-active");
}

function renderHeaderPlatform() {
  const p = state.platformsById.get(state.activePlatformId);
  if (!p) return;
  els.headerPlatformIcon.src = PLATFORM_ICON[p.family] || PLATFORM_ICON.PLAYSTATION;
  els.headerPlatformLabel.textContent = p.shortName;
}

function renderGamesRail() {
  const counts = new Map();
  for (const c of state.cheats) counts.set(c.gameId, (counts.get(c.gameId) || 0) + 1);

  const activeGame = state.gamesById.get(state.activeGameId);
  els.gameEyebrow.textContent = state.searchAllGames
    ? "Global Index · 6 Titles"
    : `${activeGame ? activeGame.releaseYear : ""} · ${counts.get(state.activeGameId) || 0} Cheats`;
  els.gameTitle.textContent = state.searchAllGames
    ? "All GTA Titles"
    : (activeGame ? activeGame.title : "Choose a title");

  els.gamesRail.innerHTML = state.games.map(g => {
    const active = !state.searchAllGames && g.id === state.activeGameId;
    return `
      <button class="game-tile ${active ? "is-active" : ""}" type="button" data-game="${escapeHtml(g.id)}" role="tab" aria-selected="${active}">
        <div class="game-tile-poster">
          <img src="${POSTER_MAP[g.id]}" alt="${escapeHtml(g.title)} cover" loading="lazy" />
          <span class="game-tile-count">${counts.get(g.id) || 0}</span>
        </div>
        <div class="game-tile-title">${escapeHtml(g.shortTitle)}</div>
        <div class="game-tile-meta">${g.releaseYear}</div>
      </button>
    `;
  }).join("");

  els.gamesRail.querySelectorAll("[data-game]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeGameId = btn.dataset.game;
      state.searchAllGames = false;
      state.activeCategorySlug = "all";
      localStorage.setItem(STORAGE.game, state.activeGameId);
      ensureCompatiblePlatform();
      renderAll();
    });
  });
}

function renderCategoryPills() {
  const pool = state.searchAllGames
    ? state.cheats
    : state.cheats.filter(c => c.gameId === state.activeGameId);

  const presentSlugs = new Set(pool.map(c => c.categorySlug));
  let cats = [];
  if (state.searchAllGames) {
    const seen = new Set();
    for (const c of state.cheats) {
      if (presentSlugs.has(c.categorySlug) && !seen.has(c.categorySlug)) {
        seen.add(c.categorySlug);
        cats.push({ slug: c.categorySlug, name: c.categoryName });
      }
    }
  } else {
    cats = (state.categoriesByGame.get(state.activeGameId) || [])
      .filter(cat => presentSlugs.has(cat.slug));
  }

  if (state.activeCategorySlug !== "all" && !presentSlugs.has(state.activeCategorySlug)) {
    state.activeCategorySlug = "all";
  }

  const allPill = `<button class="pill pill-sm ${state.activeCategorySlug === "all" ? "is-active" : ""}" type="button" data-cat="all">All</button>`;
  const rest = cats.map(cat =>
    `<button class="pill pill-sm ${state.activeCategorySlug === cat.slug ? "is-active" : ""}" type="button" data-cat="${escapeHtml(cat.slug)}">${escapeHtml(cat.name)}</button>`
  ).join("");

  els.categoryPills.innerHTML = allPill + rest;
  els.categoryPills.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeCategorySlug = btn.dataset.cat;
      renderCategoryPills();
      renderCheats();
    });
  });
}

function saveRecentSearch(raw) {
  const cleaned = raw.trim();
  if (cleaned.length < 2) return;
  const next = [cleaned, ...state.recentSearches.filter(q => q.toLowerCase() !== cleaned.toLowerCase())].slice(0, 10);
  state.recentSearches = next;
  writeJson(STORAGE.recentSearches, next);
  renderRecentSearches();
}

function renderRecentSearches() {
  if (!state.recentSearches.length) {
    els.recentSearchesRow.style.display = "none";
    return;
  }
  els.recentSearchesRow.style.display = "flex";
  els.recentSearchesList.innerHTML = state.recentSearches.map(q => `
    <span class="pill pill-sm">
      <button type="button" data-recent-q="${escapeHtml(q)}" style="border:none;background:transparent;padding:0;cursor:pointer;font-weight:600">${escapeHtml(q)}</button>
      <button class="pill-close" type="button" data-remove-q="${escapeHtml(q)}" aria-label="Remove ${escapeHtml(q)}">&times;</button>
    </span>
  `).join("");

  els.recentSearchesList.querySelectorAll("[data-recent-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      els.searchInput.value = btn.dataset.recentQ;
      state.searchQuery = btn.dataset.recentQ;
      els.searchClear.classList.add("is-visible");
      renderCheats();
    });
  });

  els.recentSearchesList.querySelectorAll("[data-remove-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.removeQ;
      state.recentSearches = state.recentSearches.filter(q => q !== target);
      writeJson(STORAGE.recentSearches, state.recentSearches);
      renderRecentSearches();
    });
  });
}

function renderQuickKeywords() {
  els.quickKeywords.innerHTML = QUICK_KEYWORDS.map(kw =>
    `<button class="pill pill-sm" type="button" data-quick="${escapeHtml(kw)}">${escapeHtml(kw)}</button>`
  ).join("");
  els.quickKeywords.querySelectorAll("[data-quick]").forEach(btn => {
    btn.addEventListener("click", () => {
      const kw = btn.dataset.quick;
      els.searchInput.value = kw;
      state.searchQuery = kw;
      els.searchClear.classList.add("is-visible");
      saveRecentSearch(kw);
      renderCheats();
    });
  });
}

function renderRecentlyViewed() {
  const items = state.recentlyViewed.map(id => state.cheatsById.get(id)).filter(Boolean);
  if (!items.length) {
    els.recentlyViewedSection.style.display = "none";
    return;
  }
  els.recentlyViewedSection.style.display = "block";
  els.recentlyViewedList.innerHTML = items.map(c => `
    <button class="recent-chip" type="button" data-open-cheat="${escapeHtml(c.id)}">
      <span>${escapeHtml(c.title)}</span>
      <small>${escapeHtml(c.gameTitle)}</small>
    </button>
  `).join("");
  els.recentlyViewedList.querySelectorAll("[data-open-cheat]").forEach(btn => {
    btn.addEventListener("click", () => openCheatModal(btn.dataset.openCheat));
  });
}

function getFilteredCheats() {
  let list = state.cheats;
  if (!state.searchAllGames) {
    list = list.filter(c => c.gameId === state.activeGameId);
  }
  if (state.activeCategorySlug !== "all") {
    list = list.filter(c => c.categorySlug === state.activeCategorySlug);
  }
  if (state.searchQuery.trim()) {
    list = rankAndFilterCheats(list, state.searchQuery);
  }
  return list;
}

function renderCheats() {
  const items = getFilteredCheats();
  const activePlatform = state.platformsById.get(state.activePlatformId);
  const activeFamily = activePlatform ? activePlatform.family : "PLAYSTATION";
  const label = items.length === 1 ? "1 cheat" : `${items.length} cheats`;
  els.resultsCount.textContent = state.searchQuery.trim()
    ? `${label} for "${state.searchQuery.trim()}"`
    : `${label} · ${activePlatform ? activePlatform.name : ""}`;

  if (!items.length) {
    els.cheatsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No cheats found</h3>
        <p>Try clearing filters or searching another keyword like "no police", "god mode", or "tank".</p>
        <button class="btn-ghost" type="button" id="emptyResetBtn">Reset Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById("emptyResetBtn");
    resetBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeCategorySlug = "all";
      els.searchInput.value = "";
      els.searchClear.classList.remove("is-visible");
      renderAll();
    });
    return;
  }

  els.cheatsGrid.innerHTML = items.map(cheat => {
    const input = pickBestInput(cheat, state.activePlatformId);
    const inputHtml = input
      ? renderSequenceHtml(input, activeFamily, { maxCompact: 8 })
      : `<span class="seq-unavailable">Not on ${escapeHtml(activePlatform ? activePlatform.shortName : "platform")} — tap to view other platforms</span>`;

    return `
      <article class="cheat-card" data-open-cheat="${escapeHtml(cheat.id)}" tabindex="0" role="button" aria-label="${escapeHtml(cheat.title)}">
        <div class="cheat-card-top">
          <div>
            <div class="cheat-eyebrow">
              <span>${escapeHtml(cheat.gameTitle)} · ${escapeHtml(cheat.categoryName)}</span>
              <span class="status-badge status-${escapeHtml(cheat.verificationStatus)}">${escapeHtml(cheat.verificationStatus)}</span>
            </div>
            <h3 class="cheat-title">${escapeHtml(cheat.title)}</h3>
          </div>
        </div>
        <p class="cheat-desc">${escapeHtml(cheat.description || cheat.effect || "")}</p>
        <div class="seq-tray">${inputHtml}</div>
      </article>
    `;
  }).join("");

  els.cheatsGrid.querySelectorAll("[data-open-cheat]").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-copy-phone]")) return;
      openCheatModal(card.dataset.openCheat);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCheatModal(card.dataset.openCheat);
      }
    });
  });

  els.cheatsGrid.querySelectorAll("[data-copy-phone]").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await copyText(btn.dataset.copyPhone, `Copied ${btn.dataset.copyPhone}`);
    });
  });
}

async function copyText(text, toastMsg = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(toastMsg);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(toastMsg);
  }
}

/* Cheat Detail Modal */
function openCheatModal(cheatId) {
  const cheat = state.cheatsById.get(cheatId);
  if (!cheat) return;
  state.modalCheatId = cheatId;

  // Save recently viewed
  state.recentlyViewed = [cheatId, ...state.recentlyViewed.filter(id => id !== cheatId)].slice(0, 8);
  writeJson(STORAGE.recentCheats, state.recentlyViewed);
  renderRecentlyViewed();

  const compatible = [];
  for (const inp of cheat.inputs || []) {
    for (const pid of inp.platforms || []) {
      if (!compatible.includes(pid) && state.platformsById.has(pid)) compatible.push(pid);
    }
  }
  state.modalPlatformId = compatible.includes(state.activePlatformId)
    ? state.activePlatformId
    : (compatible[0] || state.activePlatformId);

  els.modalEyebrow.innerHTML = `
    <span>${escapeHtml(cheat.gameFullTitle)} · ${escapeHtml(cheat.categoryName)}</span>
    <span class="status-badge status-${escapeHtml(cheat.verificationStatus)}">${escapeHtml(cheat.verificationStatus)}</span>
  `;
  els.modalTitle.textContent = cheat.title;
  els.modalDesc.textContent = cheat.effect || cheat.description || "";

  renderModalPlatformContent(cheat, compatible);
  els.cheatModal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function renderModalPlatformContent(cheat, compatible) {
  els.modalPlatformTabs.innerHTML = compatible.map(pid => {
    const p = state.platformsById.get(pid);
    const active = pid === state.modalPlatformId;
    return `<button class="pill pill-sm ${active ? "is-active" : ""}" type="button" data-mp="${escapeHtml(pid)}">${escapeHtml(p ? p.shortName : pid)}</button>`;
  }).join("");

  els.modalPlatformTabs.querySelectorAll("[data-mp]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.modalPlatformId = btn.dataset.mp;
      renderModalPlatformContent(cheat, compatible);
    });
  });

  const p = state.platformsById.get(state.modalPlatformId);
  const input = pickBestInput(cheat, state.modalPlatformId);
  els.modalSequenceBox.innerHTML = input
    ? renderSequenceHtml(input, p ? p.family : "PLAYSTATION", { large: true })
    : `<span class="seq-unavailable">No compatible input available for this platform.</span>`;

  els.modalSequenceBox.querySelectorAll("[data-copy-phone]").forEach(btn => {
    btn.addEventListener("click", () => copyText(btn.dataset.copyPhone, `Copied ${btn.dataset.copyPhone}`));
  });

  els.modalCopyBtn.onclick = () => {
    if (!input) return;
    copyText(formatCopySequence(input), "Copied cheat sequence");
  };
  els.modalCopyBtn.style.display = input ? "inline-flex" : "none";

  els.modalShareBtn.onclick = async () => {
    const seqStr = input ? formatCopySequence(input) : "";
    const shareText = `${cheat.title} (${cheat.gameFullTitle}${p ? " · " + p.name : ""})\n${seqStr}\n${cheat.effect || cheat.description || ""}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: cheat.title, text: shareText });
        return;
      } catch {}
    }
    await copyText(shareText, "Copied share text");
  };

  const info = [];
  if (input && input.activationInstructions) {
    info.push({ label: "How to Activate", value: input.activationInstructions });
  }
  if (cheat.unlockRequirement) {
    info.push({ label: "Unlock Requirement", value: cheat.unlockRequirement });
  }
  if (cheat.notes) {
    info.push({ label: "Notes", value: cheat.notes });
  }
  if (cheat.sourceReferences && cheat.sourceReferences.length) {
    info.push({ label: "Sources", value: cheat.sourceReferences.join(" · ") });
  }
  if (cheat.lastVerifiedAt) {
    info.push({ label: "Last Checked", value: cheat.lastVerifiedAt });
  }

  els.modalInfoList.innerHTML = info.map(row => `
    <div class="info-item">
      <strong>${escapeHtml(row.label)}</strong>
      <span>${escapeHtml(row.value)}</span>
    </div>
  `).join("");
}

function closeCheatModal() {
  els.cheatModal.classList.remove("is-open");
  state.modalCheatId = null;
  document.body.style.overflow = "";
}

/* Platform Modal */
function openPlatformModal() {
  const game = state.gamesById.get(state.activeGameId);
  els.platformModalGame.textContent = game ? game.title : "Active Game";
  const compatible = getCompatiblePlatformIds(state.activeGameId);

  els.platformModalList.innerHTML = compatible.map(pid => {
    const p = state.platformsById.get(pid);
    if (!p) return "";
    const active = pid === state.activePlatformId;
    return `
      <button class="platform-option ${active ? "is-active" : ""}" type="button" data-select-platform="${escapeHtml(pid)}">
        <div class="platform-option-left">
          <img class="mono-icon" src="${PLATFORM_ICON[p.family] || PLATFORM_ICON.PLAYSTATION}" alt="" />
          <div>
            <div class="platform-option-name">${escapeHtml(p.name)}</div>
            <div class="platform-option-sub">${escapeHtml(p.generation || "")}</div>
          </div>
        </div>
        <span>${active ? "Active" : ""}</span>
      </button>
    `;
  }).join("");

  els.platformModalList.querySelectorAll("[data-select-platform]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activePlatformId = btn.dataset.selectPlatform;
      localStorage.setItem(STORAGE.platform, state.activePlatformId);
      closePlatformModal();
      renderHeaderPlatform();
      renderCheats();
      showToast(`Switched to ${state.platformsById.get(state.activePlatformId)?.name || "platform"}`);
    });
  });

  els.platformModal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closePlatformModal() {
  els.platformModal.classList.remove("is-open");
  document.body.style.overflow = "";
}

/* Event Wiring */
let searchDebounce = null;
els.searchInput.addEventListener("input", () => {
  const val = els.searchInput.value;
  state.searchQuery = val;
  els.searchClear.classList.toggle("is-visible", val.length > 0);
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    renderCheats();
  }, 110);
});

els.searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && els.searchInput.value.trim()) {
    saveRecentSearch(els.searchInput.value);
  }
});

els.searchClear.addEventListener("click", () => {
  els.searchInput.value = "";
  state.searchQuery = "";
  els.searchClear.classList.remove("is-visible");
  els.searchInput.focus();
  renderCheats();
});

els.clearRecentSearches.addEventListener("click", () => {
  state.recentSearches = [];
  writeJson(STORAGE.recentSearches, []);
  renderRecentSearches();
});

els.toggleAllGames.addEventListener("click", () => {
  state.searchAllGames = !state.searchAllGames;
  state.activeCategorySlug = "all";
  renderAll();
});

els.navCheats.addEventListener("click", () => {
  renderAll();
});

els.platformPickerBtn.addEventListener("click", openPlatformModal);
els.closePlatformModal.addEventListener("click", closePlatformModal);
els.platformModal.addEventListener("click", (e) => { if (e.target === els.platformModal) closePlatformModal(); });

els.closeCheatModal.addEventListener("click", closeCheatModal);
els.cheatModal.addEventListener("click", (e) => { if (e.target === els.cheatModal) closeCheatModal(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (els.cheatModal.classList.contains("is-open")) closeCheatModal();
    if (els.platformModal.classList.contains("is-open")) closePlatformModal();
  } else if (e.key === "/" && document.activeElement !== els.searchInput && !els.cheatModal.classList.contains("is-open")) {
    e.preventDefault();
    els.searchInput.focus();
    document.getElementById("explorer").scrollIntoView({ behavior: "smooth" });
  }
});

initCarousel();
loadAllData();
