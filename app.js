/* Interactive Controller — SLC 105 Final Project (Option B)
   Author: Ender Goodman */

(function () {
  const DATA = window.SLC105_DATA;

  const state = {
    hypStage: "initial",
    pathwayFilter: "all",
    moduleFilter: "all",
    searchQuery: "",
    activeTheory: "rieder",
    compLeft: "day-they-came",
    compRight: "moom",
    compSynthesis: DATA.presetPairings[0].synthesis,
    bibFilter: "all"
  };

  const pathwayLabels = {
    p1: "Pathway 1 · Borders & Extraction",
    p2: "Pathway 2 · Surveillance & Internal Power",
    p3: "Pathway 3 · Solidarity, Memory & Refusal"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Hypothesis Evolution Tabs */
  function renderHypothesis() {
    const tabsEl = document.getElementById("hyp-tabs");
    const contentEl = document.getElementById("hyp-content");
    const active = DATA.hypothesisStages.find((s) => s.id === state.hypStage) || DATA.hypothesisStages[0];

    tabsEl.innerHTML = DATA.hypothesisStages
      .map(
        (s) =>
          `<button class="hyp-tab ${s.id === active.id ? "active" : ""}" data-hyp="${s.id}" type="button">${escapeHtml(
            s.tabLabel
          )}</button>`
      )
      .join("");

    contentEl.innerHTML = `
      <h3 class="hyp-stage-title">${escapeHtml(active.title)}</h3>
      <p class="hyp-stage-body">${escapeHtml(active.body)}</p>
      <div class="hyp-metrics">
        ${active.metrics
          .map(
            (m) => `
          <div class="metric-chip">
            <span class="metric-num">${escapeHtml(m.num)}</span>
            <span class="metric-lbl">${escapeHtml(m.lbl)}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    tabsEl.querySelectorAll("[data-hyp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.hypStage = btn.getAttribute("data-hyp");
        renderHypothesis();
      });
    });
  }

  /* 2. Pathway Overview Banners */
  function renderPathwayBanners() {
    const container = document.getElementById("pathway-banners");
    container.innerHTML = DATA.pathways
      .map((pw) => {
        const count = DATA.works.filter((w) => w.pathways.includes(pw.id)).length;
        const isActive = state.pathwayFilter === pw.id;
        return `
          <button class="pathway-banner ${isActive ? "active" : ""}" style="--banner-color: ${pw.color}" data-pw="${pw.id}" type="button">
            <span class="pw-tag">${escapeHtml(pw.number)} · ${escapeHtml(pw.modules)}</span>
            <h3>${escapeHtml(pw.title)}</h3>
            <p>${escapeHtml(pw.summary)}</p>
            <span class="pw-count">${count} course works → Click to filter</span>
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
      b.classList.toggle("active", b.getAttribute("data-pw-chip") === state.pathwayFilter);
    });
    document.querySelectorAll("[data-mod-chip]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-mod-chip") === String(state.moduleFilter));
    });
  }

  /* 3. Works Grid */
  function renderWorksGrid() {
    const grid = document.getElementById("works-grid");
    const countEl = document.getElementById("works-count");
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

    countEl.textContent = `Showing ${filtered.length} of ${DATA.works.length} primary works (Modules 1–4)`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="select-box" style="grid-column: 1 / -1;">No works matched your current filter. Click <strong>All Pathways</strong> or clear the search box to reset.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((w) => {
        const badges = w.pathways
          .map(
            (pid) =>
              `<span class="badge-pathway badge-${pid}">${escapeHtml(
                pid === "p1" ? "Pathway 1" : pid === "p2" ? "Pathway 2" : "Pathway 3"
              )}</span>`
          )
          .join(" ");
        const isHighlighted = highlightedIds.has(w.id);

        return `
          <article class="work-card ${isHighlighted ? "theory-highlighted" : ""}">
            <div>
              <div class="card-meta-top">
                <div>${badges}</div>
                <span class="badge-module">Module ${w.module} · ${escapeHtml(w.medium)}</span>
              </div>
              <h3>${escapeHtml(w.title)}</h3>
              <p class="work-author">${escapeHtml(w.author)} (${w.year})</p>
              <p class="work-summary">${escapeHtml(w.summary)}</p>
              <div class="work-citation-pill">
                <strong>Key Evidence (${escapeHtml(w.pageCite)}):</strong> ${escapeHtml(w.evidence)}
              </div>
            </div>
            <div class="card-footer">
              <button class="link-btn" data-open-modal="${w.id}" type="button">Close Reading</button>
              <button class="link-btn" data-send-compare="${w.id}" type="button">Load in Comparator</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal")));
    });

    grid.querySelectorAll("[data-send-compare]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-send-compare");
        if (state.compLeft !== id) {
          state.compRight = state.compLeft;
          state.compLeft = id;
        }
        state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
        renderComparator();
        document.getElementById("comparator").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* 4. Theoretical Lenses */
  function renderTheorySection() {
    const cardsEl = document.getElementById("theory-cards");
    const detailEl = document.getElementById("theory-detail");
    const active = DATA.theorists.find((t) => t.id === state.activeTheory) || DATA.theorists[0];

    cardsEl.innerHTML = DATA.theorists
      .map(
        (t) => `
        <button class="theory-card ${t.id === active.id ? "active" : ""}" data-theory="${t.id}" type="button">
          <span class="th-cite">${escapeHtml(t.citation)}</span>
          <h3>${escapeHtml(t.name)} — ${escapeHtml(t.concept)}</h3>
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
          <span class="eyebrow">Active Theoretical Lens · ${escapeHtml(active.citation)}</span>
          <h3 style="font-family: var(--font-serif); margin: 0 0 0.55rem; font-size: 1.3rem;">${escapeHtml(
            active.name
          )}: ${escapeHtml(active.concept)}</h3>
          <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">${escapeHtml(active.fullAnalysis)}</p>
        </div>
        <div>
          <span class="filter-label" style="display:block; margin-bottom:0.45rem;">Primary Works Illuminated by ${escapeHtml(
            active.name
          )} (also highlighted in gold above):</span>
          <div class="theory-linked-pills">${linkedButtons}</div>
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
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal")));
    });
  }

  /* 5. Side-by-Side Comparator */
  function buildDynamicSynthesis(leftId, rightId) {
    const preset = DATA.presetPairings.find(
      (p) => (p.left === leftId && p.right === rightId) || (p.left === rightId && p.right === leftId)
    );
    if (preset) return preset.synthesis;

    const a = DATA.works.find((w) => w.id === leftId);
    const b = DATA.works.find((w) => w.id === rightId);
    if (!a || !b) return "";

    return `Comparing ${a.title} (Module ${a.module}) alongside ${b.title} (Module ${b.module}) highlights how power operates across scales: while ${a.author} focuses on ${a.threatType.toLowerCase()}, ${b.author} examines ${b.threatType.toLowerCase()} Together, they reinforce that survival relies on ${b.survivalMode.toLowerCase()}`;
  }

  function renderComparator() {
    const presetsEl = document.getElementById("preset-pairings");
    const leftSel = document.getElementById("comp-select-left");
    const rightSel = document.getElementById("comp-select-right");
    const tableEl = document.getElementById("comparison-table");
    const synthEl = document.getElementById("comparison-synthesis");

    presetsEl.innerHTML = DATA.presetPairings
      .map((p, idx) => {
        const isCurrent =
          (p.left === state.compLeft && p.right === state.compRight) ||
          (p.left === state.compRight && p.right === state.compLeft);
        return `<button class="chip-btn ${isCurrent ? "active" : ""}" data-preset="${idx}" type="button">${escapeHtml(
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
            )} — ${escapeHtml(w.author)}</option>`
        )
        .join("");

    leftSel.innerHTML = optionsHtml(state.compLeft);
    rightSel.innerHTML = optionsHtml(state.compRight);

    const leftWork = DATA.works.find((w) => w.id === state.compLeft) || DATA.works[0];
    const rightWork = DATA.works.find((w) => w.id === state.compRight) || DATA.works[1];

    const rows = [
      {
        dim: "Work & Pathway",
        l: `<strong>${escapeHtml(leftWork.title)}</strong> (${leftWork.year})<br><span style="color:var(--accent-gold)">${escapeHtml(
          leftWork.author
        )} · Module ${leftWork.module} (${escapeHtml(leftWork.medium)})</span><br><small>${leftWork.pathways
          .map((p) => pathwayLabels[p])
          .join(" + ")}</small>`,
        r: `<strong>${escapeHtml(rightWork.title)}</strong> (${rightWork.year})<br><span style="color:var(--accent-gold)">${escapeHtml(
          rightWork.author
        )} · Module ${rightWork.module} (${escapeHtml(rightWork.medium)})</span><br><small>${rightWork.pathways
          .map((p) => pathwayLabels[p])
          .join(" + ")}</small>`
      },
      {
        dim: "Structure of Power / Threat",
        l: escapeHtml(leftWork.threatType),
        r: escapeHtml(rightWork.threatType)
      },
      {
        dim: "Science, Tech & Speculative Device",
        l: escapeHtml(leftWork.techRole),
        r: escapeHtml(rightWork.techRole)
      },
      {
        dim: "Impact on the Vulnerable",
        l: escapeHtml(leftWork.vulnerableImpact),
        r: escapeHtml(rightWork.vulnerableImpact)
      },
      {
        dim: "Mode of Survival & Refusal",
        l: escapeHtml(leftWork.survivalMode),
        r: escapeHtml(rightWork.survivalMode)
      },
      {
        dim: "Close-Reading Evidence",
        l: `<em>(${escapeHtml(leftWork.pageCite)})</em> — ${escapeHtml(leftWork.evidence)}`,
        r: `<em>(${escapeHtml(rightWork.pageCite)})</em> — ${escapeHtml(rightWork.evidence)}`
      }
    ];

    tableEl.innerHTML = rows
      .map(
        (row, idx) => `
        <div class="comp-row ${idx === 0 ? "comp-row-header" : ""}">
          <div class="comp-dim">${row.dim}</div>
          <div class="comp-cell">${row.l}</div>
          <div class="comp-cell">${row.r}</div>
        </div>
      `
      )
      .join("");

    synthEl.innerHTML = `<strong>Comparative Takeaway:</strong> ${escapeHtml(
      state.compSynthesis || buildDynamicSynthesis(leftWork.id, rightWork.id)
    )}`;

    presetsEl.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = DATA.presetPairings[Number(btn.getAttribute("data-preset"))];
        state.compLeft = p.left;
        state.compRight = p.right;
        state.compSynthesis = p.synthesis;
        renderComparator();
      });
    });
  }

  /* 6. Module 1–4 Progression Matrix */
  function renderModuleMatrix() {
    const matrixEl = document.getElementById("module-matrix");
    const moduleMeta = [
      { m: 1, title: "Module 1", sub: "Industrialization, Colonialism & Alien Arrival" },
      { m: 2, title: "Module 2", sub: "Afrofuturism, Ecology & Urban Futures" },
      { m: 3, title: "Module 3", sub: "Africanfuturism & Indigenous Knowledge" },
      { m: 4, title: "Module 4", sub: "Speculative Fictions & Transnationalism" }
    ];

    const colorMap = { p1: "#d96b43", p2: "#e0a94f", p3: "#3ca3a0" };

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
                colorMap[w.pathways[0]] || "#e0a94f"
              }" data-open-modal="${w.id}" type="button">
                <strong>${escapeHtml(w.title)}</strong>
                <small>${escapeHtml(w.author)} · ${escapeHtml(w.pageCite)}</small>
              </button>
            `
              )
              .join("")}
            ${theoryItems
              .map(
                (th) => `
              <div style="padding: 0.48rem 0.65rem; border: 1px dashed var(--border-strong); border-radius: 6px; font-size: 0.77rem; color: var(--accent-gold); margin-top: 0.45rem;">
                Theory Anchor: ${escapeHtml(th)}
              </div>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("");

    matrixEl.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.getAttribute("data-open-modal")));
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

  /* 8. Close-Reading Modal */
  function openWorkModal(workId) {
    const w = DATA.works.find((x) => x.id === workId);
    if (!w) return;
    const modal = document.getElementById("work-modal");
    const body = document.getElementById("modal-body");

    body.innerHTML = `
      <span class="eyebrow">Module ${w.module} · ${escapeHtml(w.medium)} · ${escapeHtml(w.pageCite)}</span>
      <h2 style="font-family: var(--font-serif); margin: 0 0 0.25rem;">${escapeHtml(w.title)} (${w.year})</h2>
      <p style="margin: 0 0 1rem; color: var(--accent-gold); font-weight: 600;">${escapeHtml(w.author)} · ${w.pathways
      .map((p) => pathwayLabels[p])
      .join(" & ")}</p>

      <span class="modal-section-label">Core Narrative & Premise</span>
      <p style="margin:0; color:var(--text-secondary);">${escapeHtml(w.summary)}</p>

      <span class="modal-section-label">Textual Evidence & Page Reference</span>
      <p style="margin:0; color:var(--text-primary);">${escapeHtml(w.evidence)}</p>

      <span class="modal-section-label">Structure of Power & Threat</span>
      <p style="margin:0; color:var(--text-secondary);">${escapeHtml(w.threatType)}</p>

      <span class="modal-section-label">Role of Technology / Speculative Form</span>
      <p style="margin:0; color:var(--text-secondary);">${escapeHtml(w.techRole)}</p>

      <span class="modal-section-label">Survival, Memory & Refusal</span>
      <p style="margin:0; color:var(--text-secondary);">${escapeHtml(w.survivalMode)}</p>
    `;

    modal.classList.add("open");
  }

  function closeModal() {
    document.getElementById("work-modal").classList.remove("open");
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

    document.getElementById("comp-select-left").addEventListener("change", (e) => {
      state.compLeft = e.target.value;
      state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
      renderComparator();
    });

    document.getElementById("comp-select-right").addEventListener("change", (e) => {
      state.compRight = e.target.value;
      state.compSynthesis = buildDynamicSynthesis(state.compLeft, state.compRight);
      renderComparator();
    });

    document.querySelectorAll("[data-bib-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bibFilter = btn.getAttribute("data-bib-chip");
        document.querySelectorAll("[data-bib-chip]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-bib-chip") === state.bibFilter);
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
    renderHypothesis();
    renderPathwayBanners();
    renderTheorySection();
    renderWorksGrid();
    renderComparator();
    renderModuleMatrix();
    renderWorksCited();
    initEvents();
  });
})();
