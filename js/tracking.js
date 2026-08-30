/**
 * tracking.js
 * -----------------------------------------------------------------------
 * Camada fina de tracking. Não carrega nenhum script externo enquanto os
 * IDs em QUIZ_CONFIG.tracking estiverem vazios — assim o site continua
 * leve por padrão. Quando você preencher um ID, o script correspondente
 * é injetado automaticamente na primeira chamada.
 *
 * -----------------------------------------------------------------------
 * FUNIL DE CONVERSÃO — mapeamento das 10 etapas para eventos GA4
 * -----------------------------------------------------------------------
 * Etapas 1-7 disparam daqui (do nosso site). Etapas 8-10 acontecem no
 * domínio da Kiwify — configure o "Pixel do Google Analytics" nas
 * configurações do produto na Kiwify (mesmo Measurement ID do
 * QUIZ_CONFIG.tracking.googleAnalyticsId) para que caiam na MESMA
 * propriedade GA4 e completem o funil automaticamente.
 *
 *  1. Visitou a página          -> page_view
 *  2. Iniciou o quiz            -> quiz_started
 *  3. Respondeu cada pergunta   -> question_answered (question_index)
 *     (visualizou cada pergunta -> question_viewed, usado para medir
 *      abandono: viewed sem o answered correspondente = desistiu ali)
 *  4. Chegou à última pergunta  -> quiz_reached_last_question
 *  5. Clicou para ver resultado -> quiz_completed (dispara ao responder
 *     a última pergunta, logo antes da tela de análise)
 *  6. Visualizou o resultado    -> result_viewed
 *  7. Clicou na oferta          -> checkout_clicked
 *  8. Iniciou o checkout        -> pixel da Kiwify (visita ao checkout)
 *  9. Iniciou o pagamento       -> pixel da Kiwify (pix/boleto gerado)
 * 10. Pagamento aprovado        -> pixel da Kiwify (evento "purchase")
 *
 * Origem de tráfego (TikTok Ads, Instagram, Google, direto): o GA4 já
 * captura isso sozinho a partir dos parâmetros utm_source/utm_medium/
 * utm_campaign na URL de destino do anúncio — não precisa de código
 * extra aqui, só usar essas tags nos links dos anúncios.
 * -----------------------------------------------------------------------
 */

const Tracking = (() => {
  const cfg = QUIZ_CONFIG.tracking || {};
  let gtmLoaded = false;
  let gaLoaded = false;
  let pixelLoaded = false;

  function loadScript(src, onload) {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    if (onload) s.onload = onload;
    document.head.appendChild(s);
    return s;
  }

  function ensureGoogleTagManager() {
    if (gtmLoaded || !cfg.googleTagManagerId) return;
    gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    // TODO: insira o ID do GTM em QUIZ_CONFIG.tracking.googleTagManagerId
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${cfg.googleTagManagerId}`);
  }

  function ensureGoogleAnalytics() {
    if (gaLoaded || !cfg.googleAnalyticsId) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = window.gtag || gtag;
    window.gtag("js", new Date());
    // TODO: insira o ID do GA4 em QUIZ_CONFIG.tracking.googleAnalyticsId
    window.gtag("config", cfg.googleAnalyticsId);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${cfg.googleAnalyticsId}`);
  }

  function ensureMetaPixel() {
    if (pixelLoaded || !cfg.metaPixelId) return;
    pixelLoaded = true;
    /* eslint-disable */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    // TODO: insira o ID do Meta Pixel em QUIZ_CONFIG.tracking.metaPixelId
    window.fbq("init", cfg.metaPixelId);
  }

  // Mapa de eventos internos -> nomes de evento padrão do Meta Pixel.
  const metaEventMap = {
    page_view: "PageView",
    quiz_started: "StartTrial",
    quiz_completed: "CompleteRegistration",
    checkout_clicked: "InitiateCheckout",
    purchase: "Purchase",
  };

  function init() {
    ensureGoogleTagManager();
    ensureGoogleAnalytics();
    ensureMetaPixel();
    track("page_view");
  }

  function track(eventName, params = {}) {
    if (cfg.debug) {
      // eslint-disable-next-line no-console
      console.log("[tracking]", eventName, params);
    }

    if (cfg.googleAnalyticsId && window.gtag) {
      window.gtag("event", eventName, params);
    }

    if (cfg.googleTagManagerId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...params });
    }

    if (cfg.metaPixelId && window.fbq) {
      const metaName = metaEventMap[eventName];
      if (metaName) {
        window.fbq("track", metaName, params);
      } else {
        window.fbq("trackCustom", eventName, params);
      }
    }
  }

  return { init, track };
})();
