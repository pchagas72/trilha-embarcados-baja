// Lógica da página de Grade Curricular (grade.html)

(function () {
  const data = window.TRILHA_DATA;
  const storage = window.TrilhaStorage;

  if (!data || !storage) return;

  const params = new URLSearchParams(window.location.search);
  const initialPhase = params.get("fase") || "all";

  let currentPhase = data.fases.some((f) => f.id === initialPhase) ? initialPhase : "all";
  let currentSearch = "";
  let currentView = "table"; // "table" | "cards"

  const filterContainer = document.getElementById("phase-filters");
  const searchInput = document.getElementById("grade-search");
  const contentContainer = document.getElementById("grade-content");
  const viewButtons = document.querySelectorAll("[data-view]");
  const resetBtn = document.getElementById("reset-progress-btn");

  function getPhaseById(faseId) {
    return data.fases.find((f) => f.id === faseId);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFilteredModules() {
    const q = currentSearch.trim().toLowerCase();
    return data.modulos.filter((mod) => {
      if (currentPhase !== "all" && mod.faseId !== currentPhase) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        mod.numero,
        mod.titulo,
        mod.teoria.descricao,
        ...mod.teoria.topicos,
        mod.pratica.descricao,
        mod.testeFinal.descricao,
        ...mod.referenciasCodigo
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderProgressHeader() {
    const summary = storage.getSummary(data.modulos);
    const pctEl = document.getElementById("grade-progress-percent");
    const countEl = document.getElementById("grade-progress-count");
    const fillEl = document.getElementById("grade-progress-fill");

    if (pctEl) pctEl.textContent = `${summary.percent}%`;
    if (countEl) countEl.textContent = `${summary.completedSteps}/${summary.totalSteps} etapas`;
    if (fillEl) fillEl.style.width = `${summary.percent}%`;
  }

  function renderFilterPills() {
    if (!filterContainer) return;

    const pills = [
      { id: "all", label: "Todas" },
      ...data.fases.map((f) => ({ id: f.id, label: f.sigla }))
    ];

    filterContainer.innerHTML = pills
      .map(
        (pill) => `
        <button
          type="button"
          class="pill-btn ${currentPhase === pill.id ? "active" : ""}"
          data-phase="${pill.id}"
        >
          ${escapeHtml(pill.label)}
        </button>
      `
      )
      .join("");

    filterContainer.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPhase = btn.dataset.phase;
        const url = new URL(window.location.href);
        if (currentPhase === "all") {
          url.searchParams.delete("fase");
        } else {
          url.searchParams.set("fase", currentPhase);
        }
        window.history.replaceState({}, "", url);
        renderFilterPills();
        renderContent();
      });
    });
  }

  function renderCheckbox(modId, stepKey, label, checked) {
    return `
      <label class="check-item ${checked ? "checked" : ""}">
        <input
          type="checkbox"
          data-mod="${modId}"
          data-step="${stepKey}"
          ${checked ? "checked" : ""}
        />
        <span>${label}</span>
      </label>
    `;
  }

  function renderPlaylists(playlists) {
    if (!playlists || playlists.length === 0) {
      return `<span class="playlist-pending">Playlist pendente</span>`;
    }

    return playlists
      .map(
        (pl) => `
        <a class="playlist-link" href="${escapeHtml(pl.url)}" target="_blank" rel="noopener noreferrer">
          ▶ ${escapeHtml(pl.titulo)}
        </a>
      `
      )
      .join("");
  }

  function renderTableView(modulos) {
    let lastPhaseId = null;
    const rows = [];

    for (const mod of modulos) {
      if (mod.faseId !== lastPhaseId) {
        lastPhaseId = mod.faseId;
        const fase = getPhaseById(mod.faseId);
        if (fase) {
          rows.push(`
            <tr class="phase-row">
              <td colspan="3">${escapeHtml(fase.sigla)} · ${escapeHtml(fase.titulo)}</td>
            </tr>
          `);
        }
      }

      const prog = storage.getModuleProgress(mod.id);
      rows.push(`
        <tr>
          <td style="width: 36%;">
            <div class="mod-title">
              <span class="mod-num">${escapeHtml(mod.numero)}</span>${escapeHtml(mod.titulo)}
            </div>
            <p class="cell-desc">${escapeHtml(mod.teoria.descricao)}</p>
            <div class="cell-actions">
              ${renderCheckbox(mod.id, "teoria", "Concluído", prog.teoria)}
              ${renderPlaylists(mod.playlists)}
            </div>
          </td>
          <td style="width: 32%;">
            <p class="cell-desc">${escapeHtml(mod.pratica.descricao)}</p>
            <div class="cell-actions">
              ${renderCheckbox(mod.id, "pratica", "Concluído", prog.pratica)}
            </div>
          </td>
          <td style="width: 32%;">
            <p class="cell-desc">${escapeHtml(mod.testeFinal.descricao)}</p>
            <div class="cell-actions">
              ${renderCheckbox(mod.id, "testeFinal", "Concluído", prog.testeFinal)}
            </div>
          </td>
        </tr>
      `);
    }

    return `
      <div class="table-wrap">
        <table class="grade-table">
          <thead>
            <tr>
              <th>Teoria</th>
              <th>Prática</th>
              <th>Avaliação Final</th>
            </tr>
          </thead>
          <tbody>
            ${rows.join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCardsView(modulos) {
    const cards = modulos
      .map((mod) => {
        const fase = getPhaseById(mod.faseId);
        const prog = storage.getModuleProgress(mod.id);

        return `
          <article class="module-card">
            <div class="module-card-head">
              <div>
                <span class="module-phase-caption">${escapeHtml(fase ? `${fase.sigla} · ${fase.titulo}` : "")}</span>
                <h2><span class="mod-num">${escapeHtml(mod.numero)}</span>${escapeHtml(mod.titulo)}</h2>
              </div>
              <div class="cell-actions">
                ${renderPlaylists(mod.playlists)}
              </div>
            </div>

            <div class="module-grid">
              <div class="module-col">
                <div>
                  <span class="col-label">Teoria</span>
                  <p class="cell-desc" style="margin-bottom:0.4rem;">${escapeHtml(mod.teoria.descricao)}</p>
                  <ul class="topic-list">
                    ${mod.teoria.topicos.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
                  </ul>
                </div>
                <div>
                  ${renderCheckbox(mod.id, "teoria", "Teoria concluída", prog.teoria)}
                </div>
              </div>

              <div class="module-col">
                <div>
                  <span class="col-label">Prática</span>
                  <p class="cell-desc" style="margin-bottom:0;">${escapeHtml(mod.pratica.descricao)}</p>
                </div>
                <div>
                  ${renderCheckbox(mod.id, "pratica", "Prática concluída", prog.pratica)}
                </div>
              </div>

              <div class="module-col">
                <div>
                  <span class="col-label">Avaliação Final</span>
                  <p class="cell-desc" style="margin-bottom:0;">${escapeHtml(mod.testeFinal.descricao)}</p>
                </div>
                <div>
                  ${renderCheckbox(mod.id, "testeFinal", "Avaliação concluída", prog.testeFinal)}
                </div>
              </div>
            </div>

            <div class="module-refs">
              <span>Referência:</span>
              ${mod.referenciasCodigo.map((ref) => `<code>${escapeHtml(ref)}</code>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");

    return `<div class="cards-stack">${cards}</div>`;
  }

  function bindCheckboxes() {
    if (!contentContainer) return;

    contentContainer.querySelectorAll('input[type="checkbox"][data-mod]').forEach((input) => {
      input.addEventListener("change", () => {
        const modId = input.dataset.mod;
        const stepKey = input.dataset.step;
        storage.setStep(modId, stepKey, input.checked);

        const label = input.closest(".check-item");
        if (label) {
          label.classList.toggle("checked", input.checked);
        }
        renderProgressHeader();
      });
    });
  }

  function renderContent() {
    if (!contentContainer) return;

    const filtered = getFilteredModules();
    if (filtered.length === 0) {
      contentContainer.innerHTML = `<div class="empty-state">Nenhum módulo encontrado.</div>`;
      return;
    }

    contentContainer.innerHTML =
      currentView === "table" ? renderTableView(filtered) : renderCardsView(filtered);

    bindCheckboxes();
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderContent();
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.view;
      viewButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderContent();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (window.confirm("Zerar todo o progresso marcado na grade?")) {
        storage.resetAll();
        renderProgressHeader();
        renderContent();
      }
    });
  }

  renderProgressHeader();
  renderFilterPills();
  renderContent();
})();
