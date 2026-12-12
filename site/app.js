const DATA_URLS = ["./data/repos.json", "../data/repos.json"];

const state = {
  all: [],
  categories: [],
  query: "",
  category: "all",
  level: "all",
  sort: "curated",
  total: 0,
};

const els = {
  grid: document.getElementById("grid"),
  filters: document.getElementById("filters"),
  levels: document.getElementById("levels"),
  search: document.getElementById("search"),
  sort: document.getElementById("sort"),
  count: document.getElementById("result-count"),
  empty: document.getElementById("empty"),
  reset: document.getElementById("reset"),
};

const LEVELS = [
  { id: "all", label: "All levels" },
  { id: "core", label: "必读 · Core" },
  { id: "advanced", label: "进阶 · Advanced" },
  { id: "optional", label: "选读 · Optional" },
];

const LEVEL_CLASS = { core: "level-core", advanced: "level-advanced", optional: "level-optional" };
const LEVEL_LABEL = { core: "必读", advanced: "进阶", optional: "选读" };
const LEVEL_ORDER = { core: 0, advanced: 1, optional: 2 };

const LANG_COLORS = {
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Rust: "#dea584",
  Go: "#00ADD8",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Ruby: "#701516",
  Cuda: "#3A4E3A",
  "Jupyter Notebook": "#DA5B0B",
  HTML: "#e34c26",
  MDX: "#fcb32c",
  Astro: "#ff5a03",
  MLIR: "#5A5A5A",
  "C#": "#178600",
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function highlight(text, query) {
  const safe = escapeHtml(text);
  if (!query) return safe;
  try {
    const re = new RegExp(`(${escapeRegExp(query)})`, "gi");
    return safe.replace(re, "<mark>$1</mark>");
  } catch {
    return safe;
  }
}

function formatStars(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

function animateNumber(el, target, formatter) {
  const duration = 900;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatter(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

async function loadData() {
  let lastError;
  for (const url of DATA_URLS) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

function renderStats(stats) {
  const values = {
    questions: stats.questions || 0,
    repos: stats.repos || 0,
    stars: stats.stars || 0,
    papers: stats.papers || 0,
  };
  document.querySelectorAll("[data-stat]").forEach((el) => {
    const key = el.dataset.stat;
    const target = values[key] || 0;
    const formatter = key === "stars" ? formatStars : (n) => n.toLocaleString("en-US");
    animateNumber(el, target, formatter);
  });
}

function renderFilters() {
  const all = document.createElement("button");
  all.className = "chip";
  all.type = "button";
  all.dataset.id = "all";
  all.setAttribute("aria-pressed", String(state.category === "all"));
  all.innerHTML = `All <span class="count">${state.total}</span>`;
  els.filters.appendChild(all);

  state.categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.dataset.id = category.id;
    button.setAttribute("aria-pressed", String(state.category === category.id));
    button.innerHTML = `${category.emoji} ${escapeHtml(category.name_en)} <span class="count">${category.count}</span>`;
    els.filters.appendChild(button);
  });

  LEVELS.forEach((level) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.dataset.level = level.id;
    button.setAttribute("aria-pressed", String(state.level === level.id));
    button.textContent = level.label;
    els.levels.appendChild(button);
  });
}

function syncFilters() {
  els.filters.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.id === state.category));
  });
  els.levels.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.level === state.level));
  });
}

function matches(repo, query) {
  if (!query) return true;
  const haystack = [
    repo.repo,
    repo.canonical,
    repo.note_zh,
    repo.why_zh,
    repo.description,
    repo.language,
    repo.categoryName,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function sortRepos(repos) {
  const cloned = [...repos];
  if (state.sort === "alpha") {
    cloned.sort((a, b) => a.repo.localeCompare(b.repo));
  } else if (state.sort === "level") {
    cloned.sort((a, b) => (LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]) || (b.stars - a.stars));
  } else if (state.sort === "curated") {
    cloned.sort((a, b) => (a.categoryOrder - b.categoryOrder) || (b.stars - a.stars));
  } else {
    cloned.sort((a, b) => b.stars - a.stars);
  }
  return cloned;
}

function card(repo, index) {
  const langColor = LANG_COLORS[repo.language] || "#8c9bc0";
  const why = repo.why_zh
    ? `<p class="why">${highlight(repo.why_zh, state.query)}</p>`
    : "";
  const language = repo.language
    ? `<span class="lang"><i style="background:${langColor}"></i>${escapeHtml(repo.language)}</span>`
    : "";
  const archived = repo.archived ? `<span class="lang">archived</span>` : "";
  const year = repo.pushed_at ? String(repo.pushed_at).slice(0, 4) : "";

  return `
    <article class="card" style="--i:${Math.min(index, 20)}">
      <div class="card-top">
        <span class="cat">${repo.categoryEmoji} ${escapeHtml(repo.categoryName)}</span>
        <span class="level ${LEVEL_CLASS[repo.level]}">${LEVEL_LABEL[repo.level]}</span>
      </div>
      <h3><a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">${highlight(repo.repo, state.query)}</a></h3>
      <p class="note">${highlight(repo.note_zh, state.query)}</p>
      ${why}
      <div class="meta">
        <span class="stars">★ ${formatStars(repo.stars)}</span>
        ${language}
        ${year ? `<span>${year}</span>` : ""}
        ${archived}
      </div>
    </article>`;
}

function render() {
  const query = state.query.trim();
  const filtered = [];
  state.all.forEach((repo) => {
    if (state.category !== "all" && repo.category !== state.category) return;
    if (state.level !== "all" && repo.level !== state.level) return;
    if (!matches(repo, query)) return;
    filtered.push(repo);
  });

  const sorted = sortRepos(filtered);
  els.grid.innerHTML = sorted.map(card).join("");
  els.empty.hidden = sorted.length !== 0;
  els.count.textContent = query || state.category !== "all" || state.level !== "all"
    ? `${sorted.length} of ${state.total} repositories`
    : `${state.total} repositories · weekly star refresh`;

  syncFilters();
}

function resetFilters() {
  state.query = "";
  state.category = "all";
  state.level = "all";
  els.search.value = "";
  render();
}

function flatten(payload) {
  const all = [];
  payload.categories.forEach((category, categoryIndex) => {
    category.repos.forEach((repo) => {
      all.push({
        ...repo,
        category: category.id,
        categoryOrder: categoryIndex,
        categoryName: category.name_zh,
        categoryNameEn: category.name_en,
        categoryEmoji: category.emoji,
      });
    });
  });
  return all;
}

function bind() {
  els.search.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });

  els.filters.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.id;
    render();
  });

  els.levels.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.level = chip.dataset.level;
    render();
  });

  els.sort.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });

  els.reset.addEventListener("click", resetFilters);

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== els.search) {
      event.preventDefault();
      els.search.focus();
    }
    if (event.key === "Escape" && document.activeElement === els.search) {
      els.search.value = "";
      state.query = "";
      render();
      els.search.blur();
    }
  });
}

function updatePlaceholder() {
  const narrow = window.matchMedia("(max-width: 640px)").matches;
  els.search.placeholder = narrow
    ? `Search ${state.total} repos…`
    : `Search ${state.total} repositories — try “MCP”, “RAG”, “vLLM”, “memory”…`;
}

async function init() {
  try {
    const payload = await loadData();
    state.categories = payload.categories;
    state.all = flatten(payload);
    state.total = state.all.length;
    updatePlaceholder();
    window.addEventListener("resize", updatePlaceholder);
    renderStats(payload.stats);
    renderFilters();
    render();
    bind();
  } catch (error) {
    els.count.textContent = "Could not load data/repos.json";
    els.grid.innerHTML = `
      <div class="empty" style="grid-column:1/-1">
        <p>Failed to load the repository data.</p>
        <p class="muted">Open the static index instead: <a href="https://github.com/Serennity007/awesome-agent-interview/blob/main/docs/repo-index.md">docs/repo-index.md</a></p>
      </div>`;
    console.error(error);
  }
}

init();
