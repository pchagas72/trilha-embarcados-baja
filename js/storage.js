// Persistência do progresso da trilha em localStorage

window.TrilhaStorage = (function () {
  const STORAGE_KEY = "mangue-baja-trilha-v1";

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignora erro de quota/privacidade
    }
  }

  function getModuleProgress(moduleId) {
    const state = load();
    return state[moduleId] || { teoria: false, pratica: false, testeFinal: false };
  }

  function setStep(moduleId, stepKey, value) {
    const state = load();
    if (!state[moduleId]) {
      state[moduleId] = { teoria: false, pratica: false, testeFinal: false };
    }
    state[moduleId][stepKey] = Boolean(value);
    save(state);
    return state;
  }

  function resetAll() {
    save({});
  }

  function getSummary(modulos) {
    const state = load();
    let teoriaDone = 0;
    let praticaDone = 0;
    let testeDone = 0;

    for (const mod of modulos) {
      const p = state[mod.id] || {};
      if (p.teoria) teoriaDone++;
      if (p.pratica) praticaDone++;
      if (p.testeFinal) testeDone++;
    }

    const totalSteps = modulos.length * 3;
    const completedSteps = teoriaDone + praticaDone + testeDone;
    const percent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

    return {
      totalModules: modulos.length,
      totalSteps,
      completedSteps,
      percent,
      teoriaDone,
      praticaDone,
      testeDone
    };
  }

  function isModuleComplete(moduleId) {
    const p = getModuleProgress(moduleId);
    return Boolean(p.teoria && p.pratica && p.testeFinal);
  }

  return {
    load,
    getModuleProgress,
    setStep,
    resetAll,
    getSummary,
    isModuleComplete
  };
})();
