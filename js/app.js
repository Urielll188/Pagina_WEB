"use strict";

/**
 * KERNO — Lógica modular SPA + Bootstrap 5.3 (Modal, Tooltips, Toast, Validación)
 * Vanilla JS puro sin dependencias adicionales a Bootstrap 5.
 */
(() => {
  const tools =
    typeof TOOLS_DATA !== "undefined" && Array.isArray(TOOLS_DATA)
      ? [...TOOLS_DATA]
      : [];

  const stacks =
    typeof CURATED_STACKS !== "undefined" && Array.isArray(CURATED_STACKS)
      ? CURATED_STACKS
      : [];

  const THEME_STORAGE_KEY = "kerno-theme";
  const STACK_STORAGE_KEY = "kerno-my-stack";
  const SURVEY_STORAGE_KEY = "kerno-survey-responses";

  const RATING_LABELS = {
    1: "1 / 5 — Por mejorar",
    2: "2 / 5 — Regular",
    3: "3 / 5 — Bueno",
    4: "4 / 5 — Muy bueno",
    5: "5 / 5 — Excelente"
  };

  const DEFAULT_SURVEY_RESPONSES = [
    {
      name: "Carlos Méndez",
      role: "Estudiante de Ingeniería",
      rating: 5,
      favorite: "Constructor Mi Stack (.ps1 / .sh)",
      comment: "Descargar el script .ps1 con VS Code, Docker y Git en un clic me ahorró configurar la laptop del laboratorio."
    },
    {
      name: "Sofía Ramírez",
      role: "Desarrollador Frontend/Backend",
      rating: 5,
      favorite: "Modal editorial con mockups UI",
      comment: "Muy limpio el contraste en modo oscuro y claro; las vistas previas de cada herramienta lo hacen ver muy profesional."
    },
    {
      name: "Diego Torres",
      role: "Entusiasta Open Source",
      rating: 5,
      favorite: "Filtros rápidos y búsqueda ⌘K",
      comment: "El atajo ⌘K y los filtros por licencia están súper rápidos y claros."
    }
  ];

  const TOP_DOWNLOADED_IDS = new Set([
    "vscode",
    "git",
    "nodejs",
    "docker",
    "react",
    "postgresql"
  ]);

  const state = {
    view: "home",
    category: "top",
    license: "all",
    sort: "stars",
    query: "",
    activeToolId: null,
    stackIds: [],
    stackOs: "windows",
    layoutMode: "carousel",
    carouselIndex: 0,
    surveyRating: 5,
    surveyResponses: []
  };

  const dom = {
    root: document.documentElement,
    searchInput: document.getElementById("search-input"),
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.querySelector("#theme-toggle .theme-label"),
    navbarCollapse: document.getElementById("primaryNavbar"),
    // Navegación y vistas
    navLinks: Array.from(document.querySelectorAll(".primary-nav .nav-link")),
    viewTriggers: Array.from(document.querySelectorAll("[data-view-trigger]")),
    filterBar: document.getElementById("filter-bar"),
    heroToolCount: document.getElementById("hero-tool-count"),
    views: {
      home: document.getElementById("view-home"),
      directory: document.getElementById("view-directory"),
      stacks: document.getElementById("view-stacks"),
      about: document.getElementById("view-about"),
      story: document.getElementById("view-story"),
      survey: document.getElementById("view-survey")
    },
    // Hero tabs & accesos rápidos
    codeTabs: Array.from(document.querySelectorAll("[data-code-tab]")),
    codePanes: Array.from(document.querySelectorAll("[data-code-pane]")),
    quickCatCards: Array.from(document.querySelectorAll("[data-jump-category]")),
    quickCatCounts: Array.from(document.querySelectorAll("[data-cat-count]")),
    // Filtros y catálogo
    categoryPills: Array.from(document.querySelectorAll(".category-pill")),
    sortSelect: document.getElementById("sort-select"),
    licenseSelect: document.getElementById("license-select"),
    catalogHeading: document.getElementById("catalog-heading"),
    visibleCount: document.getElementById("visible-count"),
    totalCount: document.getElementById("total-count"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    layoutModeBtns: Array.from(document.querySelectorAll("[data-layout-mode]")),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    toolsCarousel: document.getElementById("tools-carousel"),
    carouselStage: document.getElementById("carousel-stage"),
    carouselInfo: document.getElementById("carousel-info"),
    carouselMockup: document.getElementById("carousel-mockup"),
    carouselCaption: document.getElementById("carousel-caption"),
    carouselPrev: document.getElementById("carousel-prev"),
    carouselNext: document.getElementById("carousel-next"),
    carouselCounter: document.getElementById("carousel-counter"),
    carouselThumbs: document.getElementById("carousel-thumbs"),
    toolsGrid: document.getElementById("tools-grid"),
    emptyState: document.getElementById("empty-state"),
    // Stacks
    stacksGrid: document.getElementById("stacks-grid"),
    // Modal editorial de producto (Bootstrap 5 Modal)
    detailModalEl: document.getElementById("detailModal"),
    modalScrollBody: document.getElementById("modal-scroll-body"),
    modalBanner: document.getElementById("modal-banner"),
    drawerIcon: document.getElementById("drawer-icon"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerVersion: document.getElementById("drawer-version"),
    drawerCategory: document.getElementById("drawer-category"),
    drawerStars: document.getElementById("drawer-stars"),
    drawerLicense: document.getElementById("drawer-license"),
    drawerLanguage: document.getElementById("drawer-language"),
    drawerPreviewCaption: document.getElementById("drawer-preview-caption"),
    drawerMockup: document.getElementById("drawer-mockup"),
    drawerDescription: document.getElementById("drawer-description"),
    drawerPmTabs: document.getElementById("drawer-pm-tabs"),
    drawerCmdText: document.getElementById("drawer-cmd-text"),
    drawerCopyBtn: document.getElementById("drawer-copy-btn"),
    drawerHighlights: document.getElementById("drawer-highlights"),
    drawerUseCases: document.getElementById("drawer-use-cases"),
    drawerTags: document.getElementById("drawer-tags"),
    drawerSimilar: document.getElementById("drawer-similar"),
    drawerDocsLink: document.getElementById("drawer-docs-link"),
    drawerRepoLink: document.getElementById("drawer-repo-link"),
    modalStackToggle: document.getElementById("modal-stack-toggle"),
    // Constructor "Mi Stack" (Bootstrap 5 Offcanvas)
    stackOffcanvasEl: document.getElementById("stackOffcanvas"),
    stackBadgeCount: document.getElementById("stack-badge-count"),
    stackOffcanvasSubtitle: document.getElementById("stack-offcanvas-subtitle"),
    stackEmpty: document.getElementById("stack-empty"),
    stackActiveContent: document.getElementById("stack-active-content"),
    stackItemsList: document.getElementById("stack-items-list"),
    osTabs: Array.from(document.querySelectorAll("#os-tabs [data-os]")),
    stackScriptFilename: document.getElementById("stack-script-filename"),
    stackScriptLines: document.getElementById("stack-script-lines"),
    stackScriptPreview: document.getElementById("stack-script-preview"),
    copyStackScriptBtn: document.getElementById("copy-stack-script-btn"),
    downloadStackScriptBtn: document.getElementById("download-stack-script-btn"),
    shareStackBtn: document.getElementById("share-stack-btn"),
    clearStackBtn: document.getElementById("clear-stack-btn"),
    loadPresetStackBtn: document.getElementById("load-preset-stack-btn"),
    // Modal formulario sugerir herramienta + Toast
    suggestModalEl: document.getElementById("suggestModal"),
    suggestForm: document.getElementById("suggest-form"),
    suggestName: document.getElementById("suggest-name"),
    suggestCategory: document.getElementById("suggest-category"),
    suggestLicense: document.getElementById("suggest-license"),
    suggestCmd: document.getElementById("suggest-cmd"),
    suggestUrl: document.getElementById("suggest-url"),
    suggestDesc: document.getElementById("suggest-desc"),
    // Encuesta de satisfacción
    surveyForm: document.getElementById("survey-form"),
    surveyName: document.getElementById("survey-name"),
    surveyRole: document.getElementById("survey-role"),
    surveyFavorite: document.getElementById("survey-favorite"),
    surveyRecommend: document.getElementById("survey-recommend"),
    surveyComments: document.getElementById("survey-comments"),
    ratingButtons: Array.from(document.querySelectorAll("#star-rating-group .rating-star-btn")),
    ratingLabel: document.getElementById("star-rating-label"),
    surveyAvgScore: document.getElementById("survey-avg-score"),
    surveyTotalResponses: document.getElementById("survey-total-responses"),
    surveyRecentList: document.getElementById("survey-recent-list"),
    toastEl: document.getElementById("action-toast"),
    toastBody: document.getElementById("action-toast-body")
  };

  const COPY_ICON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';

  const CHECK_ICON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"></path></svg>';

  const DEFAULT_TOOL_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 21 7 12 12 3 7 12 2"></polygon><polyline points="3 12 12 17 21 12"></polyline><polyline points="3 17 12 22 21 17"></polyline></svg>';

  const copyTimers = new WeakMap();

  /* =========================================================================
     Utilidades y Helpers de Bootstrap 5
     ========================================================================= */

  function hasBootstrap() {
    return typeof window.bootstrap !== "undefined";
  }

  function showToast(message) {
    if (!dom.toastEl || !dom.toastBody) {
      return;
    }
    dom.toastBody.textContent = message;
    if (hasBootstrap() && window.bootstrap.Toast) {
      window.bootstrap.Toast.getOrCreateInstance(dom.toastEl, { delay: 3200 }).show();
    }
  }

  function initTooltips() {
    if (!hasBootstrap() || !window.bootstrap.Tooltip) {
      return;
    }
    const triggers = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    for (const el of triggers) {
      window.bootstrap.Tooltip.getOrCreateInstance(el);
    }
  }

  function collapseMobileNavbar() {
    if (
      dom.navbarCollapse &&
      dom.navbarCollapse.classList.contains("show") &&
      hasBootstrap() &&
      window.bootstrap.Collapse
    ) {
      window.bootstrap.Collapse.getOrCreateInstance(dom.navbarCollapse).hide();
    }
  }

  function normalizeText(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseStars(starsText) {
    const raw = String(starsText ?? "0").trim().toLowerCase();
    if (raw.endsWith("m")) {
      return parseFloat(raw) * 1_000_000;
    }
    if (raw.endsWith("k")) {
      return parseFloat(raw) * 1_000;
    }
    return parseFloat(raw) || 0;
  }

  function populateIconContainer(container, iconSource, brandColor, sizePx = 18) {
    container.replaceChildren();
    if (brandColor) {
      container.style.setProperty("--brand-color", brandColor);
    }

    const trimmed = String(iconSource ?? "").trim();

    if (trimmed.startsWith("<svg")) {
      const template = document.createElement("template");
      template.innerHTML = trimmed;
      const svgEl = template.content.querySelector("svg");
      if (svgEl) {
        svgEl.setAttribute("width", String(sizePx));
        svgEl.setAttribute("height", String(sizePx));
        svgEl.setAttribute("aria-hidden", "true");
        svgEl.setAttribute("focusable", "false");
        container.appendChild(svgEl);
      }
      return;
    }

    if (trimmed) {
      const img = document.createElement("img");
      img.src = trimmed;
      img.alt = "";
      img.width = sizePx;
      img.height = sizePx;
      img.loading = "lazy";
      img.decoding = "async";
      container.appendChild(img);
    }
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.className = "sr-only";
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  function showCopyFeedback(button, originalLabel) {
    const previousTimer = copyTimers.get(button);
    if (previousTimer) {
      window.clearTimeout(previousTimer);
    }

    button.classList.add("is-copied");
    button.setAttribute("aria-label", "Comando copiado al portapapeles");
    button.innerHTML = `${CHECK_ICON_SVG}<span>Copiado</span>`;

    const timerId = window.setTimeout(() => {
      button.classList.remove("is-copied");
      button.setAttribute("aria-label", originalLabel);
      button.innerHTML = COPY_ICON_SVG;
      copyTimers.delete(button);
    }, 1700);

    copyTimers.set(button, timerId);
  }

  /* =========================================================================
     Navegación SPA entre vistas (Inicio / Directorio Completo / Stacks Curados)
     ========================================================================= */

  function switchView(targetView, { scrollTop = true } = {}) {
    if (!dom.views[targetView]) {
      return;
    }

    state.view = targetView;

    for (const [viewKey, panel] of Object.entries(dom.views)) {
      if (panel) {
        panel.hidden = viewKey !== targetView;
      }
    }

    if (dom.filterBar) {
      dom.filterBar.hidden = targetView !== "directory";
    }

    for (const link of dom.navLinks) {
      const isCurrent = link.dataset.viewTrigger === targetView;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }

    collapseMobileNavbar();

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* =========================================================================
     Gestión de Tema Claro / Oscuro (sincronizado con data-bs-theme)
     ========================================================================= */

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    dom.root.setAttribute("data-theme", resolved);
    dom.root.setAttribute("data-bs-theme", resolved);

    if (dom.themeToggle) {
      const isLight = resolved === "light";
      dom.themeToggle.setAttribute("aria-pressed", String(isLight));
      dom.themeToggle.setAttribute(
        "aria-label",
        isLight ? "Cambiar a tema oscuro" : "Cambiar a tema claro"
      );
    }

    if (dom.themeLabel) {
      dom.themeLabel.textContent = resolved === "light" ? "Oscuro" : "Claro";
    }
  }

  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      savedTheme = null;
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
      return;
    }

    const prefersLight =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(prefersLight ? "light" : "dark");
  }

  function toggleTheme() {
    const current = dom.root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Almacenamiento local restringido
    }
  }

  /* =========================================================================
     Contadores de Categorías y Renderizado de Stacks Curados (Bootstrap Grid)
     ========================================================================= */

  function hydrateCategoryCounts() {
    const counts = tools.reduce((acc, tool) => {
      acc[tool.category] = (acc[tool.category] || 0) + 1;
      return acc;
    }, {});

    for (const pill of dom.categoryPills) {
      const category = pill.dataset.category || "top";
      const count =
        category === "top"
          ? tools.filter((t) => TOP_DOWNLOADED_IDS.has(t.id)).length
          : counts[category] || 0;

      let badge = pill.querySelector(".pill-count");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "pill-count";
        pill.appendChild(badge);
      }
      badge.textContent = String(count);
    }

    for (const label of dom.quickCatCounts) {
      const category = label.dataset.catCount;
      const count = counts[category] || 0;
      label.textContent = `${count} recursos`;
    }

    if (dom.heroToolCount) {
      dom.heroToolCount.textContent = `${tools.length} verificadas`;
    }
  }

  function renderStacks() {
    if (!dom.stacksGrid) {
      return;
    }

    const toolsById = new Map(tools.map((tool) => [tool.id, tool]));
    const fragment = document.createDocumentFragment();

    for (const stack of stacks) {
      const col = document.createElement("div");
      col.className = "col-12 col-lg-4";

      const card = document.createElement("article");
      card.className = "card h-100 stack-card";
      card.style.setProperty("--stack-accent", stack.accent);

      const header = document.createElement("header");
      header.className = "stack-card-header";

      const badge = document.createElement("span");
      badge.className = "stack-badge";
      badge.textContent = stack.badge;

      const count = document.createElement("span");
      count.className = "stack-count";
      count.textContent = `${stack.toolIds.length} herramientas`;

      header.append(badge, count);

      const title = document.createElement("h3");
      title.className = "stack-title";
      title.textContent = stack.title;

      const desc = document.createElement("p");
      desc.className = "stack-desc";
      desc.textContent = stack.description;

      const list = document.createElement("div");
      list.className = "stack-tools-list";
      list.setAttribute("aria-label", `Herramientas en ${stack.title}`);

      for (const toolId of stack.toolIds) {
        const tool = toolsById.get(toolId);
        if (!tool) {
          continue;
        }

        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "stack-tool-chip";
        chip.dataset.detailsId = tool.id;
        chip.setAttribute("aria-label", `Abrir ficha técnica de ${tool.name}`);

        const dot = document.createElement("span");
        dot.className = "chip-dot";
        dot.setAttribute("aria-hidden", "true");
        dot.style.setProperty("--chip-color", tool.brandColor || "#58a6ff");

        const name = document.createElement("span");
        name.textContent = tool.name;

        chip.append(dot, name);
        list.appendChild(chip);
      }

      const loadStackBtn = document.createElement("button");
      loadStackBtn.type = "button";
      loadStackBtn.className = "stack-load-btn";
      loadStackBtn.dataset.loadCuratedStack = stack.id;
      loadStackBtn.textContent = "Cargar este stack en Mi Stack →";

      card.append(header, title, desc, list, loadStackBtn);
      col.appendChild(card);
      fragment.appendChild(col);
    }

    dom.stacksGrid.replaceChildren(fragment);
  }

  /* =========================================================================
     Tarjetas del Directorio con Bootstrap Grid + Card (DocumentFragment)
     ========================================================================= */

  function createToolCardColumn(tool) {
    const col = document.createElement("div");
    col.className = state.layoutMode === "list" ? "col-12" : "col-12 col-md-6 col-xl-4";

    const article = document.createElement("article");
    article.className = "card h-100 tool-card";
    article.dataset.id = tool.id;
    article.style.setProperty("--brand-color", tool.brandColor || "#58a6ff");

    // 1. Cabecera limpia: ícono 40px + Nombre/Submeta + Estrellas
    const topRow = document.createElement("header");
    topRow.className = "tool-card-top";

    const identity = document.createElement("div");
    identity.className = "tool-identity";

    const iconBox = document.createElement("div");
    iconBox.className = "tool-icon tool-icon-dir";
    iconBox.setAttribute("aria-hidden", "true");
    populateIconContainer(iconBox, tool.icon, tool.brandColor, 20);

    const headingGroup = document.createElement("div");
    headingGroup.className = "tool-title-stack";

    const title = document.createElement("h3");
    title.className = "tool-name";
    title.textContent = tool.name;

    const submeta = document.createElement("span");
    submeta.className = "tool-submeta";
    submeta.textContent = `${tool.category} · ${tool.license}`;

    headingGroup.append(title, submeta);
    identity.append(iconBox, headingGroup);

    const stars = document.createElement("span");
    stars.className = "tool-stars";
    stars.setAttribute("aria-label", `${tool.stars} estrellas en GitHub`);
    stars.innerHTML = `<span class="star-glyph" aria-hidden="true">★</span>${tool.stars}`;

    topRow.append(identity, stars);

    // 2. Cuerpo aireado: descripción directa (2 líneas en grid, 1 en lista)
    const description = document.createElement("p");
    description.className = "tool-description";
    description.textContent = tool.description;
    description.title = tool.description;

    // 3. Pie minimalista: lenguaje a la izquierda + botón + Stack y flecha de apertura
    const footer = document.createElement("footer");
    footer.className = "tool-card-footer";

    const lang = document.createElement("span");
    lang.className = "tool-lang";

    const langDot = document.createElement("span");
    langDot.className = "lang-dot";
    langDot.setAttribute("aria-hidden", "true");
    langDot.style.setProperty("--lang-color", tool.language?.color || "#8b949e");

    const langName = document.createElement("span");
    langName.textContent = tool.language?.name || "Multi";

    lang.append(langDot, langName);

    const actions = document.createElement("div");
    actions.className = "tool-footer-actions";

    const stackBtn = document.createElement("button");
    stackBtn.type = "button";
    const inStack = state.stackIds.includes(tool.id);
    stackBtn.className = `card-stack-btn${inStack ? " is-in-stack" : ""}`;
    stackBtn.dataset.stackToggleId = tool.id;
    stackBtn.textContent = inStack ? "✓ Stack" : "+ Stack";
    stackBtn.setAttribute(
      "aria-label",
      inStack ? `Quitar ${tool.name} de Mi Stack` : `Agregar ${tool.name} a Mi Stack`
    );

    const openArrow = document.createElement("span");
    openArrow.className = "card-open-arrow";
    openArrow.setAttribute("aria-hidden", "true");
    openArrow.textContent = "→";

    actions.append(stackBtn, openArrow);
    footer.append(lang, actions);

    article.append(topRow, description, footer);
    col.appendChild(article);
    return col;
  }

  /* =========================================================================
     Filtrado, Ordenación y Renderizado del Directorio
     ========================================================================= */

  function getFilteredAndSortedTools() {
    const query = normalizeText(state.query);

    const filtered = tools.filter((tool) => {
      if (state.category === "top") {
        if (!query && !TOP_DOWNLOADED_IDS.has(tool.id)) {
          return false;
        }
      } else if (tool.category !== state.category) {
        return false;
      }

      if (state.license !== "all" && tool.license !== state.license) {
        return false;
      }
      if (!query) {
        return true;
      }

      const haystack = normalizeText(
        `${tool.name} ${tool.description} ${tool.language?.name ?? ""} ${tool.installCmd} ${tool.tags.join(" ")}`
      );
      return haystack.includes(query);
    });

    if (state.sort === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name, "es"));
    } else {
      filtered.sort((a, b) => parseStars(b.stars) - parseStars(a.stars));
    }

    return filtered;
  }

  function syncUIState(visibleLength) {
    for (const pill of dom.categoryPills) {
      const isActive = pill.dataset.category === state.category;
      pill.classList.toggle("is-active", isActive);
      pill.setAttribute("aria-pressed", String(isActive));
    }

    if (dom.catalogHeading) {
      if (state.query.trim()) {
        dom.catalogHeading.textContent = "Resultados de búsqueda";
      } else {
        dom.catalogHeading.textContent =
          state.category === "top" ? "Más Descargadas" : state.category;
      }
    }

    if (dom.visibleCount) {
      dom.visibleCount.textContent = String(visibleLength);
    }
    if (dom.totalCount) {
      dom.totalCount.textContent = String(tools.length);
    }

    const hasActiveFilters =
      state.category !== "top" ||
      state.license !== "all" ||
      state.query.trim() !== "";

    if (dom.resetFiltersBtn) {
      dom.resetFiltersBtn.hidden = !hasActiveFilters;
    }
  }

  function renderCarousel(list, animate = false) {
    if (!dom.toolsCarousel || !dom.carouselInfo || !dom.carouselStage) {
      return;
    }
    if (list.length === 0) {
      dom.toolsCarousel.hidden = true;
      return;
    }

    if (state.carouselIndex >= list.length) {
      state.carouselIndex = 0;
    } else if (state.carouselIndex < 0) {
      state.carouselIndex = list.length - 1;
    }

    const tool = list[state.carouselIndex];
    dom.carouselStage.style.setProperty("--brand-color", tool.brandColor || "#58a6ff");

    if (animate) {
      dom.carouselStage.classList.remove("is-animating");
      void dom.carouselStage.offsetWidth;
      dom.carouselStage.classList.add("is-animating");
    }

    const inStack = state.stackIds.includes(tool.id);

    // Construir columna izquierda (información)
    const infoFragment = document.createDocumentFragment();

    const eyebrowRow = document.createElement("div");
    eyebrowRow.className = "carousel-eyebrow-row";

    const catChip = document.createElement("span");
    catChip.className = "modal-meta-chip";
    catChip.textContent = tool.category;

    const verChip = document.createElement("span");
    verChip.className = "modal-version-badge";
    verChip.textContent = tool.version || "Open Source";

    const licChip = document.createElement("span");
    licChip.className = "modal-meta-chip modal-meta-mono";
    licChip.textContent = tool.license;

    const starsChip = document.createElement("span");
    starsChip.className = "modal-meta-chip modal-meta-mono";
    starsChip.innerHTML = `<span class="star-glyph" aria-hidden="true">★</span>${tool.stars}`;

    eyebrowRow.append(catChip, verChip, licChip, starsChip);

    const identity = document.createElement("div");
    identity.className = "carousel-identity";

    const icon = document.createElement("div");
    icon.className = "tool-icon carousel-logo";
    icon.setAttribute("aria-hidden", "true");
    populateIconContainer(icon, tool.icon, tool.brandColor, 26);

    const title = document.createElement("h3");
    title.className = "carousel-title";
    title.textContent = tool.name;

    identity.append(icon, title);

    const desc = document.createElement("p");
    desc.className = "carousel-desc";
    desc.textContent = tool.description;

    const highlights = document.createElement("ul");
    highlights.className = "carousel-highlights";
    for (const point of (tool.highlights || []).slice(0, 2)) {
      const li = document.createElement("li");
      li.textContent = point;
      highlights.appendChild(li);
    }

    // Bloque de comando rápido copiable
    const cmdBox = document.createElement("div");
    cmdBox.className = "tool-cmd";

    const prompt = document.createElement("span");
    prompt.className = "cmd-prompt";
    prompt.setAttribute("aria-hidden", "true");
    prompt.textContent = "$";

    const code = document.createElement("code");
    code.className = "cmd-code";
    code.textContent = tool.installCmd;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "cmd-copy-btn";
    copyBtn.dataset.copyCmd = tool.installCmd;
    copyBtn.dataset.toolName = tool.name;
    copyBtn.setAttribute("aria-label", `Copiar comando de ${tool.name}`);
    copyBtn.innerHTML = COPY_ICON_SVG;

    cmdBox.append(prompt, code, copyBtn);

    // Acciones
    const actions = document.createElement("div");
    actions.className = "carousel-actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "modal-btn-primary";
    detailsBtn.dataset.detailsId = tool.id;
    detailsBtn.textContent = "Ver ficha completa →";

    const stackBtn = document.createElement("button");
    stackBtn.type = "button";
    stackBtn.className = `modal-btn-stack${inStack ? " is-in-stack" : ""}`;
    stackBtn.dataset.stackToggleId = tool.id;
    stackBtn.textContent = inStack ? "✓ En Mi Stack" : "+ Mi Stack";

    const docsLink = document.createElement("a");
    docsLink.className = "card-link";
    docsLink.href = tool.docsUrl;
    docsLink.target = "_blank";
    docsLink.rel = "noopener noreferrer";
    docsLink.textContent = "Docs ↗";

    const repoLink = document.createElement("a");
    repoLink.className = "card-link";
    repoLink.href = tool.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = "GitHub ↗";

    actions.append(detailsBtn, stackBtn, docsLink, repoLink);
    infoFragment.append(eyebrowRow, identity, desc, highlights, cmdBox, actions);
    dom.carouselInfo.replaceChildren(infoFragment);

    // Columna derecha: vista previa gráfica (mockup)
    renderToolMockupInto(dom.carouselMockup, dom.carouselCaption, tool);

    // Contador y píldoras de salto rápido
    if (dom.carouselCounter) {
      dom.carouselCounter.textContent = `${state.carouselIndex + 1} / ${list.length}`;
    }

    if (dom.carouselThumbs) {
      const thumbsFragment = document.createDocumentFragment();
      list.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `carousel-thumb-btn${idx === state.carouselIndex ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(idx === state.carouselIndex));
        btn.dataset.carouselIndex = String(idx);

        const dot = document.createElement("span");
        dot.className = "carousel-thumb-dot";
        dot.setAttribute("aria-hidden", "true");
        dot.style.setProperty("--thumb-color", item.brandColor || "#58a6ff");

        const label = document.createElement("span");
        label.textContent = item.name;

        btn.append(dot, label);
        thumbsFragment.appendChild(btn);
      });
      dom.carouselThumbs.replaceChildren(thumbsFragment);
    }
  }

  function stepCarousel(delta) {
    const list = getFilteredAndSortedTools();
    if (list.length === 0) {
      return;
    }
    state.carouselIndex = (state.carouselIndex + delta + list.length) % list.length;
    renderCarousel(list, true);
  }

  function renderCatalog() {
    if (!dom.toolsGrid || !dom.emptyState) {
      return;
    }

    const list = getFilteredAndSortedTools();
    const hasResults = list.length > 0;

    if (state.layoutMode === "carousel") {
      dom.toolsGrid.hidden = true;
      if (dom.toolsCarousel) {
        dom.toolsCarousel.hidden = !hasResults;
      }
      if (hasResults) {
        renderCarousel(list, false);
      }
    } else {
      if (dom.toolsCarousel) {
        dom.toolsCarousel.hidden = true;
      }
      const fragment = document.createDocumentFragment();
      for (const tool of list) {
        fragment.appendChild(createToolCardColumn(tool));
      }
      dom.toolsGrid.replaceChildren(fragment);
      dom.toolsGrid.hidden = !hasResults;
    }

    dom.emptyState.hidden = hasResults;
    syncUIState(list.length);
  }

  function resetFilters() {
    state.category = "top";
    state.license = "all";
    state.query = "";
    state.carouselIndex = 0;

    if (dom.searchInput) {
      dom.searchInput.value = "";
    }
    if (dom.licenseSelect) {
      dom.licenseSelect.value = "all";
    }

    renderCatalog();
  }

  /* =========================================================================
     Vista Previa Gráfica (UI Mockup estructurado sin enlaces externos)
     ========================================================================= */

  function renderToolMockup(tool) {
    renderToolMockupInto(dom.drawerMockup, dom.drawerPreviewCaption, tool);
  }

  function renderToolMockupInto(containerEl, captionEl, tool) {
    if (!containerEl) {
      return;
    }

    containerEl.style.setProperty("--brand-color", tool.brandColor || "#58a6ff");
    const safeName = escapeHtml(tool.name);
    const safeVer = escapeHtml(tool.version || "latest");
    const safeLang = escapeHtml(tool.language?.name || "Multi");

    let caption = "";
    let ariaDescription = "";
    let markup = "";

    if (tool.category === "Editores & IDEs") {
      const isModal = tool.id === "neovim" || tool.id === "helix";
      const isLua = tool.id === "neovim";
      caption = isModal ? "Sesión modal en terminal + LSP" : "Entorno de código + resaltado de sintaxis";
      ariaDescription = `Vista previa estilizada del editor ${tool.name} con resaltado de sintaxis y barra de estado LSP`;
      const codeLines = isLua
        ? `
          <div class="mockup-line"><span class="mockup-ln">1</span><span><span class="c-kw">local</span> lsp = require(<span class="c-str">"vim.lsp"</span>)</span></div>
          <div class="mockup-line"><span class="mockup-ln">2</span><span>vim.lsp.config(<span class="c-str">"ts_ls"</span>, { root_markers = { <span class="c-str">"package.json"</span> } })</span></div>
          <div class="mockup-line"><span class="mockup-ln">3</span><span>vim.lsp.enable(<span class="c-str">"ts_ls"</span>)</span></div>
          <div class="mockup-line"><span class="mockup-ln">4</span><span>vim.diagnostic.config({ virtual_text = <span class="t-success">true</span> })</span></div>
        `
        : `
          <div class="mockup-line"><span class="mockup-ln">1</span><span><span class="c-kw">export async function</span> bootstrap(env: <span class="c-str">"prod"</span>) {</span></div>
          <div class="mockup-line"><span class="mockup-ln">2</span><span>  <span class="c-kw">const</span> lsp = <span class="c-kw">await</span> connectLanguageServer(<span class="c-str">"${safeName.toLowerCase()}"</span>);</span></div>
          <div class="mockup-line"><span class="mockup-ln">3</span><span>  <span class="c-kw">return</span> lsp.diagnostics({ zeroLatency: <span class="t-success">true</span> });</span></div>
          <div class="mockup-line"><span class="mockup-ln">4</span><span>}</span></div>
        `;
      markup = `
        <div class="mockup-topbar">
          <div class="mockup-topbar-left">
            <span class="window-dots"><span class="dot-red"></span><span class="dot-yellow"></span><span class="dot-green"></span></span>
            <span>${safeName} — ${isLua ? "init.lua" : `src/engine.${tool.id === "zed" || tool.id === "helix" ? "rs" : "ts"}`}</span>
          </div>
          <span class="mockup-badge">${isModal ? "NORMAL · LSP" : "LSP Ready"}</span>
        </div>
        <div class="mockup-code-pane">${codeLines}</div>
        <div class="mockup-status-bar">
          <span><span class="mockup-status-pill">${isModal ? "NORMAL" : "MAIN"}</span>  UTF-8 · ${isLua ? "Lua" : safeLang}</span>
          <span>Ln 3, Col 24 · 0 errors</span>
        </div>
      `;
    } else if (tool.category === "Frontend & UI") {
      caption = "Compilación en vivo y vista previa UI";
      ariaDescription = `Vista previa de ${tool.name} mostrando código fuente y resultado visual de interfaz`;
      markup = `
        <div class="mockup-topbar">
          <div class="mockup-topbar-left">
            <span class="window-dots"><span class="dot-red"></span><span class="dot-yellow"></span><span class="dot-green"></span></span>
            <span>${safeName} ${safeVer} — Dev Server</span>
          </div>
          <span class="mockup-badge">HMR 12ms</span>
        </div>
        <div class="mockup-split">
          <div class="mockup-code-pane">
            <div class="mockup-line"><span class="mockup-ln">1</span><span><span class="t-prompt">❯</span> <span class="t-cmd">${escapeHtml(tool.installCmd)}</span></span></div>
            <div class="mockup-line"><span class="mockup-ln">2</span><span><span class="t-success">✓</span> Bundle listo en 138 ms</span></div>
            <div class="mockup-line"><span class="mockup-ln">3</span><span><span class="c-kw">&lt;Card</span> variant=<span class="c-str">"elevated"</span> <span class="c-kw">/&gt;</span></span></div>
            <div class="mockup-line"><span class="mockup-ln">4</span><span>➜ Local: <span class="c-str">http://localhost:5173</span></span></div>
          </div>
          <div class="mockup-side-pane">
            <div class="mockup-ui-card">
              <span class="mockup-ui-pill">${safeName} · Live</span>
              <span class="mockup-ui-title">Componente renderizado</span>
              <span class="mockup-node-meta">100 Lighthouse · 0 KB overhead</span>
            </div>
          </div>
        </div>
      `;
    } else if (tool.category === "Backend & APIs") {
      caption = "Consola de endpoints y respuesta JSON";
      ariaDescription = `Vista previa de ${tool.name} ejecutando una petición HTTP GET con respuesta 200 OK en formato JSON`;
      markup = `
        <div class="mockup-topbar">
          <div class="mockup-topbar-left">
            <span class="mockup-badge">GET</span>
            <span>https://api.kerno.dev/v1/tools/${escapeHtml(tool.id)}</span>
          </div>
          <span class="t-success">200 OK · 8ms</span>
        </div>
        <div class="mockup-code-pane">
          <div class="mockup-line"><span class="mockup-ln">1</span><span>{</span></div>
          <div class="mockup-line"><span class="mockup-ln">2</span><span>  <span class="c-str">"service"</span>: <span class="c-str">"${safeName}"</span>,</span></div>
          <div class="mockup-line"><span class="mockup-ln">3</span><span>  <span class="c-str">"version"</span>: <span class="c-str">"${safeVer}"</span>,</span></div>
          <div class="mockup-line"><span class="mockup-ln">4</span><span>  <span class="c-str">"runtime"</span>: <span class="c-str">"${safeLang}"</span>, <span class="c-str">"status"</span>: <span class="t-success">"healthy"</span></span></div>
          <div class="mockup-line"><span class="mockup-ln">5</span><span>}</span></div>
        </div>
      `;
    } else if (tool.category === "Bases de Datos") {
      caption = "Consola SQL y salida tabular";
      ariaDescription = `Vista previa de consola SQL de ${tool.name} con consulta y tabla de resultados`;
      markup = `
        <div class="mockup-topbar">
          <div class="mockup-topbar-left">
            <span class="mockup-badge">SQL</span>
            <span>${safeName} ${safeVer} — Query Console</span>
          </div>
          <span class="t-success">3 rows · 0.6 ms</span>
        </div>
        <div class="mockup-code-pane">
          <div class="mockup-line"><span class="t-prompt">sql&gt;</span><span><span class="c-kw">SELECT</span> name, license, stars <span class="c-kw">FROM</span> tools <span class="c-kw">ORDER BY</span> stars <span class="c-kw">DESC LIMIT</span> 3;</span></div>
          <table class="mockup-sql-table">
            <thead>
              <tr><th>name</th><th>license</th><th>stars</th></tr>
            </thead>
            <tbody>
              <tr><td>${safeName}</td><td>${escapeHtml(tool.license)}</td><td>★ ${escapeHtml(tool.stars)}</td></tr>
              <tr><td>React</td><td>MIT</td><td>★ 234k</td></tr>
              <tr><td>Linux</td><td>GPL-2.0</td><td>★ 191k</td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else {
      caption = "Esquema de contenedores, nodos y CLI";
      ariaDescription = `Vista previa de infraestructura y estado operativo para ${tool.name}`;
      markup = `
        <div class="mockup-topbar">
          <div class="mockup-topbar-left">
            <span class="mockup-badge">${safeName}</span>
            <span>cluster / local-dev • ${safeVer}</span>
          </div>
          <span class="t-success">● 3/3 active</span>
        </div>
        <div class="mockup-node-grid">
          <div class="mockup-node">
            <span class="mockup-node-title">api-gateway</span>
            <span class="mockup-node-meta">port 8080 · ${safeLang}</span>
            <span class="mockup-node-ok">● Running (2h)</span>
          </div>
          <div class="mockup-node">
            <span class="mockup-node-title">postgres-17</span>
            <span class="mockup-node-meta">port 5432 · volume</span>
            <span class="mockup-node-ok">● Healthy</span>
          </div>
          <div class="mockup-node">
            <span class="mockup-node-title">worker-ci</span>
            <span class="mockup-node-meta">cpu 4% · 64MB</span>
            <span class="mockup-node-ok">● Ready</span>
          </div>
        </div>
      `;
    }

    if (captionEl) {
      captionEl.textContent = caption;
    }
    containerEl.setAttribute("aria-label", ariaDescription);
    containerEl.innerHTML = markup;
  }

  /* =========================================================================
     Modal Editorial de Producto (Bootstrap 5 Modal API)
     ========================================================================= */

  function selectPackageManager(tool, optionIndex) {
    const options =
      Array.isArray(tool.installOptions) && tool.installOptions.length > 0
        ? tool.installOptions
        : [{ manager: "cli", cmd: tool.installCmd }];

    const activeOption = options[optionIndex] || options[0];

    const tabs = Array.from(dom.drawerPmTabs.querySelectorAll(".pm-tab"));
    tabs.forEach((tab, idx) => {
      const isSelected = idx === optionIndex;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    dom.drawerCmdText.textContent = activeOption.cmd;
    dom.drawerCopyBtn.dataset.copyCmd = activeOption.cmd;
    dom.drawerCopyBtn.dataset.toolName = tool.name;
    dom.drawerCopyBtn.classList.remove("is-copied");
    dom.drawerCopyBtn.innerHTML = COPY_ICON_SVG;
    dom.drawerCopyBtn.setAttribute(
      "aria-label",
      `Copiar comando ${activeOption.manager} de ${tool.name}`
    );
  }

  function renderSimilarTools(currentTool) {
    if (!dom.drawerSimilar) {
      return;
    }

    const similar = tools
      .filter((t) => t.category === currentTool.category && t.id !== currentTool.id)
      .slice(0, 3);

    const fragment = document.createDocumentFragment();

    for (const item of similar) {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-4";

      const card = document.createElement("button");
      card.type = "button";
      card.className = "similar-card w-100";
      card.dataset.similarId = item.id;
      card.setAttribute("aria-label", `Ver ficha de ${item.name}`);

      const icon = document.createElement("div");
      icon.className = "tool-icon";
      icon.setAttribute("aria-hidden", "true");
      populateIconContainer(icon, item.icon, item.brandColor, 18);

      const info = document.createElement("div");
      info.className = "similar-info";

      const name = document.createElement("span");
      name.className = "similar-name";
      name.textContent = item.name;

      const meta = document.createElement("span");
      meta.className = "similar-meta";
      meta.textContent = `★ ${item.stars} · ${item.license}`;

      info.append(name, meta);
      card.append(icon, info);
      col.appendChild(card);
      fragment.appendChild(col);
    }

    dom.drawerSimilar.replaceChildren(fragment);
  }

  function populateModalContent(tool) {
    state.activeToolId = tool.id;

    if (dom.modalBanner) {
      dom.modalBanner.style.setProperty("--brand-color", tool.brandColor || "#58a6ff");
    }
    populateIconContainer(dom.drawerIcon, tool.icon, tool.brandColor, 28);
    dom.drawerTitle.textContent = tool.name;
    if (dom.drawerVersion) {
      dom.drawerVersion.textContent = tool.version || "Open Source";
    }
    dom.drawerCategory.textContent = tool.category;
    dom.drawerLicense.textContent = tool.license;
    dom.drawerStars.innerHTML = `<span class="star-glyph" aria-hidden="true">★</span>${tool.stars}`;

    dom.drawerLanguage.replaceChildren();
    const dot = document.createElement("span");
    dot.className = "lang-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.style.setProperty("--lang-color", tool.language?.color || "#8b949e");
    const langText = document.createElement("span");
    langText.textContent = tool.language?.name || "Multi";
    dom.drawerLanguage.append(dot, langText);

    dom.drawerDocsLink.href = tool.docsUrl;
    dom.drawerRepoLink.href = tool.repoUrl;

    renderToolMockup(tool);
    dom.drawerDescription.textContent = tool.description;

    const options =
      Array.isArray(tool.installOptions) && tool.installOptions.length > 0
        ? tool.installOptions
        : [{ manager: "cli", cmd: tool.installCmd }];

    const pmFragment = document.createDocumentFragment();
    options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pm-tab${index === 0 ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === 0));
      btn.dataset.pmIndex = String(index);
      btn.textContent = opt.manager;
      pmFragment.appendChild(btn);
    });
    dom.drawerPmTabs.replaceChildren(pmFragment);
    selectPackageManager(tool, 0);

    const highlightsFragment = document.createDocumentFragment();
    for (const point of tool.highlights || []) {
      const li = document.createElement("li");
      li.textContent = point;
      highlightsFragment.appendChild(li);
    }
    dom.drawerHighlights.replaceChildren(highlightsFragment);

    const useCasesFragment = document.createDocumentFragment();
    for (const useCase of tool.useCases || []) {
      const li = document.createElement("li");
      li.textContent = useCase;
      useCasesFragment.appendChild(li);
    }
    dom.drawerUseCases.replaceChildren(useCasesFragment);

    const tagsFragment = document.createDocumentFragment();
    for (const tag of tool.tags || []) {
      const li = document.createElement("li");
      li.className = "drawer-tag";
      li.textContent = tag;
      tagsFragment.appendChild(li);
    }
    dom.drawerTags.replaceChildren(tagsFragment);

    renderSimilarTools(tool);
    syncModalStackButton(tool);

    if (dom.modalScrollBody) {
      dom.modalScrollBody.scrollTop = 0;
    }
  }

  function openToolModal(toolId) {
    const tool = tools.find((item) => item.id === toolId);
    if (!tool || !dom.detailModalEl) {
      return;
    }

    populateModalContent(tool);

    if (hasBootstrap() && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(dom.detailModalEl).show();
    }
  }

  /* =========================================================================
     Constructor "Mi Stack" + Generador de Script (.ps1 / .sh) + Offcanvas
     ========================================================================= */

  function saveStackToStorage() {
    try {
      window.localStorage.setItem(STACK_STORAGE_KEY, JSON.stringify(state.stackIds));
    } catch {
      // Almacenamiento restringido
    }
  }

  function loadInitialStack() {
    const validIds = new Set(tools.map((t) => t.id));

    // 1. Verificar enlace compartible (#stack=id1,id2,...)
    const hash = window.location.hash || "";
    if (hash.startsWith("#stack=")) {
      const sharedIds = decodeURIComponent(hash.slice(7))
        .split(",")
        .map((id) => id.trim())
        .filter((id) => validIds.has(id));

      if (sharedIds.length > 0) {
        state.stackIds = [...new Set(sharedIds)];
        saveStackToStorage();
        return true;
      }
    }

    // 2. Cargar desde localStorage
    try {
      const saved = JSON.parse(window.localStorage.getItem(STACK_STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) {
        state.stackIds = [...new Set(saved.filter((id) => validIds.has(id)))];
      }
    } catch {
      state.stackIds = [];
    }
    return false;
  }

  function resolveCommandForOS(tool, os) {
    const options = Array.isArray(tool.installOptions) ? tool.installOptions : [];
    const priority =
      os === "windows"
        ? ["winget", "wsl", "npm", "pip", "cargo", "docker"]
        : os === "macos"
          ? ["brew", "curl", "npm", "pip", "docker", "cargo"]
          : ["apt", "curl", "docker", "npm", "pip", "cargo"];

    for (const manager of priority) {
      const match = options.find((opt) => opt.manager.toLowerCase() === manager);
      if (match) {
        return match.cmd;
      }
    }
    return tool.installCmd;
  }

  function generateStackScript(selectedTools, os) {
    const dateStr = new Date().toISOString().slice(0, 10);

    if (os === "windows") {
      const lines = [
        "# =========================================================",
        `# KERNO — Script de instalación para Windows (${dateStr})`,
        `# Herramientas: ${selectedTools.map((t) => t.name).join(", ")}`,
        "# =========================================================",
        '$ErrorActionPreference = "Stop"',
        ""
      ];
      selectedTools.forEach((tool, idx) => {
        lines.push(`Write-Host "[${idx + 1}/${selectedTools.length}] Instalando ${tool.name} (${tool.license})..." -ForegroundColor Cyan`);
        lines.push(resolveCommandForOS(tool, "windows"));
        lines.push("");
      });
      lines.push('Write-Host "✔ Entorno KERNO instalado correctamente." -ForegroundColor Green');
      return {
        filename: "setup-kerno.ps1",
        content: lines.join("\n")
      };
    }

    const osLabel = os === "macos" ? "macOS" : "Linux";
    const lines = [
      "#!/usr/bin/env bash",
      "# =========================================================",
      `# KERNO — Script de instalación para ${osLabel} (${dateStr})`,
      `# Herramientas: ${selectedTools.map((t) => t.name).join(", ")}`,
      "# =========================================================",
      "set -euo pipefail",
      ""
    ];
    selectedTools.forEach((tool, idx) => {
      lines.push(`echo "[${idx + 1}/${selectedTools.length}] Instalando ${tool.name} (${tool.license})..."`);
      lines.push(resolveCommandForOS(tool, os));
      lines.push("");
    });
    lines.push('echo "✔ Entorno KERNO instalado correctamente."');
    return {
      filename: "setup-kerno.sh",
      content: lines.join("\n")
    };
  }

  function syncModalStackButton(tool) {
    if (!dom.modalStackToggle || !tool) {
      return;
    }
    const inStack = state.stackIds.includes(tool.id);
    dom.modalStackToggle.classList.toggle("is-in-stack", inStack);
    dom.modalStackToggle.textContent = inStack ? "✓ En Mi Stack" : "+ Agregar a Mi Stack";
  }

  function syncCardStackButtons() {
    const buttons = document.querySelectorAll("[data-stack-toggle-id]");
    for (const btn of buttons) {
      const id = btn.dataset.stackToggleId;
      const inStack = state.stackIds.includes(id);
      btn.classList.toggle("is-in-stack", inStack);
      btn.textContent = inStack ? "✓ Stack" : "+ Stack";
    }
  }

  function renderStackOffcanvas() {
    const selectedTools = state.stackIds
      .map((id) => tools.find((t) => t.id === id))
      .filter(Boolean);

    const count = selectedTools.length;

    if (dom.stackBadgeCount) {
      dom.stackBadgeCount.textContent = String(count);
      dom.stackBadgeCount.classList.toggle("has-items", count > 0);
    }

    if (dom.stackOffcanvasSubtitle) {
      dom.stackOffcanvasSubtitle.textContent =
        count === 1 ? "1 herramienta seleccionada" : `${count} herramientas seleccionadas`;
    }

    if (dom.stackEmpty && dom.stackActiveContent) {
      dom.stackEmpty.hidden = count > 0;
      dom.stackActiveContent.hidden = count === 0;
    }

    if (count > 0 && dom.stackItemsList) {
      const fragment = document.createDocumentFragment();

      for (const tool of selectedTools) {
        const li = document.createElement("li");
        li.className = "stack-item-row";

        const left = document.createElement("div");
        left.className = "stack-item-left";

        const icon = document.createElement("div");
        icon.className = "tool-icon";
        icon.setAttribute("aria-hidden", "true");
        populateIconContainer(icon, tool.icon, tool.brandColor, 16);

        const textWrap = document.createElement("div");
        const name = document.createElement("span");
        name.className = "stack-item-name";
        name.textContent = tool.name;

        const cat = document.createElement("span");
        cat.className = "stack-item-cat";
        cat.textContent = `${tool.category} · ${tool.license}`;

        textWrap.append(name, cat);
        left.append(icon, textWrap);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "stack-remove-btn";
        removeBtn.dataset.removeStackId = tool.id;
        removeBtn.setAttribute("aria-label", `Quitar ${tool.name} de Mi Stack`);
        removeBtn.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>';

        li.append(left, removeBtn);
        fragment.appendChild(li);
      }

      dom.stackItemsList.replaceChildren(fragment);

      const script = generateStackScript(selectedTools, state.stackOs);
      if (dom.stackScriptFilename) {
        dom.stackScriptFilename.textContent = script.filename;
      }
      if (dom.stackScriptLines) {
        dom.stackScriptLines.textContent = `${count} ${count === 1 ? "comando" : "comandos"}`;
      }
      if (dom.stackScriptPreview) {
        dom.stackScriptPreview.textContent = script.content;
      }
    }

    syncCardStackButtons();
    if (state.activeToolId) {
      const activeTool = tools.find((t) => t.id === state.activeToolId);
      syncModalStackButton(activeTool);
    }
  }

  function toggleToolInStack(toolId) {
    const tool = tools.find((t) => t.id === toolId);
    if (!tool) {
      return;
    }

    const exists = state.stackIds.includes(toolId);
    if (exists) {
      state.stackIds = state.stackIds.filter((id) => id !== toolId);
      showToast(`"${tool.name}" se quitó de Mi Stack.`);
    } else {
      state.stackIds.push(toolId);
      showToast(`"${tool.name}" se agregó a Mi Stack (${state.stackIds.length}).`);
    }

    saveStackToStorage();
    renderStackOffcanvas();
  }

  function loadCuratedStackIntoMyStack(stackId) {
    const curated = stacks.find((s) => s.id === stackId) || stacks[0];
    if (!curated) {
      return;
    }
    state.stackIds = [...curated.toolIds];
    saveStackToStorage();
    renderStackOffcanvas();
    showToast(`Cargado "${curated.title}" en Mi Stack.`);

    if (dom.stackOffcanvasEl && hasBootstrap() && window.bootstrap.Offcanvas) {
      window.bootstrap.Offcanvas.getOrCreateInstance(dom.stackOffcanvasEl).show();
    }
  }

  function downloadStackScript() {
    const selectedTools = state.stackIds
      .map((id) => tools.find((t) => t.id === id))
      .filter(Boolean);
    if (selectedTools.length === 0) {
      return;
    }

    const { filename, content } = generateStackScript(selectedTools, state.stackOs);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Descargado ${filename} (${selectedTools.length} herramientas).`);
  }

  async function shareStackLink() {
    if (state.stackIds.length === 0) {
      return;
    }
    const baseUrl = window.location.href.split("#")[0];
    const shareUrl = `${baseUrl}#stack=${encodeURIComponent(state.stackIds.join(","))}`;
    try {
      await copyToClipboard(shareUrl);
      showToast("Enlace compartible de Mi Stack copiado al portapapeles.");
    } catch {
      showToast("No se pudo copiar el enlace compartible.");
    }
  }

  /* =========================================================================
     Formulario "Sugerir Herramienta" con Validación Bootstrap 5
     ========================================================================= */

  function handleSuggestSubmit(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!dom.suggestForm) {
      return;
    }

    if (!dom.suggestForm.checkValidity()) {
      dom.suggestForm.classList.add("was-validated");
      return;
    }

    const name = dom.suggestName.value.trim();
    const category = dom.suggestCategory.value;
    const license = dom.suggestLicense.value;
    const installCmd = dom.suggestCmd.value.trim();
    const docsUrl = dom.suggestUrl.value.trim();
    const description = dom.suggestDesc.value.trim();

    const newTool = {
      id: `custom-${Date.now()}`,
      name,
      version: "Comunidad",
      category,
      license,
      stars: "Nuevo",
      language: { name: "Open Source", color: "#38bdf8" },
      brandColor: "#38bdf8",
      installCmd,
      installOptions: [{ manager: "cli", cmd: installCmd }],
      description,
      highlights: [
        "Recurso propuesto por la comunidad en sesión actual",
        `Distribuido bajo licencia ${license} con instalación directa por CLI`
      ],
      useCases: [
        `Proyectos de ${category} con herramientas abiertas`,
        "Evaluación rápida y comparación dentro del directorio KERNO"
      ],
      tags: ["Comunidad", license, category.split(" ")[0]],
      docsUrl,
      repoUrl: docsUrl,
      icon: DEFAULT_TOOL_ICON
    };

    tools.unshift(newTool);
    hydrateCategoryCounts();

    state.category = category;
    state.license = "all";
    state.query = "";
    if (dom.searchInput) dom.searchInput.value = "";
    if (dom.licenseSelect) dom.licenseSelect.value = "all";

    renderCatalog();
    switchView("directory");

    dom.suggestForm.reset();
    dom.suggestForm.classList.remove("was-validated");

    if (dom.suggestModalEl && hasBootstrap() && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(dom.suggestModalEl).hide();
    }

    showToast(`"${name}" se agregó correctamente a ${category}.`);
  }

  /* =========================================================================
     Eventos
     ========================================================================= */

  function bindEvents() {
    dom.themeToggle?.addEventListener("click", toggleTheme);

    for (const trigger of dom.viewTriggers) {
      trigger.addEventListener("click", (event) => {
        if (trigger.tagName === "A") {
          event.preventDefault();
        }
        const target = trigger.dataset.viewTrigger;
        if (target) {
          switchView(target);
        }
      });
    }

    // Pestañas interactivas de la terminal / editor en el Hero
    for (const tab of dom.codeTabs) {
      tab.addEventListener("click", () => {
        const targetPane = tab.dataset.codeTab;
        for (const t of dom.codeTabs) {
          const isSelected = t === tab;
          t.classList.toggle("is-active", isSelected);
          t.setAttribute("aria-selected", String(isSelected));
        }
        for (const pane of dom.codePanes) {
          pane.hidden = pane.dataset.codePane !== targetPane;
        }
      });
    }

    // Accesos rápidos por categoría en Inicio -> cambia a Directorio filtrado
    for (const card of dom.quickCatCards) {
      card.addEventListener("click", () => {
        state.category = card.dataset.jumpCategory || "all";
        renderCatalog();
        switchView("directory");
      });
    }

    // Buscador superior -> cambia automáticamente a Directorio Completo
    if (dom.searchInput) {
      dom.searchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        if (state.view !== "directory") {
          switchView("directory", { scrollTop: false });
        }
        renderCatalog();
      });
    }

    for (const pill of dom.categoryPills) {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.category || "top";
        state.carouselIndex = 0;
        if (state.view !== "directory") {
          switchView("directory");
        }
        renderCatalog();
      });
    }

    dom.sortSelect?.addEventListener("change", (event) => {
      state.sort = event.target.value || "stars";
      renderCatalog();
    });

    dom.licenseSelect?.addEventListener("change", (event) => {
      state.license = event.target.value || "all";
      renderCatalog();
    });

    dom.resetFiltersBtn?.addEventListener("click", resetFilters);
    dom.emptyResetBtn?.addEventListener("click", resetFilters);

    // Conmutador de vista Carrusel / Cuadrícula en el Directorio
    for (const modeBtn of dom.layoutModeBtns) {
      modeBtn.addEventListener("click", () => {
        const nextMode = modeBtn.dataset.layoutMode === "grid" ? "grid" : "carousel";
        if (nextMode === state.layoutMode) {
          return;
        }
        state.layoutMode = nextMode;
        for (const btn of dom.layoutModeBtns) {
          const isSelected = btn.dataset.layoutMode === nextMode;
          btn.classList.toggle("is-active", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        }
        renderCatalog();
      });
    }

    // Controles del Carrusel (botones y píldoras inferiores)
    dom.carouselPrev?.addEventListener("click", () => stepCarousel(-1));
    dom.carouselNext?.addEventListener("click", () => stepCarousel(1));
    dom.carouselThumbs?.addEventListener("click", (event) => {
      const thumbBtn = event.target.closest("[data-carousel-index]");
      if (!thumbBtn) return;
      state.carouselIndex = Number(thumbBtn.dataset.carouselIndex) || 0;
      renderCarousel(getFilteredAndSortedTools(), true);
    });

    // Delegación global en <main>: copiar comandos CLI o abrir modal (toda la tarjeta es clicable)
    document.getElementById("main-content")?.addEventListener("click", async (event) => {
      const copyBtn = event.target.closest(".cmd-copy-btn");
      if (copyBtn) {
        const cmd = copyBtn.dataset.copyCmd;
        const name = copyBtn.dataset.toolName || "la herramienta";
        if (cmd) {
          try {
            await copyToClipboard(cmd);
            showCopyFeedback(copyBtn, `Copiar comando de instalación de ${name}`);
          } catch (error) {
            console.error("Error al copiar el comando:", error);
          }
        }
        return;
      }

      if (event.target.closest("a")) {
        return;
      }

      const stackToggleBtn = event.target.closest("[data-stack-toggle-id]");
      if (stackToggleBtn) {
        toggleToolInStack(stackToggleBtn.dataset.stackToggleId);
        return;
      }

      const loadStackBtn = event.target.closest("[data-load-curated-stack]");
      if (loadStackBtn) {
        loadCuratedStackIntoMyStack(loadStackBtn.dataset.loadCuratedStack);
        return;
      }

      const detailsTrigger = event.target.closest("[data-details-id]");
      if (detailsTrigger) {
        openToolModal(detailsTrigger.dataset.detailsId);
        return;
      }

      const cardEl = event.target.closest(".tool-card");
      if (cardEl && cardEl.dataset.id) {
        openToolModal(cardEl.dataset.id);
      }
    });

    // Selector de gestor de paquetes dentro del modal
    dom.drawerPmTabs?.addEventListener("click", (event) => {
      const pmTab = event.target.closest(".pm-tab");
      if (!pmTab || !state.activeToolId) {
        return;
      }
      const tool = tools.find((item) => item.id === state.activeToolId);
      if (tool) {
        selectPackageManager(tool, Number(pmTab.dataset.pmIndex) || 0);
      }
    });

    // Navegación entre herramientas similares dentro del modal
    dom.drawerSimilar?.addEventListener("click", (event) => {
      const similarCard = event.target.closest("[data-similar-id]");
      if (!similarCard) {
        return;
      }
      openToolModal(similarCard.dataset.similarId);
    });

    // Copiar comando desde el modal
    dom.drawerCopyBtn?.addEventListener("click", async () => {
      const cmd = dom.drawerCopyBtn.dataset.copyCmd;
      const name = dom.drawerCopyBtn.dataset.toolName || "la herramienta";
      if (!cmd) {
        return;
      }
      try {
        await copyToClipboard(cmd);
        showCopyFeedback(
          dom.drawerCopyBtn,
          `Copiar comando de instalación de ${name}`
        );
      } catch (error) {
        console.error("Error al copiar el comando:", error);
      }
    });

    // Formulario de sugerir herramienta
    dom.suggestForm?.addEventListener("submit", handleSuggestSubmit);

    // Encuesta de satisfacción: selector de estrellas + envío validado
    for (const starBtn of dom.ratingButtons) {
      starBtn.addEventListener("click", () => {
        setSurveyRating(Number(starBtn.dataset.rating) || 5);
      });
    }
    dom.surveyForm?.addEventListener("submit", handleSurveySubmit);

    // Eventos del Constructor "Mi Stack" (Offcanvas + Modal)
    dom.modalStackToggle?.addEventListener("click", () => {
      if (state.activeToolId) {
        toggleToolInStack(state.activeToolId);
      }
    });

    dom.stackItemsList?.addEventListener("click", (event) => {
      const removeBtn = event.target.closest("[data-remove-stack-id]");
      if (removeBtn) {
        toggleToolInStack(removeBtn.dataset.removeStackId);
      }
    });

    for (const osTab of dom.osTabs) {
      osTab.addEventListener("click", () => {
        state.stackOs = osTab.dataset.os || "windows";
        for (const t of dom.osTabs) {
          const isSelected = t === osTab;
          t.classList.toggle("is-active", isSelected);
          t.setAttribute("aria-selected", String(isSelected));
        }
        renderStackOffcanvas();
      });
    }

    dom.copyStackScriptBtn?.addEventListener("click", async () => {
      const text = dom.stackScriptPreview?.textContent || "";
      if (!text) return;
      try {
        await copyToClipboard(text);
        showToast("Script de instalación copiado al portapapeles.");
      } catch {
        showToast("No se pudo copiar el script.");
      }
    });

    dom.downloadStackScriptBtn?.addEventListener("click", downloadStackScript);
    dom.shareStackBtn?.addEventListener("click", shareStackLink);

    dom.clearStackBtn?.addEventListener("click", () => {
      state.stackIds = [];
      saveStackToStorage();
      renderStackOffcanvas();
      showToast("Se vació Mi Stack.");
    });

    dom.loadPresetStackBtn?.addEventListener("click", () => {
      loadCuratedStackIntoMyStack("fullstack-moderno");
    });

    // Atajos de teclado: Ctrl+K / Cmd+K, "/" y flechas ← / → en el Carrusel
    document.addEventListener("keydown", (event) => {
      const activeTag = document.activeElement?.tagName || "";
      const isTyping = /INPUT|TEXTAREA|SELECT/.test(activeTag);
      const isModalOpen = document.querySelector(".modal.show, .offcanvas.show");

      if (
        !isTyping &&
        !isModalOpen &&
        state.view === "directory" &&
        state.layoutMode === "carousel"
      ) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepCarousel(1);
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepCarousel(-1);
          return;
        }
      }

      const isCmdK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const isSlash =
        event.key === "/" &&
        document.activeElement !== dom.searchInput &&
        !isTyping;

      if ((isCmdK || isSlash) && dom.searchInput) {
        event.preventDefault();
        dom.searchInput.focus();
        dom.searchInput.select();
      } else if (event.key === "Escape" && document.activeElement === dom.searchInput) {
        dom.searchInput.blur();
      }
    });
  }

  /* =========================================================================
     Encuesta de Satisfacción al Cliente (Validación Bootstrap + Resultados)
     ========================================================================= */

  function loadSurveyResponses() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(SURVEY_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length > 0) {
        state.surveyResponses = saved;
        return;
      }
    } catch {
      // Fallback a respuestas iniciales
    }
    state.surveyResponses = [...DEFAULT_SURVEY_RESPONSES];
  }

  function saveSurveyResponses() {
    try {
      window.localStorage.setItem(
        SURVEY_STORAGE_KEY,
        JSON.stringify(state.surveyResponses)
      );
    } catch {
      // Almacenamiento restringido
    }
  }

  function setSurveyRating(value) {
    state.surveyRating = Math.min(5, Math.max(1, value));
    for (const btn of dom.ratingButtons) {
      const starVal = Number(btn.dataset.rating) || 1;
      const isFilled = starVal <= state.surveyRating;
      const isExact = starVal === state.surveyRating;
      btn.classList.toggle("is-active", isFilled);
      btn.classList.toggle("is-selected", isExact);
      btn.setAttribute("aria-checked", String(isExact));
    }
    if (dom.ratingLabel) {
      dom.ratingLabel.textContent = RATING_LABELS[state.surveyRating] || "5 / 5";
    }
  }

  function renderSurveySummary() {
    const responses = state.surveyResponses;
    const total = responses.length;
    const avg =
      total > 0
        ? responses.reduce((sum, item) => sum + (Number(item.rating) || 5), 0) / total
        : 5;

    if (dom.surveyAvgScore) {
      dom.surveyAvgScore.textContent = avg.toFixed(1);
    }
    if (dom.surveyTotalResponses) {
      dom.surveyTotalResponses.textContent = `Basado en ${total} ${total === 1 ? "evaluación" : "evaluaciones"}`;
    }

    if (dom.surveyRecentList) {
      const fragment = document.createDocumentFragment();
      for (const item of responses.slice(0, 4)) {
        const li = document.createElement("li");
        li.className = "survey-review-item";

        const head = document.createElement("div");
        head.className = "survey-review-head";

        const author = document.createElement("span");
        author.className = "survey-review-author";
        author.textContent = item.name;

        const stars = document.createElement("span");
        stars.className = "survey-review-stars";
        stars.textContent = "★".repeat(item.rating || 5);

        head.append(author, stars);

        const role = document.createElement("span");
        role.className = "survey-review-role";
        role.textContent = `${item.role} · ${item.favorite}`;

        const text = document.createElement("p");
        text.className = "survey-review-text";
        text.textContent = item.comment;

        li.append(head, role, text);
        fragment.appendChild(li);
      }
      dom.surveyRecentList.replaceChildren(fragment);
    }
  }

  function handleSurveySubmit(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!dom.surveyForm) {
      return;
    }

    if (!dom.surveyForm.checkValidity()) {
      dom.surveyForm.classList.add("was-validated");
      return;
    }

    const entry = {
      name: dom.surveyName.value.trim(),
      role: dom.surveyRole.value,
      rating: state.surveyRating,
      favorite: dom.surveyFavorite.value,
      recommend: dom.surveyRecommend.value,
      comment: dom.surveyComments.value.trim()
    };

    state.surveyResponses.unshift(entry);
    saveSurveyResponses();
    renderSurveySummary();

    dom.surveyForm.reset();
    dom.surveyForm.classList.remove("was-validated");
    setSurveyRating(5);

    showToast(`¡Gracias ${entry.name}! Tu evaluación (${entry.rating}/5 ★) se registró.`);
  }

  function init() {
    initTheme();
    initTooltips();
    const loadedFromHash = loadInitialStack();
    loadSurveyResponses();
    setSurveyRating(5);
    renderSurveySummary();
    hydrateCategoryCounts();
    renderStacks();
    renderCatalog();
    renderStackOffcanvas();
    bindEvents();
    switchView("home", { scrollTop: false });

    if (loadedFromHash && dom.stackOffcanvasEl && hasBootstrap() && window.bootstrap.Offcanvas) {
      window.bootstrap.Offcanvas.getOrCreateInstance(dom.stackOffcanvasEl).show();
      showToast(`Stack compartido cargado (${state.stackIds.length} herramientas).`);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
