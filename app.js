/* Interactive Controller — SLC 105 Final Project (Option B)
   Author: Ender Goodman | Built on the 10-Source Web Design & UI/UX Playbook */

(function () {
  const DATA = window.SLC105_DATA;

  const state = {
    pathwayFilter: "all",
    moduleFilter: "all",
    searchQuery: "",
    activeTheory: "rieder",
    compLeft: "day-they-came",
    compRight: "moom",
    compSynthesis: DATA.presetPairings[0].synthesis,
    bibFilter: "all",
    lastFocusedEl: null
  };

  const pathwayShort = {
    p1: "Pathway 1 · Borders & Extraction",
    p2: "Pathway 2 · Surveillance & Internal Control",
    p3: "Pathway 3 · Solidarity, Memory & Refusal"
  };

  const accentByPathway = {
    p1: "var(--p1-color)",
    p2: "var(--p2-color)",
    p3: "var(--p3-color)"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Theme Initialization & Toggle (web.dev Color Scheme + Persistence) */
  function initTheme() {
    const saved = localStorage.getItem("slc105_theme");
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const initial = saved || (prefersLight ? "light" : "dark");
    applyTheme(initial);

    const toggleBtn = document.getElementById("theme-toggle");
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem("slc105_theme", next);
    });
  }

  function applyTheme(mode) {
    if (mode === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const labelEl = document.getElementById("theme-toggle-label");
    if (labelEl) {
      labelEl.textContent = mode === "light" ? "Dark mode" : "Light mode";
    }
  }

  /* 1. Visible 3-Step Research Arc (Replaces Hidden Tabs per GOV.UK Guidance) */
  function renderResearchArc() {
    const gridEl = document.getElementById("arc-grid");
    gridEl.innerHTML = DATA.researchArc
      .map(
        (item) => `
        <li class="arc-card">
          <div>
            <span class="arc-step">${escapeHtml(item.step)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </div>
          <div class="arc-stat">${escapeHtml(item.stat)}</div>
        </li>
      `
      )
      .join("");
  }

  /* 2. Pathway Overview Cards */
  function renderPathwayBanners() {
    const container = document.getElementById("pathway-banners");
    container.innerHTML = DATA.pathways
      .map((pw) => {
        const count = DATA.works.filter((w) => w.pathways.includes(pw.id)).length;
        const isActive = state.pathwayFilter === pw.id;
        return `
          <button
            class="pathway-banner"
            style="--banner-color: ${pw.colorVar}"
            data-pw="${pw.id}"
            aria-pressed="${isActive}"
            type="button"
          >
            <span class="pw-tag">${escapeHtml(pw.number)} · ${escapeHtml(pw.modules)}</span>
            <h3>${escapeHtml(pw.title)}</h3>
            <p>${escapeHtml(pw.summary)}</p>
            <span class="pw-cta">${isActive ? "Showing this pathway (click to show all)" : `Filter to ${count} works →`}</span>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-pw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const clicked = btn.getAttribute("data-pw");
        state.pathwayFilter = state.pathwayFilter === clicked ? "all" : clicked;
        syncFilterChips();
        renderPathwayBanners();
        renderWorksGrid();
      });
    });
  }

  function syncFilterChips() {
    document.querySelectorAll("[data-pw-chip]").forEach((b) => {
      const active = b.getAttribute("data-pw-chip") === state.pathwayFilter;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-mod-chip]").forEach((b) => {
      const active = b.getAttribute("data-mod-chip") === String(state.moduleFilter);
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  /* 3. Primary Works Grid + Law of Locality Actions */
  function renderWorksGrid() {
    const grid = document.getElementById("works-grid");
    const countEl = document.getElementById("works-count");
    const resetBtn = document.getElementById("reset-filters-btn");
    const q = state.searchQuery.trim().toLowerCase();
    const activeTheoryObj = DATA.theorists.find((t) => t.id === state.activeTheory);
    const highlightedIds = new Set(activeTheoryObj ? activeTheoryObj.linkedWorks : []);

    const filtered = DATA.works.filter((w) => {
      if (state.pathwayFilter !== "all" && !w.pathways.includes(state.pathwayFilter)) return false;
      if (state.moduleFilter !== "all" && String(w.module) !== String(state.moduleFilter)) return false;
      if (q) {
        const hay = `${w.title} ${w.author} ${w.summary} ${w.evidence} ${w.pageCite} ${w.medium}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const isFiltered = state.pathwayFilter !== "all" || state.moduleFilter !== "all" || q.length > 0;
    resetBtn.hidden = !isFiltered;

    const filterParts = [];
    if (state.pathwayFilter !== "all") filterParts.push(pathwayShort[state.pathwayFilter]);
    if (state.moduleFilter !== "all") filterParts.push(`Module ${state.moduleFilter}`);
    if (q) filterParts.push(`“${state.searchQuery.trim()}”`);

    countEl.textContent =
      `Showing ${filtered.length} of ${DATA.works.length} works` +
      (filterParts.length ? ` · Filtered by ${filterParts.join(", ")}` : " across Modules 1–4");

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="thesis-callout" style="grid-column: 1 / -1;">
          <p><strong>No works matched that filter combination.</strong> Try clearing your search box or click <em>Reset filters</em> above to see all 17 works again.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((w) => {
        const primaryPw = w.pathways[0];
        const cardAccent = accentByPathway[primaryPw] || "var(--accent-primary)";
        const tagsHtml = w.pathways
          .map(
            (pid) =>
              `<span class="status-tag tag-${pid}">${escapeHtml(
                pid === "p1" ? "Pathway 1" : pid === "p2" ? "Pathway 2" : "Pathway 3"
              )}</span>`
          )
          .join("");

        const isLeft = state.compLeft === w.id;
        const isRight = state.compRight === w.id;
        const isTheoryMatch = highlightedIds.has(w.id);

        return `
          <article class="work-card ${isTheoryMatch ? "theory-match" : ""}" style="--card-accent: ${cardAccent}">
            <div>
              <div class="card-meta-top">
                <div class="tag-group">${tagsHtml}</div>
                <span class="meta-module">Module ${w.module} · ${escapeHtml(w.medium)}</span>
              </div>
              <h3>${escapeHtml(w.title)}</h3>
              <p class="work-byline">${escapeHtml(w.author)} (${w.year})</p>
              <p class="work-summary">${escapeHtml(w.summary)}</p>
              <div class="evidence-box">
                <strong>Evidence (${escapeHtml(w.pageCite)}):</strong> ${escapeHtml(w.evidence)}
              </div>
            </div>
            <div class="card-actions">
              <button class="card-btn" data-open-modal="${w.id}" type="button">Read full notes</button>
              <button class="card-btn ${isLeft ? "is-selected" : ""}" data-set-side="left" data-work-id="${w.id}" type="button">
                ${isLeft ? "✓ In Side A" : "Compare: Side A"}
              </button>
              <button class="card-btn ${isRight ? "is-selected" : ""}" data-set-side="right" data-work-id="${w.id}" type="button">
                ${isRight ? "✓ In Side B" : "Compare: Side B"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal"), btn));
    });

    grid.querySelectorAll("[data-set-side]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const side = btn.getAttribute("data-set-side");
        const wid = btn.getAttribute("data-work-id");
        setComparisonWork(side, wid, true);
      });
    });
  }

  function setComparisonWork(side, workId, scrollToComp) {
    if (side === "left") {
      if (state.compRight === workId) state.compRight = state.compLeft;
      state.compLeft = workId;
    } else {
      if (state.compLeft === workId) state.compLeft = state.compRight;
      state.compRight = workId;
    }
    state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
    renderWorksGrid();
    renderComparator();
    if (scrollToComp) {
      document.getElementById("comparator").scrollIntoView({ behavior: "smooth" });
    }
  }

  /* 4. Theoretical Lenses */
  function renderTheorySection() {
    const cardsEl = document.getElementById("theory-cards");
    const detailEl = document.getElementById("theory-detail");
    const active = DATA.theorists.find((t) => t.id === state.activeTheory) || DATA.theorists[0];

    cardsEl.innerHTML = DATA.theorists
      .map(
        (t) => `
        <button
          class="theory-card"
          data-theory="${t.id}"
          aria-pressed="${t.id === active.id}"
          type="button"
        >
          <span class="theory-cite">${escapeHtml(t.citation)}</span>
          <h3>${escapeHtml(t.name)}: ${escapeHtml(t.concept)}</h3>
          <p>${escapeHtml(t.shortDesc)}</p>
        </button>
      `
      )
      .join("");

    const linkedButtons = active.linkedWorks
      .map((wid) => DATA.works.find((w) => w.id === wid))
      .filter(Boolean)
      .map(
        (w) =>
          `<button class="chip-btn" data-open-modal="${w.id}" type="button">${escapeHtml(w.title)} (${escapeHtml(
            w.author
          )})</button>`
      )
      .join("");

    detailEl.innerHTML = `
      <div class="theory-detail-grid">
        <div>
          <span class="eyebrow">Selected lens · ${escapeHtml(active.citation)}</span>
          <h3 style="font-family: var(--font-serif); margin: 0 0 0.5rem; font-size: 1.25rem;">${escapeHtml(
            active.name
          )} on ${escapeHtml(active.concept.toLowerCase())}</h3>
          <p style="color: var(--text-secondary);">${escapeHtml(active.fullAnalysis)}</p>
        </div>
        <div>
          <span class="filter-label" style="display:block; margin-bottom: 0.4rem;">
            Stories connected to ${escapeHtml(active.name)} (outlined in gold in the archive above):
          </span>
          <div class="linked-work-pills">${linkedButtons}</div>
        </div>
      </div>
    `;

    cardsEl.querySelectorAll("[data-theory]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTheory = btn.getAttribute("data-theory");
        renderTheorySection();
        renderWorksGrid();
      });
    });

    detailEl.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal"), btn));
    });
  }

  /* 5. Side-by-Side Comparator — Real Semantic <table> (GOV.UK + MDN) */
  function buildDynamicSynthesis(leftId, rightId) {
    const preset = DATA.presetPairings.find(
      (p) => (p.left === leftId && p.right === rightId) || (p.left === rightId && p.right === leftId)
    );
    if (preset) return preset.synthesis;

    const a = DATA.works.find((w) => w.id === leftId);
    const b = DATA.works.find((w) => w.id === rightId);
    if (!a || !b) return "";

    return `Putting ${a.title} (Module ${a.module}) next to ${b.title} (Module ${b.module}) shows how power shifts shape across the syllabus: ${a.author} focuses on ${a.threatType.charAt(0).toLowerCase() + a.threatType.slice(1)} Meanwhile, ${b.author} highlights ${b.threatType.charAt(0).toLowerCase() + b.threatType.slice(1)} Read together, both works point back to survival through community trust, memory, and refusing to copy oppressive rulers.`;
  }

  function renderComparator() {
    const presetsEl = document.getElementById("preset-pairings");
    const leftSel = document.getElementById("comp-select-left");
    const rightSel = document.getElementById("comp-select-right");
    const tableWrap = document.getElementById("comparison-table-wrap");
    const synthEl = document.getElementById("comparison-synthesis");

    presetsEl.innerHTML = DATA.presetPairings
      .map((p, idx) => {
        const isCurrent =
          (p.left === state.compLeft && p.right === state.compRight) ||
          (p.left === state.compRight && p.right === state.compLeft);
        return `<button class="chip-btn ${isCurrent ? "active" : ""}" aria-pressed="${isCurrent}" data-preset="${idx}" type="button">${escapeHtml(
          p.label
        )}</button>`;
      })
      .join("");

    const optionsHtml = (selectedId) =>
      DATA.works
        .map(
          (w) =>
            `<option value="${w.id}" ${w.id === selectedId ? "selected" : ""}>Module ${w.module} · ${escapeHtml(
              w.title
            )} (${escapeHtml(w.author)})</option>`
        )
        .join("");

    leftSel.innerHTML = optionsHtml(state.compLeft);
    rightSel.innerHTML = optionsHtml(state.compRight);

    const leftWork = DATA.works.find((w) => w.id === state.compLeft) || DATA.works[0];
    const rightWork = DATA.works.find((w) => w.id === state.compRight) || DATA.works[1];

    synthEl.innerHTML = `
      <span class="thesis-label">Why this pairing matters</span>
      <p>${escapeHtml(state.compSynthesis || buildDynamicSynthesis(leftWork.id, rightWork.id))}</p>
    `;

    tableWrap.innerHTML = `
      <table class="comp-table">
        <caption>Side-by-side comparison of ${escapeHtml(leftWork.title)} and ${escapeHtml(rightWork.title)}</caption>
        <thead>
          <tr>
            <th scope="col">Comparison point</th>
            <th scope="col">
              Side A: ${escapeHtml(leftWork.title)} (${leftWork.year})<br>
              <span style="font-family: var(--font-sans); font-size: 0.84rem; font-weight: 500; color: var(--accent-primary);">
                ${escapeHtml(leftWork.author)} · Module ${leftWork.module} · ${escapeHtml(leftWork.medium)}
              </span>
            </th>
            <th scope="col">
              Side B: ${escapeHtml(rightWork.title)} (${rightWork.year})<br>
              <span style="font-family: var(--font-sans); font-size: 0.84rem; font-weight: 500; color: var(--accent-primary);">
                ${escapeHtml(rightWork.author)} · Module ${rightWork.module} · ${escapeHtml(rightWork.medium)}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Pathway in my project</th>
            <td>${escapeHtml(leftWork.pathways.map((p) => pathwayShort[p]).join(" + "))}</td>
            <td>${escapeHtml(rightWork.pathways.map((p) => pathwayShort[p]).join(" + "))}</td>
          </tr>
          <tr>
            <th scope="row">Who holds power &amp; what the threat is</th>
            <td>${escapeHtml(leftWork.threatType)}</td>
            <td>${escapeHtml(rightWork.threatType)}</td>
          </tr>
          <tr>
            <th scope="row">Role of tech, science, or magic</th>
            <td>${escapeHtml(leftWork.techRole)}</td>
            <td>${escapeHtml(rightWork.techRole)}</td>
          </tr>
          <tr>
            <th scope="row">Who pays the cost</th>
            <td>${escapeHtml(leftWork.vulnerableImpact)}</td>
            <td>${escapeHtml(rightWork.vulnerableImpact)}</td>
          </tr>
          <tr>
            <th scope="row">How people survive or push back</th>
            <td>${escapeHtml(leftWork.survivalMode)}</td>
            <td>${escapeHtml(rightWork.survivalMode)}</td>
          </tr>
          <tr>
            <th scope="row">Page-cited evidence</th>
            <td><strong>(${escapeHtml(leftWork.pageCite)})</strong> ${escapeHtml(leftWork.evidence)}</td>
            <td><strong>(${escapeHtml(rightWork.pageCite)})</strong> ${escapeHtml(rightWork.evidence)}</td>
          </tr>
        </tbody>
      </table>
    `;

    presetsEl.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = DATA.presetPairings[Number(btn.getAttribute("data-preset"))];
        state.compLeft = p.left;
        state.compRight = p.right;
        state.compSynthesis = p.synthesis;
        renderWorksGrid();
        renderComparator();
      });
    });
  }

  /* 6. Module 1–4 Syllabus Progression Map */
  function renderModuleMatrix() {
    const matrixEl = document.getElementById("module-matrix");
    const moduleMeta = [
      { m: 1, title: "Module 1", sub: "Industrialization, colonialism, and alien arrival" },
      { m: 2, title: "Module 2", sub: "Afrofuturism, oil extraction, and urban futures" },
      { m: 3, title: "Module 3", sub: "Africanfuturism and indigenous knowledge" },
      { m: 4, title: "Module 4", sub: "Transnationalism and engineered language" }
    ];

    matrixEl.innerHTML = moduleMeta
      .map((mod) => {
        const items = DATA.works.filter((w) => w.module === mod.m);
        const theoryItems =
          mod.m === 1
            ? ["John Rieder (2005, p. 374)"]
            : mod.m === 3
            ? ["Jenna Hanchey (2024)"]
            : mod.m === 4
            ? ["Felwine Sarr, Afrotopia (p. 81)", "J. Griffith Rollefson (p. 98)"]
            : [];

        return `
          <div class="module-col">
            <h3>${escapeHtml(mod.title)}</h3>
            <span class="mod-sub">${escapeHtml(mod.sub)}</span>
            ${items
              .map(
                (w) => `
              <button class="module-item-btn" style="--item-color: ${
                accentByPathway[w.pathways[0]] || "var(--accent-primary)"
              }" data-open-modal="${w.id}" type="button">
                <strong>${escapeHtml(w.title)}</strong>
                <small>${escapeHtml(w.author)} · ${escapeHtml(w.pageCite)}</small>
              </button>
            `
              )
              .join("")}
            ${theoryItems
              .map((th) => `<div class="theory-note-tag">Theory: ${escapeHtml(th)}</div>`)
              .join("")}
          </div>
        `;
      })
      .join("");

    matrixEl.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal"), btn));
    });
  }

  /* 7. MLA Works Cited */
  function renderWorksCited() {
    const listEl = document.getElementById("bib-list");
    const items = DATA.worksCited.filter((item) => state.bibFilter === "all" || item.type === state.bibFilter);

    listEl.innerHTML = items
      .map(
        (item, idx) => `
        <div class="bib-entry">
          <div class="bib-text">${escapeHtml(item.cite)}</div>
          <button class="copy-cite-btn" data-copy-idx="${idx}" type="button">Copy MLA</button>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = items[Number(btn.getAttribute("data-copy-idx"))];
        if (navigator.clipboard && entry) {
          navigator.clipboard.writeText(entry.cite);
          const prev = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = prev;
          }, 1400);
        }
      });
    });
  }

  /* 8. Accessible Close-Reading Modal with GOV.UK <dl> Summary List */
  function openWorkModal(workId, triggerEl) {
    const w = DATA.works.find((x) => x.id === workId);
    if (!w) return;
    state.lastFocusedEl = triggerEl || document.activeElement;

    const modal = document.getElementById("work-modal");
    const body = document.getElementById("modal-body");

    body.innerHTML = `
      <span class="eyebrow">Module ${w.module} · ${escapeHtml(w.medium)} · ${escapeHtml(w.pageCite)}</span>
      <h2 id="modal-work-title" style="font-family: var(--font-serif); margin: 0 0 0.2rem; font-size: 1.55rem;">
        ${escapeHtml(w.title)} (${w.year})
      </h2>
      <p style="color: var(--accent-primary); font-weight: 600; margin-bottom: 1rem;">
        ${escapeHtml(w.author)} · ${escapeHtml(w.pathways.map((p) => pathwayShort[p]).join(" & "))}
      </p>

      <dl class="summary-list">
        <div class="summary-row">
          <dt>What happens</dt>
          <dd>${escapeHtml(w.summary)}</dd>
        </div>
        <div class="summary-row">
          <dt>Key page evidence</dt>
          <dd><strong>(${escapeHtml(w.pageCite)})</strong> ${escapeHtml(w.evidence)}</dd>
        </div>
        <div class="summary-row">
          <dt>Who holds power</dt>
          <dd>${escapeHtml(w.threatType)}</dd>
        </div>
        <div class="summary-row">
          <dt>Tech or magic</dt>
          <dd>${escapeHtml(w.techRole)}</dd>
        </div>
        <div class="summary-row">
          <dt>Who pays the cost</dt>
          <dd>${escapeHtml(w.vulnerableImpact)}</dd>
        </div>
        <div class="summary-row">
          <dt>How people survive</dt>
          <dd>${escapeHtml(w.survivalMode)}</dd>
        </div>
      </dl>

      <div style="display:flex; flex-wrap:wrap; gap: 0.6rem; margin-top: 1.35rem;">
        <button class="card-btn" id="modal-load-left" type="button">Compare in Side A</button>
        <button class="card-btn" id="modal-load-right" type="button">Compare in Side B</button>
      </div>
    `;

    document.getElementById("modal-load-left").addEventListener("click", () => {
      closeModal();
      setComparisonWork("left", w.id, true);
    });

    document.getElementById("modal-load-right").addEventListener("click", () => {
      closeModal();
      setComparisonWork("right", w.id, true);
    });

    modal.classList.add("open");
    document.getElementById("modal-close-btn").focus();
  }

  function closeModal() {
    const modal = document.getElementById("work-modal");
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  /* 9. Active Navigation Scroll-Spy ("You Are Here" per Steve Krug) */
  function initScrollSpy() {
    const sections = ["pathways", "theory", "comparator", "modules", "bibliography"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              if (link.getAttribute("href") === `#${id}`) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* Wire Global Controls */
  function initEvents() {
    document.querySelectorAll("[data-pw-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pathwayFilter = btn.getAttribute("data-pw-chip");
        syncFilterChips();
        renderPathwayBanners();
        renderWorksGrid();
      });
    });

    document.querySelectorAll("[data-mod-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.moduleFilter = btn.getAttribute("data-mod-chip");
        syncFilterChips();
        renderWorksGrid();
      });
    });

    const searchEl = document.getElementById("work-search");
    searchEl.addEventListener("input", () => {
      state.searchQuery = searchEl.value;
      renderWorksGrid();
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.pathwayFilter = "all";
      state.moduleFilter = "all";
      state.searchQuery = "";
      searchEl.value = "";
      syncFilterChips();
      renderPathwayBanners();
      renderWorksGrid();
    });

    document.getElementById("comp-select-left").addEventListener("change", (e) => {
      setComparisonWork("left", e.target.value, false);
    });

    document.getElementById("comp-select-right").addEventListener("change", (e) => {
      setComparisonWork("right", e.target.value, false);
    });

    document.getElementById("swap-comp-btn").addEventListener("click", () => {
      const tmp = state.compLeft;
      state.compLeft = state.compRight;
      state.compRight = tmp;
      state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
      renderWorksGrid();
      renderComparator();
    });

    document.querySelectorAll("[data-bib-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bibFilter = btn.getAttribute("data-bib-chip");
        document.querySelectorAll("[data-bib-chip]").forEach((b) => {
          const active = b.getAttribute("data-bib-chip") === state.bibFilter;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderWorksCited();
      });
    });

    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("work-modal").addEventListener("click", (e) => {
      if (e.target.id === "work-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderResearchArc();
    renderPathwayBanners();
    renderTheorySection();
    renderWorksGrid();
    renderComparator();
    renderModuleMatrix();
    renderWorksCited();
    initEvents();
    initScrollSpy();
  });
})();
