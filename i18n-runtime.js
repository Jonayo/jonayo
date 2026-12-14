/* ============================================================
   MOTOR DE IDIOMAS — Jonayo
   ------------------------------------------------------------
   - Detecta el idioma: ?lang=de  >  lo elegido antes  >  navegador
   - Traduce los textos fijos (data-i18n) y las publicaciones
   - Guarda la elección y actualiza el enlace compartible
   ============================================================ */
(function () {
  var I = window.JONAYO_I18N || { ui: {}, posts: {} };
  var SUPPORTED = ["es", "en", "de"];
  var stored = null;
  try { stored = localStorage.getItem("jonayo-lang"); } catch (e) {}

  function detect() {
    var q = (location.search.match(/[?&]lang=(es|en|de)\b/) || [])[1];
    if (q) return q;
    if (stored && SUPPORTED.indexOf(stored) >= 0) return stored;
    var nav = (navigator.language || "es").slice(0, 2).toLowerCase();
    if (nav === "de") return "de";
    if (nav === "en") return "en";
    return "es";
  }

  window.JONAYO_LANG = detect();

  window.JT = function (key) {
    var table = (I.ui[window.JONAYO_LANG] || {});
    if (table[key] !== undefined) return table[key];
    var base = I.ui.es || {};
    return base[key] !== undefined ? base[key] : key;
  };

  /* Devuelve la publicación con los textos del idioma actual y
     cae al español en cualquier campo que falte. */
  window.JP = function (post) {
    var tr = (I.posts[window.JONAYO_LANG] || {})[post.id];
    if (!tr) return post;
    var out = {};
    for (var k in post) if (Object.prototype.hasOwnProperty.call(post, k)) out[k] = post[k];
    for (var k2 in tr) if (Object.prototype.hasOwnProperty.call(tr, k2)) out[k2] = tr[k2];
    if (tr.features) out.features = tr.features;
    if (tr.blocks) out.blocks = tr.blocks;
    if (tr.service) {
      out.service = {};
      for (var s in post.service) out.service[s] = post.service[s];
      for (var s2 in tr.service) out.service[s2] = tr.service[s2];
      if (tr.service.buttons) {
        out.service.buttons = post.service.buttons.map(function (b, i) {
          var t = tr.service.buttons[i] || {};
          return { label: t.label || b.label, cls: b.cls, href: b.href };
        });
      }
    }
    if (tr.license) {
      out.license = {};
      for (var l in post.license) out.license[l] = post.license[l];
      for (var l2 in tr.license) out.license[l2] = tr.license[l2];
      if (tr.license.buttons) {
        out.license.buttons = post.license.buttons.map(function (b, i) {
          var t = tr.license.buttons[i] || {};
          return { label: t.label || b.label, cls: b.cls, href: b.href };
        });
      }
    }
    return out;
  };

  window.JFormatDate = function (dateStr) {
    var d = new Date(dateStr + "T00:00:00");
    var locale = window.JONAYO_LANG === "de" ? "de-DE" : window.JONAYO_LANG === "en" ? "en-GB" : "es-ES";
    return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  };

  function applyStaticText() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      nodes[i].textContent = window.JT(key);
    }
    var titles = {
      es: "Jonayo · SmartCache",
      en: "Jonayo · SmartCache",
      de: "Jonayo · SmartCache"
    };
    document.title = titles[window.JONAYO_LANG] || titles.es;
    document.documentElement.lang = window.JONAYO_LANG;
    var buttons = document.querySelectorAll(".lang-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", String(buttons[b].getAttribute("data-lang") === window.JONAYO_LANG));
    }
  }

  window.JApplyLanguage = function (lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = "es";
    window.JONAYO_LANG = lang;
    try { localStorage.setItem("jonayo-lang", lang); } catch (e) {}
    applyStaticText();
    if (typeof window.renderFeed === "function") window.renderFeed();
    if (typeof window.renderFeaturedCopy === "function") window.renderFeaturedCopy();
    var visits = document.getElementById("visits");
    if (visits) {
      var value = window.__jonayoVisits;
      if (value === null || value === undefined) {
        var m = /(\d[\d.,]*)\s*$/.exec(visits.textContent);
        value = m ? m[1] : "…";
      }
      visits.textContent = window.JT("visits") + ": " + value;
    }
    /* Mantiene el enlace compartible con el idioma elegido. */
    try {
      var url = new URL(location.href);
      if (lang === "es") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  };

  /* Conecta los botones ES / EN / DE */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".lang-btn");
    if (!btn) return;
    window.JApplyLanguage(btn.getAttribute("data-lang"));
  });

  /* Primera aplicación: después de cargar el DOM, antes del feed. */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyStaticText);
  } else {
    applyStaticText();
  }
})();
