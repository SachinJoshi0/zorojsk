// ZOROJSK-PUBLIC/script.js
const isSupabaseConfigured =
  typeof SUPABASE_URL !== "undefined" &&
  SUPABASE_URL.startsWith("http") &&
  !SUPABASE_URL.includes("YOUR_PROJECT_ID");

const db = isSupabaseConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

let allCategories = [];
let allElements = [];
let allTutorials = [];
let currentElement = null;
let heroDemoIdx = 0;

// 10 Built-In Live Interactive Components (Zero static thumbnails)
const DEMO_CATEGORIES = [
  { id: "c1", name: "Buttons", slug: "buttons", description: "Magnetic, glow & kinetic triggers" },
  { id: "c2", name: "Cards", slug: "cards", description: "Glassmorphism & 3D hover cards" },
  { id: "c3", name: "Loaders", slug: "loaders", description: "Pure CSS spinners & morph rings" },
  { id: "c4", name: "Forms", slug: "forms", description: "Animated toggles & glowing inputs" },
  { id: "c5", name: "Text Effects", slug: "text-effects", description: "Gradient shimmer & kinetic type" },
  { id: "c6", name: "Navigation Bars", slug: "navigation-bars", description: "Floating docks & morph tabs" }
];

const DEMO_ELEMENTS = [
  {
    id: "e1",
    name: "Magnetic Cyber Button",
    slug: "magnetic-cyber-button",
    categoryName: "Buttons",
    categorySlug: "buttons",
    description: "Cursor-following magnetic button with sweeping light reflection.",
    responsive: true,
    is_featured: true,
    views_count: 340,
    tags: ["button", "magnetic", "hover", "js"],
    tutorial_url: "",
    html_code: `<button class="mag-btn" id="magBtn">Hover &amp; Click Me</button>`,
    css_code: `.mag-btn {
  padding: 14px 28px;
  font-size: 14px;
  font-weight: 700;
  color: #171717;
  background: linear-gradient(135deg, #FF9B45, #F47721);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(244, 119, 33, 0.4);
  transition: transform 0.15s ease-out, box-shadow 0.2s ease;
}
.mag-btn:hover { box-shadow: 0 12px 30px rgba(244, 119, 33, 0.65); }`,
    js_code: `const btn = document.getElementById('magBtn');
btn.addEventListener('mousemove', (e) => {
  const r = btn.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * 0.35;
  const y = (e.clientY - r.top - r.height / 2) * 0.35;
  btn.style.transform = \`translate(\${x}px, \${y}px)\`;
});
btn.addEventListener('mouseleave', () => btn.style.transform = 'translate(0,0)');
btn.addEventListener('click', () => {
  btn.textContent = 'Triggered!';
  setTimeout(() => btn.textContent = 'Hover & Click Me', 800);
});`
  },
  {
    id: "e2",
    name: "Frosted Aurora Glass Card",
    slug: "frosted-aurora-glass-card",
    categoryName: "Cards",
    categorySlug: "cards",
    description: "Translucent backdrop-blur card with animated gradient border aura.",
    responsive: true,
    is_featured: true,
    views_count: 295,
    tags: ["card", "glassmorphism", "blur", "css"],
    tutorial_url: "",
    html_code: `<div class="aurora-card">
  <span class="tag">GLASS UI</span>
  <h3>ZOROJSK Vault</h3>
  <p>Zero dependencies. Pure HTML &amp; CSS frosted glass.</p>
</div>`,
    css_code: `.aurora-card {
  width: 240px;
  padding: 20px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #F5F5F5;
  transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), border-color 0.25s;
}
.aurora-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #319BD8;
}
.aurora-card .tag {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 99px;
  background: #319BD8;
  color: #fff;
}
.aurora-card h3 { margin: 12px 0 6px; font-size: 17px; }
.aurora-card p { margin: 0; font-size: 12.5px; opacity: 0.8; }`,
    js_code: ``
  },
  {
    id: "e3",
    name: "Quantum Dual-Ring Loader",
    slug: "quantum-dual-ring-loader",
    categoryName: "Loaders",
    categorySlug: "loaders",
    description: "Counter-rotating Ice Blue and Orange orbital rings in pure CSS.",
    responsive: true,
    is_featured: true,
    views_count: 260,
    tags: ["loader", "spinner", "keyframes", "pure-css"],
    tutorial_url: "",
    html_code: `<div class="q-loader"><span></span></div>`,
    css_code: `.q-loader {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: #319BD8;
  border-right-color: #319BD8;
  animation: spinCW 1s linear infinite;
}
.q-loader span {
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-bottom-color: #FF9B45;
  border-left-color: #FF9B45;
  animation: spinCCW 0.65s linear infinite;
}
@keyframes spinCW { to { transform: rotate(360deg); } }
@keyframes spinCCW { to { transform: rotate(-360deg); } }`,
    js_code: ``
  },
  {
    id: "e4",
    name: "Kinetic Cyber Switch",
    slug: "kinetic-cyber-switch",
    categoryName: "Forms",
    categorySlug: "forms",
    description: "Spring-animated toggle switch transitioning between Ice Blue and Orange.",
    responsive: true,
    is_featured: true,
    views_count: 210,
    tags: ["toggle", "switch", "checkbox", "form"],
    tutorial_url: "",
    html_code: `<label class="cyber-switch">
  <input type="checkbox" checked />
  <span class="slider"></span>
</label>`,
    css_code: `.cyber-switch {
  position: relative;
  display: inline-block;
  width: 64px;
  height: 34px;
}
.cyber-switch input { opacity: 0; width: 0; height: 0; }
.slider {
  position: absolute;
  inset: 0;
  background: #2b3540;
  border-radius: 99px;
  cursor: pointer;
  transition: background 0.3s;
}
.slider::before {
  content: "";
  position: absolute;
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background: #319BD8;
  border-radius: 50%;
  transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.3s;
}
input:checked + .slider { background: rgba(255, 155, 69, 0.25); }
input:checked + .slider::before {
  transform: translateX(30px);
  background: #FF9B45;
}`,
    js_code: ``
  },
  {
    id: "e5",
    name: "Liquid Shimmer Headline",
    slug: "liquid-shimmer-headline",
    categoryName: "Text Effects",
    categorySlug: "text-effects",
    description: "Continuous specular gradient sweep across bold display typography.",
    responsive: true,
    is_featured: true,
    views_count: 190,
    tags: ["text", "gradient", "shimmer", "animation"],
    tutorial_url: "",
    html_code: `<h2 class="shimmer-txt">ZOROJSK MOTION</h2>`,
    css_code: `.shimmer-txt {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.04em;
  background: linear-gradient(90deg, #319BD8, #FF9B45, #79C8F5, #319BD8);
  background-size: 250% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: textSweep 3.5s linear infinite;
}
@keyframes textSweep {
  to { background-position: 250% center; }
}`,
    js_code: ``
  },
  {
    id: "e6",
    name: "Pulse Radar Beacon",
    slug: "pulse-radar-beacon",
    categoryName: "Loaders",
    categorySlug: "loaders",
    description: "Expanding sonar wave rings for live status indicators and maps.",
    responsive: true,
    is_featured: true,
    views_count: 175,
    tags: ["pulse", "radar", "status", "keyframes"],
    tutorial_url: "",
    html_code: `<div class="radar-core"></div>`,
    css_code: `.radar-core {
  position: relative;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #FF9B45;
}
.radar-core::before, .radar-core::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid #FF9B45;
  animation: sonar 1.8s ease-out infinite;
}
.radar-core::after { animation-delay: 0.9s; }
@keyframes sonar {
  0% { transform: scale(1); opacity: 0.9; }
  100% { transform: scale(3.6); opacity: 0; }
}`,
    js_code: ``
  }
];

const DEMO_TUTORIALS = [
  {
    id: "t1",
    title: "Build a Magnetic Cursor-Tracking Button in Vanilla JS",
    description: "Learn bounding-box math, spring easing, and layered glow shadows without external libraries.",
    youtube_url: "https://youtube.com"
  },
  {
    id: "t2",
    title: "Pure CSS Dual-Ring Quantum Loader Tutorial",
    description: "Master opposing keyframe rotations and transparent border arcs in under 20 lines of CSS.",
    youtube_url: "https://youtube.com"
  }
];

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  initKeyboardShortcuts();
  await loadPublicData();
  renderHeroPlayground();
  handleHashRoute();
  window.addEventListener("hashchange", handleHashRoute);
});

// ==================== THEME (ICE BLUE / ORANGE) ====================
function initTheme() {
  const saved = localStorage.getItem("zorojsk_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeLabel(saved);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("zorojsk_theme", next);
    updateThemeLabel(next);
  });
}

function updateThemeLabel(theme) {
  document.getElementById("themeText").textContent =
    theme === "dark" ? "ORANGE DARK" : "ICE BLUE LIGHT";
}

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "/") {
      e.preventDefault();
      focusGlobalSearch();
    } else if (e.key === "1") navigateTo("home");
    else if (e.key === "2") navigateTo("elements");
    else if (e.key === "3") navigateTo("tutorials");
    else if (e.key === "4") navigateTo("about");
  });
}

function focusGlobalSearch() {
  navigateTo("elements");
  setTimeout(() => {
    const input = document.getElementById("librarySearchInput");
    if (input) input.focus();
  }, 120);
}

// ==================== LOAD DATA ====================
async function loadPublicData() {
  if (!db) {
    allCategories = DEMO_CATEGORIES;
    allElements = DEMO_ELEMENTS;
    allTutorials = DEMO_TUTORIALS;
    renderAllViews();
    return;
  }

  try {
    const [catRes, elRes, tutRes] = await Promise.all([
      db.from("categories").select("*").order("name"),
      db
        .from("elements")
        .select("*, categories(name, slug), element_tags(tag)")
        .eq("status", "published")
        .order("created_at", { ascending: false }),
      db.from("tutorials").select("*").order("created_at", { ascending: false })
    ]);

    if (catRes.error) throw catRes.error;
    if (elRes.error) throw elRes.error;

    allCategories = catRes.data || [];
    allElements = (elRes.data || []).map((el) => ({
      ...el,
      categoryName: el.categories?.name || "Other",
      categorySlug: el.categories?.slug || "other",
      tags: (el.element_tags || []).map((t) => t.tag)
    }));
    allTutorials = tutRes.data || [];
    renderAllViews();
  } catch (err) {
    console.warn("Using built-in live components:", err.message);
    allCategories = DEMO_CATEGORIES;
    allElements = DEMO_ELEMENTS;
    allTutorials = DEMO_TUTORIALS;
    renderAllViews();
  }
}

function renderAllViews() {
  document.getElementById("hudLiveCount").textContent = `${allElements.length} LIVE`;
  renderHome();
  populateFilterControls();
  applyLibraryFilters();
  renderTutorials();
}

// ==================== HERO INTERACTIVE PLAYGROUND ====================
function renderHeroPlayground() {
  if (!allElements.length) return;
  const el = allElements[heroDemoIdx % allElements.length];
  document.getElementById("heroDemoName").textContent = `0${(heroDemoIdx % allElements.length) + 1} // ${el.name}`;
  document.getElementById("heroDemoIframe").srcdoc = buildSandboxSrcDoc(
    el.html_code,
    el.css_code,
    el.js_code
  );
}

function cycleHeroDemo() {
  heroDemoIdx++;
  renderHeroPlayground();
}

function copyHeroDemo() {
  if (!allElements.length) return;
  copyElementCode(allElements[heroDemoIdx % allElements.length], "all");
}

// ==================== ROUTING & DOCK ====================
function navigateTo(viewName, param = null) {
  if (viewName === "element" && param) {
    window.location.hash = `element/${param}`;
    return;
  }
  window.location.hash = viewName;
}

function handleHashRoute() {
  const hash = window.location.hash.replace("#", "") || "home";
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".dock-item").forEach((d) => d.classList.remove("active"));

  if (hash.startsWith("element/")) {
    const slug = hash.replace("element/", "");
    document.getElementById("view-detail").classList.add("active");
    openElementDetail(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const targetView = document.getElementById(`view-${hash}`) ? hash : "home";
  document.getElementById(`view-${targetView}`).classList.add("active");

  const activeDock = document.querySelector(`.dock-item[data-nav="${targetView}"]`);
  if (activeDock) activeDock.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildSandboxSrcDoc(html, css, js, isCardThumbnail = false) {
  const rawHtml = (html || "").trim();
  const isFullDoc = /^<!doctype/i.test(rawHtml) || /^<html[\s>]/i.test(rawHtml);

  // Only treat as a full webpage if it has navigation/footer structure or substantial multi-section markup
  const hasPageStructure = /<(nav|footer)\b/i.test(rawHtml) && /<(section|main|header)\b/i.test(rawHtml);
  const isFullPage = (isFullDoc && rawHtml.length > 1400) || hasPageStructure;

  const thumbScaleCSS =
    isCardThumbnail && isFullPage
      ? `html { width: 1280px; height: 800px; transform: scale(0.26); transform-origin: top left; overflow: hidden; }`
      : "";

  // Keep single components centered on a transparent stage so Flip Stage BG controls the background
  // Gently fit taller card components inside small grid thumbnails without clipping
  const isLargerCard = !isFullPage && (/card|glass|modal|box|panel/i.test(rawHtml) || /height\s*:\s*(2[5-9]\d|[3-9]\d\d)px/i.test(css || ""));
  const componentBodyOverride = !isFullPage
    ? `body {
        background: transparent !important;
        display: grid !important;
        place-items: center !important;
        min-height: 100vh !important;
        margin: 0 !important;
        padding: 16px !important;
        overflow: hidden !important;
        ${isCardThumbnail && isLargerCard ? "zoom: 0.72;" : ""}
      }`
    : "";

  if (isFullDoc) {
    let doc = rawHtml;
    const extraCSS = `${css || ""}\n${thumbScaleCSS}\n${componentBodyOverride}`.trim();
    if (extraCSS) {
      const styleTag = `<style>${extraCSS}</style>`;
      doc = /<\/head>/i.test(doc) ? doc.replace(/<\/head>/i, `${styleTag}</head>`) : styleTag + doc;
    }
    if (js) {
      const scriptTag = `<script>try{${js}}catch(e){console.error(e);}<\/script>`;
      doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>/i, `${scriptTag}</body>`) : doc + scriptTag;
    }
    return doc;
  }

  const baseBodyCSS = isFullPage
    ? `margin: 0; padding: 0; min-height: 100vh; width: 100%; overflow-x: hidden; overflow-y: ${isCardThumbnail ? "hidden" : "auto"};`
    : `margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px; background: transparent; font-family: system-ui, -apple-system, sans-serif; overflow: hidden;`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    body { ${baseBodyCSS} }
    ${css || ""}
    ${thumbScaleCSS}
    ${componentBodyOverride}
  </style>
</head>
<body>
  ${rawHtml}
  <script>
    try { ${js || ""} } catch (e) { console.error(e); }
  <\/script>
</body>
</html>`;
}

const iframeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const iframe = entry.target;
        const elId = iframe.getAttribute("data-element-id");
        const el = allElements.find((item) => String(item.id) === String(elId));
        if (el && !iframe.srcdoc) {
          iframe.srcdoc = buildSandboxSrcDoc(el.html_code, el.css_code, el.js_code, true);
        }
        iframeObserver.unobserve(iframe);
      }
    });
  },
  { rootMargin: "200px" }
);

function attachCardPhysics(container) {
  container.querySelectorAll(".vault-card").forEach((card, i) => {
    card.style.animationDelay = `${Math.min(i * 55, 350)}ms`;
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  container.querySelectorAll("iframe[data-element-id]").forEach((iframe) => {
    iframeObserver.observe(iframe);
  });
}

// ==================== CARD RENDERING ====================
function createElementCardHTML(el) {
  const stageId = `stage-${el.id}-${Math.random().toString(36).slice(2, 6)}`;
  return `
    <article class="vault-card">
      <div class="card-stage" id="${stageId}">
        <button type="button" class="stage-toggle" onclick="flipCardStage('${stageId}')">FLIP BG</button>
        <iframe
          sandbox="allow-scripts"
          title="${escapeHTML(el.name)}"
          data-element-id="${escapeHTML(String(el.id))}"
          loading="lazy"
        ></iframe>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <h3 class="card-title" onclick="navigateTo('element', '${escapeHTML(el.slug)}')">${escapeHTML(el.name)}</h3>
          <span class="mono-xs accent-txt">${escapeHTML(el.categoryName)}</span>
        </div>
        <p class="card-desc">${escapeHTML(el.description)}</p>
        <div class="card-cta-row">
          <button class="btn-kinetic" onclick="navigateTo('element', '${escapeHTML(el.slug)}')">Inspect Code</button>
          <button class="btn-outline" onclick="quickCopyElement('${escapeHTML(String(el.id))}')">Copy</button>
        </div>
      </div>
    </article>
  `;
}

function flipCardStage(stageId) {
  const stage = document.getElementById(stageId);
  if (stage) stage.classList.toggle("stage-light");
}

function renderElementGrid(gridEl, list, emptyMsg = "No elements found.") {
  if (!list.length) {
    gridEl.innerHTML = `<div class="glass-panel" style="grid-column:1/-1;text-align:center;">${escapeHTML(emptyMsg)}</div>`;
    return;
  }
  gridEl.innerHTML = list.map(createElementCardHTML).join("");
  attachCardPhysics(gridEl);
}

// ==================== HOME, LIBRARY & DETAIL ====================
function renderHome() {
  const catGrid = document.getElementById("homeCategoriesGrid");
  catGrid.innerHTML = allCategories
    .slice(0, 6)
    .map(
      (cat) => `
      <div class="bento-cat-card" onclick="filterByCategoryFromHome('${escapeHTML(cat.slug)}')">
        <strong>${escapeHTML(cat.name)}</strong>
        <span>${escapeHTML(cat.description || "")}</span>
      </div>
    `
    )
    .join("");

  const featured = allElements.filter((e) => e.is_featured).slice(0, 6);
  renderElementGrid(document.getElementById("featuredGrid"), featured.length ? featured : allElements.slice(0, 6));
}

function filterByCategoryFromHome(slug) {
  document.getElementById("categoryFilter").value = slug;
  navigateTo("elements");
  applyLibraryFilters();
}

function populateFilterControls() {
  const select = document.getElementById("categoryFilter");
  const chips = document.getElementById("categoryChips");

  select.innerHTML =
    `<option value="all">All Categories</option>` +
    allCategories.map((c) => `<option value="${escapeHTML(c.slug)}">${escapeHTML(c.name)}</option>`).join("");

  chips.innerHTML =
    `<button class="filter-pill active" data-cat="all" onclick="selectCategoryChip('all')">ALL</button>` +
    allCategories
      .map(
        (c) =>
          `<button class="filter-pill" data-cat="${escapeHTML(c.slug)}" onclick="selectCategoryChip('${escapeHTML(
            c.slug
          )}')">${escapeHTML(c.name.toUpperCase())}</button>`
      )
      .join("");
}

function selectCategoryChip(slug) {
  document.getElementById("categoryFilter").value = slug;
  applyLibraryFilters();
}

function applyLibraryFilters() {
  const search = document.getElementById("librarySearchInput").value.trim().toLowerCase();
  const catSlug = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  document.querySelectorAll("#categoryChips .filter-pill").forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-cat") === catSlug);
  });

  let filtered = allElements.filter((el) => {
    const matchesCat = catSlug === "all" || el.categorySlug === catSlug;
    const matchesSearch =
      !search ||
      el.name.toLowerCase().includes(search) ||
      el.description.toLowerCase().includes(search) ||
      el.categoryName.toLowerCase().includes(search) ||
      (el.tags || []).some((t) => t.toLowerCase().includes(search));
    return matchesCat && matchesSearch;
  });

  if (sort === "popular") filtered.sort((a, b) => (b.views_count || 0) - (a.views_count || 0));
  else if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById("elementsCount").textContent = `${filtered.length} ELEMENT${filtered.length === 1 ? "" : "S"}`;
  renderElementGrid(document.getElementById("libraryGrid"), filtered, "No matching elements found.");
}

function openElementDetail(slug) {
  const el = allElements.find((item) => item.slug === slug);
  const container = document.getElementById("detailContainer");
  if (!el) {
    container.innerHTML = `<div class="glass-panel"><h2>Element not found</h2></div>`;
    return;
  }

  currentElement = el;
  const hasJS = Boolean(el.js_code && el.js_code.trim());
  const embedUrl = getYouTubeEmbedUrl(el.tutorial_url);

  container.innerHTML = `
    <div>
      <span class="mono-xs accent-txt">// ${escapeHTML(el.categoryName.toUpperCase())}</span>
      <h1 style="font-size:2rem;margin:0.25rem 0 0.5rem;">${escapeHTML(el.name)}</h1>
      <p class="muted">${escapeHTML(el.description)}</p>
    </div>

    <div class="inspector-frame">
      <div class="inspector-top">
        <span class="mono-xs">ISOLATED SANDBOX VIEWPORT</span>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button class="mini-pill" onclick="toggleStageTheme()">Flip Stage BG</button>
          <button class="mini-pill" onclick="setPreviewViewport('desktop')">Desktop</button>
          <button class="mini-pill" onclick="setPreviewViewport('mobile')">Mobile (375px)</button>
        </div>
      </div>
      <div class="inspector-canvas" id="detailPreviewStage">
        <iframe id="detailPreviewIframe" class="sandbox-iframe" sandbox="allow-scripts" title="${escapeHTML(el.name)}"></iframe>
      </div>
    </div>

    <div class="inspector-frame">
      <div class="inspector-top">
        <div class="code-tab-row">
          <button class="code-tab active" data-tab="html" onclick="switchCodeTab('html')">index.html</button>
          <button class="code-tab" data-tab="css" onclick="switchCodeTab('css')">style.css</button>
          ${hasJS ? `<button class="code-tab" data-tab="js" onclick="switchCodeTab('js')">script.js</button>` : ""}
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button class="mini-pill" onclick="copyCurrentElementPart('html')">Copy HTML</button>
          <button class="mini-pill" onclick="copyCurrentElementPart('css')">Copy CSS</button>
          ${hasJS ? `<button class="mini-pill" onclick="copyCurrentElementPart('js')">Copy JS</button>` : ""}
          <button class="mini-pill accent" onclick="copyCurrentElementPart('all')">Copy Full Code</button>
        </div>
      </div>
      <pre id="panel-html" class="code-block active">${escapeHTML(el.html_code)}</pre>
      <pre id="panel-css" class="code-block">${escapeHTML(el.css_code)}</pre>
      ${hasJS ? `<pre id="panel-js" class="code-block">${escapeHTML(el.js_code)}</pre>` : ""}
    </div>

    ${
      el.tutorial_url
        ? `<div class="glass-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
              <span class="mono-xs accent-txt">// VIDEO BREAKDOWN</span>
              <a href="${escapeHTML(el.tutorial_url)}" target="_blank" rel="noopener" class="mini-pill accent">Open on YouTube &#8599;</a>
            </div>
            ${embedUrl ? `<div class="video-box"><iframe src="${escapeHTML(embedUrl)}" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div>` : ""}
          </div>`
        : ""
    }
  `;

  document.getElementById("detailPreviewIframe").srcdoc = buildSandboxSrcDoc(el.html_code, el.css_code, el.js_code);

  const related = allElements.filter((item) => item.id !== el.id && item.categorySlug === el.categorySlug).slice(0, 3);
  const relatedSec = document.getElementById("relatedSection");
  relatedSec.style.display = related.length ? "block" : "none";
  if (related.length) renderElementGrid(document.getElementById("relatedGrid"), related);
}

function setPreviewViewport(mode) {
  const iframe = document.getElementById("detailPreviewIframe");
  if (iframe) iframe.classList.toggle("mobile-view", mode === "mobile");
}

function toggleStageTheme() {
  const stage = document.getElementById("detailPreviewStage");
  if (stage) stage.classList.toggle("stage-light");
}

function switchCodeTab(tab) {
  document.querySelectorAll(".code-tab").forEach((b) => b.classList.toggle("active", b.getAttribute("data-tab") === tab));
  document.querySelectorAll(".code-block").forEach((p) => p.classList.toggle("active", p.id === `panel-${tab}`));
}

function copyCurrentElementPart(part) {
  if (currentElement) copyElementCode(currentElement, part);
}

function quickCopyElement(id) {
  const el = allElements.find((item) => String(item.id) === String(id));
  if (el) copyElementCode(el, "all");
}

async function copyElementCode(el, part) {
  let text = "";
  if (part === "html") text = el.html_code || "";
  else if (part === "css") text = el.css_code || "";
  else if (part === "js") text = el.js_code || "";
  else {
    text = `<!-- ${el.name} | ZOROJSK -->\n${el.html_code || ""}\n\n<style>\n${el.css_code || ""}\n</style>${
      el.js_code ? `\n\n<script>\n${el.js_code}\n<\/script>` : ""
    }`;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(`COPIED ${part.toUpperCase()}`);
  } catch {
    showToast("COPY FAILED");
  }
}

// ==================== TUTORIALS ====================
function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : "";
}

function renderTutorials() {
  const elementLinkedTutorials = allElements
    .filter((el) => el.tutorial_url && el.tutorial_url.trim())
    .map((el) => ({
      id: `el-tut-${el.id}`,
      title: `${el.name} — Build Tutorial`,
      description: el.description,
      youtube_url: el.tutorial_url.trim(),
      elementSlug: el.slug
    }));

  const combined = [...allTutorials];
  elementLinkedTutorials.forEach((item) => {
    if (!combined.some((t) => t.youtube_url.trim() === item.youtube_url)) {
      combined.push(item);
    }
  });

  const grid = document.getElementById("allTutorialsGrid");
  const homeGrid = document.getElementById("homeTutorialsGrid");
  const html = combined.length
    ? combined.map(createTutorialCardHTML).join("")
    : `<div class="glass-panel">No tutorials published yet.</div>`;

  if (grid) grid.innerHTML = html;
  if (homeGrid) homeGrid.innerHTML = combined.length ? combined.slice(0, 2).map(createTutorialCardHTML).join("") : html;
}

function createTutorialCardHTML(tut) {
  const embedUrl = getYouTubeEmbedUrl(tut.youtube_url);
  return `
    <article class="glass-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
        <span class="mono-xs accent-txt">// YOUTUBE BUILD</span>
        <a href="${escapeHTML(tut.youtube_url)}" target="_blank" rel="noopener" class="mini-pill">Watch on YouTube &#8599;</a>
      </div>
      <h3 style="margin:0.45rem 0;">${escapeHTML(tut.title)}</h3>
      <p class="muted" style="font-size:0.86rem;">${escapeHTML(tut.description || "")}</p>
      ${
        embedUrl
          ? `<div class="video-box"><iframe src="${escapeHTML(embedUrl)}" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div>`
          : ""
      }
      ${
        tut.elementSlug
          ? `<button class="btn-outline" style="margin-top:0.85rem;width:100%;justify-content:center;" onclick="navigateTo('element', '${escapeHTML(tut.elementSlug)}')">Inspect Component Code &rarr;</button>`
          : ""
      }
    </article>
  `;
}

// ==================== UTILITIES ====================
function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}