/**
 * app.js
 * -----------------------------------------------------------------------
 * Lógica do funil: landing -> quiz -> análise -> resultado -> oferta.
 * Sem dependências externas. Todo o conteúdo editável vive em config.js.
 * -----------------------------------------------------------------------
 */

(() => {
  "use strict";

  const STORAGE_KEY = "quizArquetipos.progress.v1";
  const RESULT_STORAGE_KEY = QUIZ_CONFIG.delivery.resultStorageKey;
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const DEFAULT_RESULT_KICKER = "Seu resultado está pronto";

  const els = {
    app: document.getElementById("app"),
    screens: {
      landing: document.getElementById("screen-landing"),
      quiz: document.getElementById("screen-quiz"),
      analyzing: document.getElementById("screen-analyzing"),
      result: document.getElementById("screen-result"),
    },
    startBtn: document.getElementById("start-quiz-btn"),
    progressBar: document.getElementById("progress-bar-fill"),
    progressLabel: document.getElementById("progress-label"),
    messageOverlay: document.getElementById("message-overlay"),
    messageOverlayText: document.getElementById("message-overlay-text"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
    analyzingStep: document.getElementById("analyzing-step"),
    resultKicker: document.getElementById("result-kicker"),
    resultProfileName: document.getElementById("result-profile-name"),
    resultProfileTeaser: document.getElementById("result-profile-teaser"),
    lockedGrid: document.getElementById("locked-grid"),
    checkoutBtn: document.getElementById("checkout-btn"),
    stickyCta: document.getElementById("sticky-cta"),
    stickyCtaBtn: document.getElementById("sticky-cta-btn"),
    stickyCtaPrice: document.getElementById("sticky-cta-price"),
  };

  /** @type {{currentIndex: number, answers: Array<{questionIndex:number, profile:string}>}} */
  let state = { currentIndex: 0, answers: [] };

  // -----------------------------------------------------------------
  // Persistência (localStorage) — só guarda índice/respostas, nada
  // de dados pessoais.
  // -----------------------------------------------------------------
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* localStorage indisponível — segue sem persistir */
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        Array.isArray(parsed.answers) &&
        typeof parsed.currentIndex === "number"
      ) {
        return parsed;
      }
    } catch (e) {
      /* ignora progresso corrompido */
    }
    return null;
  }

  function clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* noop */
    }
  }

  // -----------------------------------------------------------------
  // Navegação entre telas
  // -----------------------------------------------------------------
  function showScreen(name) {
    Object.entries(els.screens).forEach(([key, el]) => {
      if (!el) return;
      if (key === name) {
        el.hidden = false;
        requestAnimationFrame(() => el.classList.add("screen--visible"));
      } else {
        el.hidden = true;
        el.classList.remove("screen--visible");
      }
    });
    const heading = els.screens[name] && els.screens[name].querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: false });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (name === "result") {
      els.stickyCta.hidden = false;
      requestAnimationFrame(() => els.stickyCta.classList.add("sticky-cta--visible"));
    } else {
      els.stickyCta.classList.remove("sticky-cta--visible");
      els.stickyCta.hidden = true;
    }
  }

  // -----------------------------------------------------------------
  // Tela: Quiz
  // -----------------------------------------------------------------
  function renderQuestion() {
    const total = QUIZ_CONFIG.questions.length;
    const q = QUIZ_CONFIG.questions[state.currentIndex];

    els.progressLabel.textContent = `Pergunta ${state.currentIndex + 1} de ${total}`;
    const pct = Math.round((state.currentIndex / total) * 100);
    els.progressBar.style.width = pct + "%";
    els.progressBar.parentElement.setAttribute("aria-valuenow", String(pct));

    els.questionText.textContent = q.text;

    els.optionsList.innerHTML = "";
    q.options.forEach((opt, i) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("aria-pressed", "false");
      btn.dataset.index = String(i);
      btn.innerHTML = `<span class="option-letter" aria-hidden="true">${LETTERS[i]}</span><span class="option-text">${opt.text}</span>`;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      li.appendChild(btn);
      els.optionsList.appendChild(li);
    });

    showScreen("quiz");

    // "question_viewed" (a cada pergunta) é o par de "question_answered":
    // comparando os dois no GA4 dá pra ver exatamente em qual pergunta as
    // pessoas abrem mas não respondem (abandono).
    Tracking.track("question_viewed", {
      question_index: state.currentIndex + 1,
      question_total: total,
    });
    if (state.currentIndex === total - 1) {
      Tracking.track("quiz_reached_last_question", { question_total: total });
    }
  }

  function handleAnswer(optionIndex, btnEl) {
    const q = QUIZ_CONFIG.questions[state.currentIndex];
    const chosen = q.options[optionIndex];

    // trava as opções e marca a selecionada
    const buttons = els.optionsList.querySelectorAll(".option-btn");
    buttons.forEach((b) => (b.disabled = true));
    btnEl.classList.add("option-btn--selected");
    btnEl.setAttribute("aria-pressed", "true");

    state.answers[state.currentIndex] = {
      questionIndex: state.currentIndex,
      profile: chosen.profile,
    };
    saveProgress();

    Tracking.track("question_answered", {
      question_index: state.currentIndex + 1,
      question_total: QUIZ_CONFIG.questions.length,
    });

    const msgCfg = QUIZ_CONFIG.progressMessages.find(
      (m) => m.afterQuestionIndex === state.currentIndex
    );

    // pequena pausa para a pessoa ver a opção selecionada antes de
    // avançar (ou, nos marcos definidos, antes da pausa de reforço).
    setTimeout(() => {
      if (msgCfg) {
        showMilestoneMessage(msgCfg.text).then(advanceQuestion);
      } else {
        advanceQuestion();
      }
    }, 380);
  }

  function advanceQuestion() {
    const isLast = state.currentIndex >= QUIZ_CONFIG.questions.length - 1;
    if (isLast) {
      finishQuiz();
    } else {
      state.currentIndex += 1;
      saveProgress();
      renderQuestion();
    }
  }

  /**
   * Mostra a mensagem de reforço centralizada, com o fundo desfocado,
   * segura por um tempo de leitura e some — devolve uma Promise que
   * resolve quando a transição de saída terminou.
   */
  function showMilestoneMessage(text) {
    const HOLD_MS = 1700;
    const FADE_MS = 300;
    return new Promise((resolve) => {
      els.messageOverlayText.textContent = text;
      els.messageOverlay.hidden = false;
      requestAnimationFrame(() => {
        els.messageOverlay.classList.add("message-overlay--visible");
      });

      setTimeout(() => {
        els.messageOverlay.classList.remove("message-overlay--visible");
        setTimeout(() => {
          els.messageOverlay.hidden = true;
          resolve();
        }, FADE_MS);
      }, HOLD_MS);
    });
  }

  // -----------------------------------------------------------------
  // Tela: Análise (transição curta antes do resultado)
  // -----------------------------------------------------------------
  function finishQuiz() {
    Tracking.track("quiz_completed", { question_total: QUIZ_CONFIG.questions.length });
    showScreen("analyzing");

    const steps = QUIZ_CONFIG.analyzing.steps;
    const totalDuration = QUIZ_CONFIG.analyzing.durationMs;
    const stepDuration = totalDuration / steps.length;

    steps.forEach((step, i) => {
      setTimeout(() => {
        els.analyzingStep.textContent = step;
      }, i * stepDuration);
    });

    setTimeout(() => {
      const result = computeResult();
      renderResult(result);
    }, totalDuration);
  }

  // -----------------------------------------------------------------
  // Sistema de pontuação
  // -----------------------------------------------------------------
  function computeResult() {
    const scores = {};
    Object.keys(QUIZ_CONFIG.profiles).forEach((key) => (scores[key] = 0));

    state.answers.forEach((a) => {
      if (a && scores[a.profile] !== undefined) {
        scores[a.profile] += 1;
      }
    });

    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryKey = ranked[0][0];
    const secondaryKey = ranked[1] && ranked[1][1] > 0 ? ranked[1][0] : null;

    return {
      scores,
      primary: QUIZ_CONFIG.profiles[primaryKey],
      secondary: secondaryKey ? QUIZ_CONFIG.profiles[secondaryKey] : null,
    };
  }

  // -----------------------------------------------------------------
  // Tela: Resultado + Oferta
  // -----------------------------------------------------------------
  function renderResult(result, options = {}) {
    const isRepeatVisit = !!options.isRepeatVisit;

    els.resultKicker.textContent = isRepeatVisit
      ? QUIZ_CONFIG.retakeCooldown.kickerRepeat
      : DEFAULT_RESULT_KICKER;
    els.resultProfileName.textContent = result.primary.name;
    els.resultProfileTeaser.textContent = result.primary.teaser;

    els.lockedGrid.innerHTML = "";
    QUIZ_CONFIG.lockedInsights.forEach((insight) => {
      const card = document.createElement("div");
      card.className = "locked-card";
      card.innerHTML = `<span class="locked-icon" aria-hidden="true">🔒</span><span>${insight.label}</span>`;
      els.lockedGrid.appendChild(card);
    });

    showScreen("result");
    clearProgress();
    // Numa visita repetida, não renovamos o carimbo de tempo: a janela de
    // 48h conta a partir da conclusão original do teste, não da revisita.
    if (!isRepeatVisit) {
      saveLastResult(result.primary.key);
    }

    Tracking.track("result_viewed", { profile: result.primary.key, repeat: isRepeatVisit });
  }

  /**
   * Se a pessoa já completou o teste dentro da janela de repetição
   * configurada (QUIZ_CONFIG.retakeCooldown), retorna { profile, ts }.
   * Caso contrário (nunca fez, ou já passou o prazo), retorna null e ela
   * pode fazer o teste normalmente.
   */
  function getValidLastResult() {
    try {
      const raw = localStorage.getItem(RESULT_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !QUIZ_CONFIG.profiles[parsed.profile]) return null;
      const cooldownMs = QUIZ_CONFIG.retakeCooldown.hours * 60 * 60 * 1000;
      if (Date.now() - parsed.ts > cooldownMs) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  /**
   * Guarda o arquétipo da pessoa no localStorage para que relatorio.html
   * consiga recuperá-lo depois que ela voltar do checkout da Kiwify,
   * mesmo que a Kiwify não repasse o parâmetro da URL.
   */
  function saveLastResult(profileKey) {
    try {
      localStorage.setItem(
        RESULT_STORAGE_KEY,
        JSON.stringify({ profile: profileKey, ts: Date.now() })
      );
    } catch (e) {
      /* localStorage indisponível — segue sem persistir */
    }
  }

  // -----------------------------------------------------------------
  // Oferta / checkout
  // -----------------------------------------------------------------
  function initTestimonials() {
    const testimonials = QUIZ_CONFIG.testimonials;
    if (!testimonials || !testimonials.enabled || !testimonials.items.length) return;

    const grid = document.getElementById("testimonials-grid");
    grid.innerHTML = "";
    testimonials.items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "testimonial-card";
      const stars = "★".repeat(Math.max(0, Math.min(5, item.stars || 5)));
      card.innerHTML = `
        <p class="testimonial-stars" aria-label="${item.stars || 5} de 5 estrelas">${stars}</p>
        <p class="testimonial-quote">"${item.quote}"</p>
        <p class="testimonial-name">${item.name}</p>
      `;
      grid.appendChild(card);
    });

    document.getElementById("testimonials-section").hidden = false;
  }

  function initOffer() {
    const offer = QUIZ_CONFIG.offer;
    document.getElementById("offer-headline").textContent = offer.headline;
    document.getElementById("offer-subheadline").textContent = offer.subheadline;
    document.getElementById("offer-product-name").textContent = offer.productName;
    document.getElementById("offer-price-from").textContent = offer.priceFrom;
    document.getElementById("offer-price-now").textContent = offer.priceNow;
    els.checkoutBtn.textContent = offer.ctaText;

    const trustList = document.getElementById("offer-trust-notes");
    trustList.innerHTML = "";
    offer.trustNotes.forEach((note) => {
      const li = document.createElement("li");
      li.textContent = note;
      trustList.appendChild(li);
    });

    els.checkoutBtn.addEventListener("click", () => {
      const profileKey = getLastResultProfileKey();
      Tracking.track("checkout_clicked", { value: offer.priceNow, profile: profileKey });
      window.location.href = buildCheckoutUrl(offer.checkoutUrl, profileKey);
    });

    // Barra fixa: mesmo texto/preço e mesmo fluxo de clique do botão
    // principal, só que sempre visível (sem precisar rolar a página).
    els.stickyCtaBtn.textContent = offer.ctaText;
    els.stickyCtaPrice.textContent = "por " + offer.priceNow;
    els.stickyCtaBtn.addEventListener("click", () => els.checkoutBtn.click());

    initCountdown(offer.countdown);
  }

  function getLastResultProfileKey() {
    try {
      const raw = localStorage.getItem(RESULT_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.profile ? parsed.profile : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Anexa "?perfil=XXX" (ou "&perfil=XXX" se a URL já tiver query string) na
   * URL de checkout, para que a Kiwify tenha a chance de repassar o
   * arquétipo de volta na URL de redirecionamento pós-compra. O
   * localStorage (saveLastResult) é o canal principal — este parâmetro é
   * redundância, para o caso de a Kiwify preservar query strings no
   * redirecionamento.
   */
  function buildCheckoutUrl(baseUrl, profileKey) {
    if (!profileKey) return baseUrl;
    const param = QUIZ_CONFIG.delivery.profileQueryParam;
    const separator = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${separator}${param}=${encodeURIComponent(profileKey)}`;
  }

  function initCountdown(countdown) {
    const wrap = document.getElementById("offer-countdown");
    if (!countdown || !countdown.enabled || !countdown.endsAtISO) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    const labelEl = document.getElementById("countdown-label");
    const timeEl = document.getElementById("countdown-time");
    labelEl.textContent = countdown.label || "";

    const endsAt = new Date(countdown.endsAtISO).getTime();
    function tick() {
      const diff = endsAt - Date.now();
      if (diff <= 0) {
        timeEl.textContent = "00:00:00";
        clearInterval(intervalId);
        return;
      }
      const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      timeEl.textContent = `${h}:${m}:${s}`;
    }
    tick();
    const intervalId = setInterval(tick, 1000);
  }

  // -----------------------------------------------------------------
  // Landing / textos estáticos vindos do config
  // -----------------------------------------------------------------
  function initStaticText() {
    document.title = QUIZ_CONFIG.meta.siteTitle;

    document.getElementById("landing-headline").textContent = QUIZ_CONFIG.landing.headline;
    document.getElementById("landing-subheadline").textContent =
      QUIZ_CONFIG.landing.subheadline;

    const bulletsEl = document.getElementById("landing-bullets");
    bulletsEl.innerHTML = "";
    QUIZ_CONFIG.landing.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.innerHTML = `<span aria-hidden="true">✓</span> ${b}`;
      bulletsEl.appendChild(li);
    });

    els.startBtn.textContent = QUIZ_CONFIG.landing.ctaText;
    document.getElementById("landing-time-note").textContent = QUIZ_CONFIG.landing.timeNote;

    const socialProof = QUIZ_CONFIG.landing.socialProof;
    const socialProofEl = document.getElementById("landing-social-proof");
    if (socialProof && socialProof.enabled && socialProof.text) {
      socialProofEl.textContent = socialProof.text;
      socialProofEl.hidden = false;
    }

    document.getElementById("trust-about-title").textContent = QUIZ_CONFIG.trust.aboutTitle;
    document.getElementById("trust-about-text").textContent = QUIZ_CONFIG.trust.aboutText;
    const contact = document.getElementById("trust-contact-email");
    contact.textContent = QUIZ_CONFIG.trust.contactEmail;
    contact.href = "mailto:" + QUIZ_CONFIG.trust.contactEmail;
  }

  // -----------------------------------------------------------------
  // Início
  // -----------------------------------------------------------------
  function startQuiz() {
    Tracking.track("quiz_started");
    renderQuestion();
  }

  function init() {
    Tracking.init();
    initStaticText();
    initOffer();
    initTestimonials();

    els.startBtn.addEventListener("click", startQuiz);

    const lastResult = getValidLastResult();
    if (lastResult) {
      const result = { primary: QUIZ_CONFIG.profiles[lastResult.profile], secondary: null };
      renderResult(result, { isRepeatVisit: true });
      return;
    }

    const saved = loadProgress();
    if (saved && saved.answers.length > 0 && saved.answers.length < QUIZ_CONFIG.questions.length) {
      state = saved;
      Tracking.track("quiz_started", { resumed: true });
      renderQuestion();
    } else if (saved && saved.answers.length >= QUIZ_CONFIG.questions.length) {
      state = saved;
      const result = computeResult();
      renderResult(result);
    } else {
      showScreen("landing");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
