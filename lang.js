/* ============================================================
   IDIOMAS DE LAS PÁGINAS INTERNAS (presentacion/ y dl/)
   ------------------------------------------------------------
   El idioma se comparte con la página principal (misma clave
   "jonayo-lang"), así que si alguien ya eligió EN o DE acá
   también se muestra en ese idioma.
   ============================================================ */
(function () {
  var DICT = {
    presentacion: {
      en: {
        nav_home: "HOME", nav_services: "SERVICES", nav_app: "APP",
        chip_latest: "latest", chip_free: "FREE",
        lead: "Download YouTube videos up to 4K and extract the music as MP3. Player with queue, favourites and equalizer, background music and offline mode, no ads.",
        f1_t: "MUSIC", f1_s: "MP3 with cover art and tags",
        f2_t: "VIDEOS", f2_s: "Up to 4K, no ads",
        f3_t: "OFFLINE", f3_s: "Listen without internet",
        f4_t: "BACKGROUND", f4_s: "Keeps playing in other apps",
        f5_t: "EQUALIZER", f5_s: "Presets: bass, rock, pop, treble",
        f6_t: "QUEUE", f6_s: "Favourites, history and queue",
        gallery_title: "What it looks like",
        gallery_sub: "Real screenshots of the app. Tap one to see it full size.",
        g1: "Browse what's trending", g2: "Choose what to do with each video", g3: "Download videos and music",
        g4: "Listen without internet", g5: "Full player", g6: "Long-press for more",
        g7: "Keeps running in the background", g8: "Control it from the notification",
        g9: "Make the text as big as you like", g10: "No ads, no subscriptions", g11: "Free, no sign-up",
        share_title: "To share", share_sub: "Square pieces for groups and social media.",
        p1: "Everything in one app", p2: "Free music", p3: "Videos without ads",
        foot_versions: "All versions", foot_back: "Back to home",
        foot_req: "Requires Android 7.0 or newer · Automatic updates from the app",
        cta: "Download free - Android",
        lb_close: "Close", lb_prev: "Previous", lb_next: "Next"
      },
      de: {
        nav_home: "START", nav_services: "SERVICES", nav_app: "APP",
        chip_latest: "neu", chip_free: "GRATIS",
        lead: "Lade YouTube-Videos bis 4K herunter und extrahiere die Musik als MP3. Player mit Warteschlange, Favoriten und Equalizer, Musik im Hintergrund und Offline-Modus, ohne Werbung.",
        f1_t: "MUSIK", f1_s: "MP3 mit Cover und Tags",
        f2_t: "VIDEOS", f2_s: "Bis 4K, ohne Werbung",
        f3_t: "OFFLINE", f3_s: "Ohne Internet hören",
        f4_t: "HINTERGRUND", f4_s: "Läuft in anderen Apps weiter",
        f5_t: "EQUALIZER", f5_s: "Presets: Bass, Rock, Pop, Höhen",
        f6_t: "WARTESCHLANGE", f6_s: "Favoriten, Verlauf und Warteschlange",
        gallery_title: "So sieht es aus",
        gallery_sub: "Echte Screenshots der App. Tippe auf ein Bild, um es groß zu sehen.",
        g1: "Entdecke die Trends", g2: "Wähle, was mit jedem Video passiert", g3: "Lade Videos und Musik herunter",
        g4: "Ohne Internet hören", g5: "Kompletter Player", g6: "Lange drücken für mehr",
        g7: "Läuft im Hintergrund weiter", g8: "Steuere es über die Benachrichtigung",
        g9: "Schrift so groß, wie du willst", g10: "Keine Werbung, keine Abos", g11: "Gratis, ohne Anmeldung",
        share_title: "Zum Teilen", share_sub: "Quadratische Bilder für Gruppen und soziale Netzwerke.",
        p1: "Alles in einer App", p2: "Musik gratis", p3: "Videos ohne Werbung",
        foot_versions: "Alle Versionen", foot_back: "Zurück zur Startseite",
        foot_req: "Benötigt Android 7.0 oder höher · Automatische Updates aus der App",
        cta: "Kostenlos herunterladen - Android",
        lb_close: "Schließen", lb_prev: "Zurück", lb_next: "Weiter"
      }
    },

    dl: {
      en: {
        tagline: "Search, watch ad-free and download — up to 4K · MP4 / MP3",
        placeholder: "Search YouTube videos...",
        btn_search: "Search",
        chip_trending: "Trending", chip_music: "Music videos", chip_gaming: "Gaming",
        chip_news: "News", chip_live: "Live now",
        tip: "Tip: paste a YouTube link or search by name.",
        dl_apk: "Download Android APK", back: "Back to home",
        play: "Play", download: "Download",
        need_query: "Type something to search.", searching: "Searching...",
        link_detected: "Link detected — choose a quality.", no_results: "No results.",
        results: "results", error: "Error",
        detecting: "Detecting available qualities...",
        preview_blocked: "Preview is blocked. Use the Download button.",
        no_qualities: "No qualities found.",
        try_other: "Try another video or use the",
        close: "Close", video: "Video",
        preview_note: "Ad-free playback — direct stream"
      },
      de: {
        tagline: "Suchen, ohne Werbung ansehen und herunterladen — bis 4K · MP4 / MP3",
        placeholder: "YouTube-Videos suchen...",
        btn_search: "Suchen",
        chip_trending: "Trends", chip_music: "Musikvideos", chip_gaming: "Gaming",
        chip_news: "Nachrichten", chip_live: "Live",
        tip: "Tipp: YouTube-Link einfügen oder nach Namen suchen.",
        dl_apk: "Android-APK herunterladen", back: "Zurück zur Startseite",
        play: "Abspielen", download: "Herunterladen",
        need_query: "Schreib etwas, um zu suchen.", searching: "Suche...",
        link_detected: "Link erkannt — wähle eine Qualität.", no_results: "Keine Ergebnisse.",
        results: "Ergebnisse", error: "Fehler",
        detecting: "Verfügbare Qualitäten werden gesucht...",
        preview_blocked: "Die Vorschau ist blockiert. Nutze den Herunterladen-Button.",
        no_qualities: "Keine Qualitäten gefunden.",
        try_other: "Versuche ein anderes Video oder nutze die",
        close: "Schließen", video: "Video",
        preview_note: "Wiedergabe ohne Werbung — direkter Stream"
      }
    },

    /* Español: los textos ya están escritos en el HTML. Solo se
       necesitan para los textos que arma el JavaScript. */
    dl_es: {
      need_query: "Escribe algo para buscar.", searching: "Buscando...",
      link_detected: "Link detectado — elige calidad.", no_results: "Sin resultados.",
      results: "resultados", error: "Error",
      detecting: "Detectando calidades disponibles...",
      preview_blocked: "La previsualización está bloqueada. Usa el botón Descargar.",
      no_qualities: "No se encontraron calidades.",
      try_other: "Probá con otro video o usa la",
      close: "Cerrar", video: "Video", play: "Reproducir", download: "Descargar",
      preview_note: "Reproducción sin anuncios — stream directo"
    }
  };

  var SUPPORTED = ["es", "en", "de"];
  var page = document.documentElement.getAttribute("data-page") || "presentacion";
  var stored = null;
  try { stored = localStorage.getItem("jonayo-lang"); } catch (e) {}

  function detect() {
    var q = (location.search.match(/[?&]lang=(es|en|de)\b/) || [])[1];
    if (q) return q;
    if (stored && SUPPORTED.indexOf(stored) >= 0) return stored;
    var nav = (navigator.language || "es").slice(0, 2).toLowerCase();
    return nav === "de" ? "de" : nav === "en" ? "en" : "es";
  }

  window.JONAYO_LANG = detect();

  window.JT = function (key, fallback) {
    var lang = window.JONAYO_LANG;
    var table = (DICT[page] || {})[lang] || {};
    if (table[key] !== undefined) return table[key];
    var base = (DICT[page + "_es"] || {})[key];
    if (base !== undefined) return base;
    var es = ((DICT[page] || {}).es || {})[key];
    if (es !== undefined) return es;
    return fallback !== undefined ? fallback : key;
  };

  var titles = {
    presentacion: { es: "J Youtube Downloader · Jonayo", en: "J Youtube Downloader · Jonayo", de: "J Youtube Downloader · Jonayo" },
    dl: { es: "J Downloader · DL", en: "J Downloader · DL", de: "J Downloader · DL" }
  };

  function apply() {
    var lang = window.JONAYO_LANG;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = window.JT(key, null);
      if (val === null || val === key) continue; /* sin traducción: queda el español */
      nodes[i].textContent = val;
    }
    var arias = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < arias.length; a++) {
      var ak = arias[a].getAttribute("data-i18n-aria");
      var av = window.JT(ak, null);
      if (av && av !== ak) arias[a].setAttribute("aria-label", av);
    }
    var ph = document.querySelectorAll("[data-i18n-ph]");
    for (var p2 = 0; p2 < ph.length; p2++) {
      var pk = ph[p2].getAttribute("data-i18n-ph");
      var pv = window.JT(pk, null);
      if (pv && pv !== pk) ph[p2].setAttribute("placeholder", pv);
    }
    var t = titles[page] && titles[page][lang];
    if (t) document.title = t;
    document.documentElement.lang = lang;
    var buttons = document.querySelectorAll(".lang-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", String(buttons[b].getAttribute("data-lang") === lang));
    }
  }

  window.JApplyLanguage = function (lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = "es";
    window.JONAYO_LANG = lang;
    try { localStorage.setItem("jonayo-lang", lang); } catch (e) {}
    apply();
    if (typeof window.onJonayoLanguage === "function") window.onJonayoLanguage(lang);
    try {
      var url = new URL(location.href);
      if (lang === "es") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  };

  /* Estilo del selector: la misma píldora flotante que en la portada.
     No ocupa espacio en el flujo, así que no mueve ni deforma nada. */
  var css = ''
    + '.lang-switch{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:900;'
    + 'display:inline-flex;align-items:center;gap:2px;margin:0;padding:3px;'
    + 'border:1px solid rgba(255,255,255,.18);background:rgba(8,8,11,.88);'
    + '-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:22px;'
    + 'box-shadow:0 6px 18px rgba(0,0,0,.28);}'
    + '.lang-btn{font-family:"Space Mono",monospace;font-weight:700;font-size:11px;line-height:1;'
    + 'color:#c9c9c3;background:transparent;border:none;padding:7px 9px;border-radius:16px;cursor:pointer;'
    + 'transition:background .15s ease,color .15s ease;}'
    + '.lang-btn:hover{color:#fff;}'
    + '.lang-btn[aria-pressed="true"]{background:#FF5A1F;color:#FFF3EC;}'
    /* En la ficha de la app el botón fijo de descarga ocupa el centro de abajo:
       subimos la píldora para que no se tapen. */
    + 'html[data-page="presentacion"] .lang-switch{bottom:calc(74px + env(safe-area-inset-bottom));z-index:90;}'
    /* En el buscador el visor de video (modal) debe quedar por encima. */
    + 'html[data-page="dl"] .lang-switch{z-index:40;}';
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".lang-btn");
    if (!btn) return;
    window.JApplyLanguage(btn.getAttribute("data-lang"));
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
