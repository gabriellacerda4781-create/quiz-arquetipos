/**
 * relatorio.js
 * -----------------------------------------------------------------------
 * Página de entrega pós-compra. Descobre qual arquétipo a pessoa tirou
 * (1º pela URL, 2º pelo localStorage) e libera o conteúdo completo
 * correspondente. Sem backend: todo o conteúdo já vive em config.js.
 *
 * Configure no painel da Kiwify a "URL de redirecionamento após a compra"
 * apontando para esta página (ver QUIZ_CONFIG.delivery em config.js).
 * -----------------------------------------------------------------------
 */

(() => {
  "use strict";

  function getProfileFromUrl() {
    const param = QUIZ_CONFIG.delivery.profileQueryParam;
    const value = new URLSearchParams(window.location.search).get(param);
    return value && QUIZ_CONFIG.profiles[value] ? value : null;
  }

  function getProfileFromStorage() {
    try {
      const raw = localStorage.getItem(QUIZ_CONFIG.delivery.resultStorageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const key = parsed && parsed.profile;
      return key && QUIZ_CONFIG.profiles[key] ? key : null;
    } catch (e) {
      return null;
    }
  }

  function renderReport(profileKey) {
    const profile = QUIZ_CONFIG.profiles[profileKey];

    document.title = `Seu arquétipo: ${profile.name} | Teste de Arquétipos`;
    document.getElementById("report-profile-name").textContent = profile.name;
    document.getElementById("report-profile-teaser").textContent = profile.teaser;

    const sectionsEl = document.getElementById("report-sections");
    sectionsEl.innerHTML = "";
    QUIZ_CONFIG.lockedInsights.forEach((insight) => {
      const text = profile.fullReport && profile.fullReport[insight.key];
      if (!text) return;
      const section = document.createElement("div");
      section.className = "report-section";
      section.innerHTML = `<h3>${insight.label}</h3><p>${text}</p>`;
      sectionsEl.appendChild(section);
    });

    document.getElementById("report-support-text").textContent = QUIZ_CONFIG.trust.aboutText;
    const contactEls = [
      document.getElementById("report-contact-email"),
      document.getElementById("fallback-contact-email"),
    ];
    contactEls.forEach((el) => {
      if (!el) return;
      el.textContent = QUIZ_CONFIG.trust.contactEmail;
      el.href = "mailto:" + QUIZ_CONFIG.trust.contactEmail;
    });

    document.getElementById("report-content").hidden = false;
  }

  function renderFallback() {
    const el = document.getElementById("fallback-contact-email");
    el.textContent = QUIZ_CONFIG.trust.contactEmail;
    el.href = "mailto:" + QUIZ_CONFIG.trust.contactEmail;
    document.getElementById("report-fallback").hidden = false;
  }

  function init() {
    const profileKey = getProfileFromUrl() || getProfileFromStorage();
    if (profileKey) {
      renderReport(profileKey);
    } else {
      renderFallback();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
