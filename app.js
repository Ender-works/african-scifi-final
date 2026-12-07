/* Guided Flow Controller: SLC 105 Final Project (Option B)
   Author: Ender Goodman */

(function () {
  const DATA = window.SLC105_DATA;

  const state = {
    activeTheme: "p1", // Guided default: starts right at Theme 1 of 3!
    showAllStories: false,
    searchQuery: "",
    compLeft: "day-they-came",
    compRight: "moom",
    compSynthesis: DATA.presetPairings[0].synthesis
  };

  const colorByTheme = {
    p1: "var(--p1-color)",
    p2: "var(--p2-color)",
    p3: "var(--p3-color)"
  };

  const shortThemeName = {
    p1: "Theme 1 · Foreign Invasions & Borders",
    p2: "Theme 2 · Control From the Inside",
    p3: "Theme 3 · Surviving Through Culture & Memory"
  };

  const themeSvgIcons = {
    p1: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 3v9"/><path d="M8 7l4-4 4 4"/><path d="M2 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`,
    p2: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
    p3: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c0-5 3.5-9 8-10-1 5.5-4 9-8 10z"/><path d="M12 21c0-4.5-3-8-7-9 .8 4.8 3.5 8 7 9z"/><circle cx="12" cy="6" r="2.5"/></svg>`
  };

  const scholarSvgIcons = {
    rieder: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    sarr: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="M5.2 5.2l2.8 2.8"/><path d="M18.8 5.2l-2.8 2.8"/><path d="M4 14h16"/><path d="M8 14a4 4 0 0 1 8 0"/><path d="M7 18h10"/></svg>`,
    hanchey: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.2 8a4 4 0 0 1 0 8c-2.2 0-4-2-6.2-4-2.2-2-4-4-6.2-4a4 4 0 0 0 0 8c2.2 0 4-2 6.2-4 2.2-2 4-4 6.2-4z"/></svg>`,
    rollefson: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>`
  };

  function getMediumIcon(medium) {
    if (medium.includes("Film")) {
      return `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>`;
    }
    if (medium.includes("Novel") || medium.includes("Novella")) {
      return `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Light / Dark Theme Switcher */
  function initColorMode() {
    const saved = localStorage.getItem("slc105_theme");
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const mode = saved || (prefersLight ? "light" : "dark");
    applyColorMode(mode);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = curr === "light" ? "dark" : "light";
      applyColorMode(next);
      localStorage.setItem("slc105_theme", next);
    });
  }

  function applyColorMode(mode) {
    if (mode === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const lbl = document.getElementById("theme-toggle-label");
    if (lbl) lbl.textContent = mode === "light" ? "Dark mode" : "Light mode";
  }

  /* STEP 2: Guided 3-Theme Explorer */
  function renderThemesSection() {
    const tabsEl = document.getElementById("theme-tabs");
    const explainerEl = document.getElementById("theme-explainer");
    const showAllBtn = document.getElementById("show-all-btn");
    const countEl = document.getElementById("stories-count");
    const gridEl = document.getElementById("stories-grid");
    const nextBtn = document.getElementById("next-theme-btn");
    const bottomShowAllBtn = document.getElementById("bottom-show-all-btn");
    const progressTextEl = document.getElementById("progress-callout-text");

    const currentTheme = DATA.themes.find((t) => t.id === state.activeTheme) || DATA.themes[0];
    const q = state.searchQuery.trim().toLowerCase();

    // 1. Render 3 numbered theme buttons
    tabsEl.innerHTML = DATA.themes
      .map((t) => {
        const isSelected = !state.showAllStories && q === "" && t.id === state.activeTheme;
        return `
          <button
            class="theme-tab-btn"
            style="--tab-color: ${t.colorVar}"
            role="tab"
            aria-selected="${isSelected}"
            data-theme-id="${t.id}"
            type="button"
          >
            <span class="tab-top-row">
              <span class="tab-step">${escapeHtml(t.stepNum)}</span>
              <span class="tab-svg">${themeSvgIcons[t.id] || ""}</span>
            </span>
            <strong>${escapeHtml(t.shortTitle)}</strong>
            <small>${escapeHtml(t.modules)}</small>
          </button>
        `;
      })
      .join("");

    // 2. Render plain-English explanation banner for the active theme
    if (state.showAllStories || q !== "") {
      explainerEl.style.setProperty("--active-color", "var(--accent)");
      explainerEl.classList.remove("has-visual");
      explainerEl.innerHTML = `
        <div class="explainer-copy">
          <h3>All 17 course stories and film (Modules 1–4)</h3>
          <p class="theme-takeaway">
            Viewing works across all three themes at once. Click any theme illustration or tab to return to the guided step-by-step view:
          </p>
          <div class="mini-visual-strip">
            ${DATA.themes
              .map(
                (t) => `
              <button class="mini-visual-card" data-jump-theme="${t.id}" type="button">
                <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.imageAlt)}" width="280" height="150" loading="lazy">
                <span>${escapeHtml(t.shortTitle)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      nextBtn.textContent = "Continue to Step 3: Compare Two Stories ↓";
      nextBtn.setAttribute("data-next-target", "go-compare");
      progressTextEl.innerHTML = `
        <strong>Showing ${q ? "matching search results" : "all 17 primary course works across Modules 1–4"}.</strong>
        <span>Scroll down to Step 3 to compare any two stories side by side, or return to the 3-theme guided view.</span>
      `;
      bottomShowAllBtn.textContent = "Return to 3-theme guided view";
    } else {
      explainerEl.style.setProperty("--active-color", currentTheme.colorVar);
      explainerEl.classList.add("has-visual");
      explainerEl.innerHTML = `
        <div class="explainer-copy">
          <h3>${escapeHtml(currentTheme.stepNum)}: ${escapeHtml(currentTheme.title)}</h3>
          <p class="theme-takeaway">${escapeHtml(currentTheme.bigTakeaway)}</p>
          <p class="theme-theory"><strong>Research tie-in:</strong> ${escapeHtml(currentTheme.theoryConnection)}</p>
        </div>
        <figure class="theme-visual-frame">
          <img
            src="${escapeHtml(currentTheme.image)}"
            alt="${escapeHtml(currentTheme.imageAlt)}"
            width="1120"
            height="600"
            loading="lazy"
          >
          <figcaption>${escapeHtml(currentTheme.imageCaption)}</figcaption>
        </figure>
      `;
      nextBtn.textContent = currentTheme.nextLabel;
      nextBtn.setAttribute("data-next-target", currentTheme.nextId);
      if (currentTheme.id === "p1") {
        progressTextEl.innerHTML = `
          <strong>You are viewing Theme 1 of 3 (5 of 17 course works).</strong>
          <span>Click below to continue to Theme 2 (7 works) and Theme 3 (6 works), or view all 17 stories on one page:</span>
        `;
      } else if (currentTheme.id === "p2") {
        progressTextEl.innerHTML = `
          <strong>You are viewing Theme 2 of 3 (7 course works).</strong>
          <span>One theme left! Click below to see Theme 3 (6 works on how communities survive), or view all 17 stories at once:</span>
        `;
      } else {
        progressTextEl.innerHTML = `
          <strong>You are viewing Theme 3 of 3 (final theme).</strong>
          <span>Next, head down to Step 3 to compare any two works side by side, or view all 17 stories together:</span>
        `;
      }
      bottomShowAllBtn.textContent = "Or show all 17 works on one page";
    }

    showAllBtn.setAttribute("aria-pressed", String(state.showAllStories));
    showAllBtn.textContent = state.showAllStories ? "✓ Showing all 17 works" : "Show all 17 at once";

    // 3. Filter stories
    const visibleWorks = DATA.works.filter((w) => {
      if (q) {
        const hay = `${w.title} ${w.author} ${w.whatHappens} ${w.whyItMatters} ${w.threat} ${w.howTheySurvive}`.toLowerCase();
        return hay.includes(q);
      }
      if (state.showAllStories) return true;
      return w.pathways.includes(state.activeTheme);
    });

    countEl.textContent = q
      ? `Found ${visibleWorks.length} matching works for “${state.searchQuery.trim()}”`
      : state.showAllStories
      ? `Showing all ${visibleWorks.length} works across Modules 1–4`
      : `Showing ${visibleWorks.length} works in ${currentTheme.shortTitle}`;

    if (!visibleWorks.length) {
      gridEl.innerHTML = `
        <div class="story-card" style="grid-column: 1 / -1;">
          <p>No stories matched that search. Clear the search box to see the stories again.</p>
        </div>
      `;
    } else {
      gridEl.innerHTML = visibleWorks
        .map((w) => {
          const accent = colorByTheme[w.pathways[0]] || "var(--accent)";
          const themeBadge = w.pathways.map((pid) => pid.replace("p", "Theme ")).join(" & ");
          return `
            <article class="story-card" style="--story-color: ${accent}">
              <div>
                <div class="story-meta">
                  <span class="story-meta-left">${getMediumIcon(w.medium)} Module ${w.module} · ${escapeHtml(w.medium)} · ${escapeHtml(themeBadge)}</span>
                  <span>${escapeHtml(w.pageCite)}</span>
                </div>
                <h4>${escapeHtml(w.title)}</h4>
                <p class="story-author">${escapeHtml(w.author)} (${w.year})</p>
                <p class="story-what">${escapeHtml(w.whatHappens)}</p>
                <div class="story-why">
                  <strong>Why it matters:</strong> ${escapeHtml(w.whyItMatters)}
                </div>

                <details class="story-details">
                  <summary>
                    <span class="summary-closed">+ Click for threat, tech &amp; survival notes</span>
                    <span class="summary-open">− Hide threat, tech &amp; survival notes</span>
                  </summary>
                  <div class="story-details-list">
                    <div><strong>What’s the threat?</strong> ${escapeHtml(w.threat)}</div>
                    <div><strong>Tech or magic:</strong> ${escapeHtml(w.techOrMagic)}</div>
                    <div><strong>How people survive:</strong> ${escapeHtml(w.howTheySurvive)}</div>
                  </div>
                </details>
              </div>

              <div class="story-footer">
                <button class="compare-jump-btn" data-compare-story="${w.id}" type="button">
                  Compare this story ↓
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Bind events
    tabsEl.querySelectorAll("[data-theme-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTheme = btn.getAttribute("data-theme-id");
        state.showAllStories = false;
        state.searchQuery = "";
        document.getElementById("story-search").value = "";
        renderThemesSection();
      });
    });

    explainerEl.querySelectorAll("[data-jump-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTheme = btn.getAttribute("data-jump-theme");
        state.showAllStories = false;
        state.searchQuery = "";
        document.getElementById("story-search").value = "";
        renderThemesSection();
      });
    });

    gridEl.querySelectorAll("[data-compare-story]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-compare-story");
        if (state.compLeft !== id) {
          state.compRight = state.compLeft;
          state.compLeft = id;
        }
        state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
        renderComparator();
        document.getElementById("step-compare").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* STEP 3: Foolproof Side-by-Side Comparator */
  function buildDynamicSynthesis(leftId, rightId) {
    const preset = DATA.presetPairings.find(
      (p) => (p.left === leftId && p.right === rightId) || (p.left === rightId && p.right === leftId)
    );
    if (preset) return preset.synthesis;

    const a = DATA.works.find((w) => w.id === leftId);
    const b = DATA.works.find((w) => w.id === rightId);
    if (!a || !b) return "";

    return `Comparing ${a.title} (Module ${a.module}) with ${b.title} (Module ${b.module}) shows how these themes connect: ${a.author} focuses on ${a.threat.charAt(0).toLowerCase() + a.threat.slice(1)} Meanwhile, ${b.author} examines ${b.threat.charAt(0).toLowerCase() + b.threat.slice(1)} Both point back to survival through community ties, memory, and refusing unfair control.`;
  }

  function renderComparator() {
    const pillsEl = document.getElementById("matchup-pills");
    const leftSel = document.getElementById("select-story-1");
    const rightSel = document.getElementById("select-story-2");
    const bannerEl = document.getElementById("connection-banner");
    const cardsEl = document.getElementById("compare-cards-grid");

    pillsEl.innerHTML = DATA.presetPairings
      .map((p, idx) => {
        const isCurrent =
          (p.left === state.compLeft && p.right === state.compRight) ||
          (p.left === state.compRight && p.right === state.compLeft);
        return `
          <button class="matchup-pill" aria-pressed="${isCurrent}" data-preset="${idx}" type="button">
            ${escapeHtml(p.label)}
          </button>
        `;
      })
      .join("");

    const makeOptions = (selectedId) =>
      DATA.works
        .map(
          (w) =>
            `<option value="${w.id}" ${w.id === selectedId ? "selected" : ""}>${escapeHtml(w.title)} · ${escapeHtml(
              w.author
            )} (Mod ${w.module})</option>`
        )
        .join("");

    leftSel.innerHTML = makeOptions(state.compLeft);
    rightSel.innerHTML = makeOptions(state.compRight);

    const a = DATA.works.find((w) => w.id === state.compLeft) || DATA.works[0];
    const b = DATA.works.find((w) => w.id === state.compRight) || DATA.works[1];

    bannerEl.innerHTML = `
      <strong>Main connection between these two works</strong>
      <p>${escapeHtml(state.compSynthesis || buildDynamicSynthesis(a.id, b.id))}</p>
    `;

    const renderCol = (w, label) => `
      <article class="compare-col-card" style="--col-color: ${colorByTheme[w.pathways[0]] || "var(--accent)"}">
        <span class="comp-item-label">${escapeHtml(label)} · ${escapeHtml(shortThemeName[w.pathways[0]])}</span>
        <h3>${escapeHtml(w.title)} (${w.year})</h3>
        <div class="compare-col-sub">${escapeHtml(w.author)} · Module ${w.module} ${escapeHtml(w.medium)}</div>

        <div class="comp-item">
          <span class="comp-item-label">1. What happens</span>
          <p>${escapeHtml(w.whatHappens)}</p>
        </div>
        <div class="comp-item">
          <span class="comp-item-label">2. What is the main threat?</span>
          <p>${escapeHtml(w.threat)}</p>
        </div>
        <div class="comp-item">
          <span class="comp-item-label">3. Role of tech or magic</span>
          <p>${escapeHtml(w.techOrMagic)}</p>
        </div>
        <div class="comp-item">
          <span class="comp-item-label">4. How people survive</span>
          <p>${escapeHtml(w.howTheySurvive)}</p>
        </div>
        <div class="comp-item">
          <span class="comp-item-label">Page citation</span>
          <p><strong>${escapeHtml(w.pageCite)}:</strong> ${escapeHtml(w.whyItMatters)}</p>
        </div>
      </article>
    `;

    cardsEl.innerHTML = renderCol(a, "Story 1") + renderCol(b, "Story 2");

    pillsEl.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = DATA.presetPairings[Number(btn.getAttribute("data-preset"))];
        state.compLeft = p.left;
        state.compRight = p.right;
        state.compSynthesis = p.synthesis;
        renderComparator();
      });
    });
  }

  /* STEP 4: Self-Contained 4 Scholars Grid */
  function renderScholars() {
    const gridEl = document.getElementById("scholars-grid");
    gridEl.innerHTML = DATA.theorists
      .map(
        (t) => `
        <article class="scholar-card">
          <div class="scholar-top-row">
            <span class="scholar-cite">${escapeHtml(t.citation)}</span>
            <span class="scholar-icon">${scholarSvgIcons[t.id] || ""}</span>
          </div>
          <h3>${escapeHtml(t.name)}</h3>
          <p class="scholar-idea">${escapeHtml(t.oneLineIdea)}</p>
          <p class="scholar-body">${escapeHtml(t.howIUsedIt)}</p>
          <div class="scholar-examples">
            <strong>Connected course works:</strong> ${escapeHtml(t.examples.join(" · "))}
          </div>
        </article>
      `
      )
      .join("");
  }

  /* STEP 5: Clean Works Cited */
  function renderBibliography() {
    const listEl = document.getElementById("bib-list");
    listEl.innerHTML = DATA.worksCited
      .map((item) => `<div class="bib-item">${escapeHtml(item.cite)}</div>`)
      .join("");
  }

  /* Active Navigation Scroll-Spy */
  function initScrollSpy() {
    const ids = ["step-idea", "step-themes", "step-compare", "step-theory", "step-sources"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const links = Array.from(document.querySelectorAll(".nav-links a"));
    if (!("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => {
              if (l.getAttribute("href") === `#${entry.target.id}`) {
                l.setAttribute("aria-current", "location");
              } else {
                l.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  function initEvents() {
    document.getElementById("show-all-btn").addEventListener("click", () => {
      state.showAllStories = !state.showAllStories;
      if (!state.showAllStories) {
        state.searchQuery = "";
        document.getElementById("story-search").value = "";
      }
      renderThemesSection();
    });

    document.getElementById("bottom-show-all-btn").addEventListener("click", () => {
      if (state.showAllStories || state.searchQuery.trim() !== "") {
        state.showAllStories = false;
        state.searchQuery = "";
        document.getElementById("story-search").value = "";
      } else {
        state.showAllStories = true;
      }
      renderThemesSection();
      document.getElementById("theme-tabs").scrollIntoView({ behavior: "smooth" });
    });

    const searchInput = document.getElementById("story-search");
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      renderThemesSection();
    });

    document.getElementById("next-theme-btn").addEventListener("click", (e) => {
      const target = e.currentTarget.getAttribute("data-next-target");
      if (target === "go-compare") {
        document.getElementById("step-compare").scrollIntoView({ behavior: "smooth" });
      } else {
        state.activeTheme = target;
        state.showAllStories = false;
        renderThemesSection();
        document.getElementById("theme-tabs").scrollIntoView({ behavior: "smooth" });
      }
    });

    document.getElementById("select-story-1").addEventListener("change", (e) => {
      const val = e.target.value;
      if (state.compRight === val) state.compRight = state.compLeft;
      state.compLeft = val;
      state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
      renderComparator();
    });

    document.getElementById("select-story-2").addEventListener("change", (e) => {
      const val = e.target.value;
      if (state.compLeft === val) state.compLeft = state.compRight;
      state.compRight = val;
      state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
      renderComparator();
    });

    document.getElementById("copy-all-bib-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const allText = DATA.worksCited.map((x) => x.cite).join("\n\n");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(allText);
        const orig = btn.textContent;
        btn.textContent = "✓ Copied all 21 citations";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initColorMode();
    renderThemesSection();
    renderComparator();
    renderScholars();
    renderBibliography();
    initEvents();
    initScrollSpy();
  });
})();
