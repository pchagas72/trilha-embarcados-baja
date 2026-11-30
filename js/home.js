// Lógica da página inicial (index.html)

(function () {
  const data = window.TRILHA_DATA;
  const storage = window.TrilhaStorage;

  if (!data || !storage) return;

  function renderProgress() {
    const summary = storage.getSummary(data.modulos);
    const pctEl = document.getElementById("home-progress-percent");
    const fillEl = document.getElementById("home-progress-fill");
    const teoriaEl = document.getElementById("stat-teoria");
    const praticaEl = document.getElementById("stat-pratica");
    const testeEl = document.getElementById("stat-teste");

    if (pctEl) pctEl.textContent = `${summary.percent}%`;
    if (fillEl) fillEl.style.width = `${summary.percent}%`;
    if (teoriaEl) teoriaEl.textContent = `Teoria ${summary.teoriaDone}/${summary.totalModules}`;
    if (praticaEl) praticaEl.textContent = `Prática ${summary.praticaDone}/${summary.totalModules}`;
    if (testeEl) testeEl.textContent = `Avaliação ${summary.testeDone}/${summary.totalModules}`;
  }

  function renderPhases() {
    const container = document.getElementById("phases-list");
    if (!container) return;

    container.innerHTML = data.fases
      .map((fase) => {
        const mods = data.modulos.filter((m) => m.faseId === fase.id);
        const phaseSummary = storage.getSummary(mods);

        const listItems = mods
          .map((m) => {
            const done = storage.isModuleComplete(m.id);
            return `<li class="${done ? "done" : ""}">${m.numero}. ${m.titulo}</li>`;
          })
          .join("");

        return `
          <a class="phase-item" href="grade.html?fase=${encodeURIComponent(fase.id)}">
            <div class="phase-item-top">
              <span class="phase-code">${fase.sigla}</span>
              <span class="phase-count">${phaseSummary.completedSteps}/${phaseSummary.totalSteps} etapas</span>
            </div>
            <h3>${fase.titulo}</h3>
            <p>${fase.descricao}</p>
            <ul class="phase-modules">
              ${listItems}
            </ul>
          </a>
        `;
      })
      .join("");
  }

  renderProgress();
  renderPhases();
})();
