/* Shared styles for the music button, theme picker and effects.
   Injected here so every page gets them and page changes never remove them. */
(function() {
  const style = document.createElement("style");
  style.id = "site-extras";
  style.setAttribute("data-keep", "");
  style.textContent = "/* ===== Music UI: progress ring, equalizer, hover label ===== */\n.music-toggle { overflow: visible; }\n.music-ring { position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); pointer-events: none; overflow: visible; }\n.music-ring rect { fill: none; stroke-width: 2; }\n.music-ring-track { stroke: rgba(255,255,255,.07); }\n.music-ring-bar { stroke: hsl(var(--hue, 356), 100%, 64%); stroke-linecap: round; stroke-dasharray: 0 1000; transition: stroke-dasharray .4s linear; }\n.music-eq { display: none; align-items: flex-end; gap: 3px; height: 18px; }\n.music-eq b { display: block; width: 3px; height: 100%; border-radius: 2px; background: hsl(var(--hue, 356), 100%, 68%); transform-origin: bottom; animation: musicEq 1s ease-in-out infinite; }\n.music-eq b:nth-child(2) { animation-duration: .8s; animation-delay: -.4s; }\n.music-eq b:nth-child(3) { animation-duration: .9s; animation-delay: -.2s; }\n.music-eq b:nth-child(4) { animation-duration: 1.1s; animation-delay: -.65s; }\n@keyframes musicEq { 0%, 100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }\n.music-toggle[data-playing=\"true\"] .icon { display: none; }\n.music-toggle[data-playing=\"true\"] .music-eq { display: flex; }\n.music-toggle[data-playing=\"true\"]:hover .icon { display: inline-flex; }\n.music-toggle[data-playing=\"true\"]:hover .music-eq { display: none; }\n.music-label { position: absolute; right: calc(100% + 12px); top: 50%; transform: translate(8px, -50%); padding: 7px 12px; border: 1px solid rgba(255,255,255,.09); border-radius: 12px; background: rgba(15,15,20,.92); color: #fff; font-size: .78rem; font-weight: 600; letter-spacing: .3px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .25s, transform .25s; }\n.music-toggle:hover .music-label, .music-toggle:focus-visible .music-label { opacity: 1; transform: translate(0, -50%); }\n\n/* ===== Theme colour picker ===== */\n.theme-picker { position: fixed; left: 24px; bottom: 24px; z-index: 110; display: flex; align-items: center; height: 52px; border: 1px solid rgba(255,255,255,.09); border-radius: 16px; background: rgba(255,255,255,.055); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color: #fff; }\n.theme-toggle { display: grid; place-items: center; width: 50px; height: 50px; border: 0; border-radius: 15px; background: none; color: inherit; font-size: 1.15rem; cursor: pointer; transition: color .3s, transform .3s; }\n.theme-toggle:hover { color: hsl(var(--hue, 356), 100%, 70%); transform: rotate(-8deg); }\n.theme-toggle svg { display: block; width: 1em; height: 1em; fill: currentColor; }\n.theme-dots { display: none; align-items: center; gap: 9px; padding: 0 14px 0 2px; }\n.theme-picker.open .theme-dots { display: flex; }\n.theme-dot { width: 20px; height: 20px; padding: 0; border: 2px solid transparent; border-radius: 50%; background: hsl(var(--dot), 100%, 62%); cursor: pointer; transition: transform .2s, border-color .2s; }\n.theme-dot:hover { transform: scale(1.18); }\n.theme-dot[aria-pressed=\"true\"] { border-color: #fff; }\n.theme-toggle:focus-visible, .theme-dot:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }\n@media (max-width: 700px) { .theme-picker { left: 16px; bottom: 16px; } }\n\n/* ===== Page change: fade the old content out (new content animates in by itself) ===== */\nhtml.spa-leaving main, html.spa-leaving body > footer { opacity: 0; transform: translateY(10px); transition: opacity .16s ease, transform .16s ease; }\n\n/* ===== Secret: heart rain ===== */\n.heart-rain { position: fixed; inset: 0; z-index: 9999; overflow: hidden; pointer-events: none; }\n.heart-rain span { position: absolute; top: 0; line-height: 1; will-change: transform; animation: heartFall linear both; }\n@keyframes heartFall {\n  0% { transform: translate3d(0, -40px, 0) rotate(0deg); opacity: 0; }\n  10% { opacity: 1; }\n  100% { transform: translate3d(var(--drift), 108vh, 0) rotate(var(--spin)); opacity: .85; }\n}\n.egg-toast { position: fixed; left: 50%; bottom: 92px; z-index: 9999; padding: 10px 18px; border: 1px solid hsla(var(--hue, 356), 100%, 64%, .4); border-radius: 50px; background: rgba(15,15,20,.94); color: #fff; font-size: .85rem; font-weight: 600; white-space: nowrap; pointer-events: none; animation: eggToast 3.2s ease both; }\n@keyframes eggToast {\n  0% { opacity: 0; transform: translate(-50%, 14px); }\n  12%, 82% { opacity: 1; transform: translate(-50%, 0); }\n  100% { opacity: 0; transform: translate(-50%, -6px); }\n}\n";
  style.textContent += "\n.theme-toggle { position: relative; }\n.theme-toggle::after { content: attr(aria-label); position: absolute; left: 50%; bottom: calc(100% + 10px); padding: 7px 11px; border: 1px solid hsla(var(--hue, 356), 100%, 64%, .45); border-radius: 10px; background: rgba(15,15,20,.94); color: #fff; font-size: .75rem; font-weight: 600; letter-spacing: .2px; white-space: nowrap; opacity: 0; pointer-events: none; transform: translate(-50%, 5px); transition: opacity .25s, transform .25s; }\n.theme-toggle:hover::after, .theme-toggle:focus-visible::after { opacity: 1; transform: translate(-50%, 0); }\n";
  style.textContent += ".theme-toggle::after { left: calc(100% + 10px); top: 50%; bottom: auto; transform: translate(-5px, -50%); }\n.theme-toggle:hover::after, .theme-toggle:focus-visible::after { transform: translate(0, -50%); }\n";
  document.head.appendChild(style);
})();

(function() {
  const audio = document.getElementById("bg-audio");
  const musicToggle = document.getElementById("music-toggle");
  if (!audio || !musicToggle) return;

  const musicIcon = musicToggle.querySelector("i");
  // Inline SVG icons (no icon font needed)
  const ICON_PLAY = '<svg viewBox="0 0 448 512" aria-hidden="true" focusable="false"><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6.7S32 57.9 32 72v368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6.7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 384 512" aria-hidden="true" focusable="false"><path d="M48 32C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h64c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm224 0c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h64c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48z"/></svg>';
  const storageKey = "lionthippila-music-state";
  audio.volume = 0.05;

  // --- Extra music UI: progress ring, equalizer bars and hover label ---
  const musicTitle = (function() {
    const file = (audio.getAttribute("src") || "").split("?")[0].split("/").pop();
    let name = file;
    try { name = decodeURIComponent(file); } catch (error) { /* keep raw name */ }
    return name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Music";
  })();
  const RING_LENGTH = 4 * (50 - 2 * 15) + 2 * Math.PI * 15; // rect 50x50, corner radius 15

  musicToggle.insertAdjacentHTML("beforeend",
    '<svg class="music-ring" viewBox="0 0 52 52" aria-hidden="true" focusable="false">' +
      '<rect class="music-ring-track" x="1" y="1" width="50" height="50" rx="15"/>' +
      '<rect class="music-ring-bar" x="1" y="1" width="50" height="50" rx="15"/>' +
    '</svg>' +
    '<span class="music-eq" aria-hidden="true"><b></b><b></b><b></b><b></b></span>' +
    '<span class="music-label" aria-hidden="true"></span>');
  const ringBar = musicToggle.querySelector(".music-ring-bar");
  const musicLabel = musicToggle.querySelector(".music-label");

  function updateRing() {
    const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
    const progress = hasDuration ? audio.currentTime / audio.duration : 0;
    ringBar.style.strokeDasharray = (progress * RING_LENGTH).toFixed(1) + " " + RING_LENGTH.toFixed(1);
  }

  function updateMusicControl() {
    const isPlaying = !audio.paused;
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    musicToggle.removeAttribute("title"); // the hover label replaces the native tooltip
    musicToggle.dataset.playing = String(isPlaying);
    musicLabel.textContent = (isPlaying ? "Pause" : "Play") + " \u00b7 " + musicTitle;
    updateRing();
    if (musicIcon) musicIcon.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
  }

  function playAudio() {
    audio.play().catch(error => {
      console.error("Could not play background music.", error);
      updateMusicControl();
    });
  }

  let savedState = null;
  try {
    const storedState = sessionStorage.getItem(storageKey);
    if (storedState) {
      const state = JSON.parse(storedState);
      if (Number.isFinite(state.currentTime) && typeof state.isPlaying === "boolean") {
        savedState = state;
      }
    }
  } catch (error) {
    console.error("Could not restore background music state.", error);
  }

  musicToggle.addEventListener("click", function() {
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", updateMusicControl);
  audio.addEventListener("pause", updateMusicControl);
  audio.addEventListener("timeupdate", updateRing);
  audio.addEventListener("loadedmetadata", updateRing);
  audio.addEventListener("error", function() {
    musicToggle.setAttribute("aria-label", "Background music could not be loaded");
    musicToggle.title = "Background music could not be loaded";
    console.error("Could not load background music.", audio.error);
  });

  window.addEventListener("pagehide", function() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
        isPlaying: !audio.paused && !audio.ended
      }));
    } catch (error) {
      console.error("Could not save background music state.", error);
    }
  });

  updateMusicControl();

  if (!savedState) {
    audio.play().catch(() => {
      updateMusicControl();
    });
    return;
  }

  function restorePlayback() {
    const savedTime = Math.max(0, savedState.currentTime);
    audio.currentTime = Number.isFinite(audio.duration) && audio.duration > 0
      ? savedTime % audio.duration
      : savedTime;

    if (savedState.isPlaying) {
      playAudio();
    }
  }

  if (audio.readyState >= 1) {
    restorePlayback();
  } else {
    audio.addEventListener("loadedmetadata", restorePlayback, { once: true });
  }
})();


/* ------------------------------------------------------------------
   Site-wide extras: theme colour picker + secret heart rain.
   Their elements are marked data-persist so they stay in place when
   pages are swapped by the navigation code further down.
   (Kept above the navigation code on purpose: listeners added here must
   not be cleaned up when a page is left.)
   ------------------------------------------------------------------ */
(function() {
  const THEME_ICON = "<svg viewBox=\"0 0 512 512\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M512 256v2.7c-.4 36.5-33.6 61.3-70.1 61.3H344c-26.5 0-48 21.5-48 48 0 3.4.4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5.1-7 .2-10.6.2-141.4 0-256-114.6-256-256S114.6 0 256 0s256 114.6 256 256m-384 32a32 32 0 1 0-64 0 32 32 0 1 0 64 0m0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64m160-96a32 32 0 1 0-64 0 32 32 0 1 0 64 0m96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64\"/></svg>";
  const HUE_KEY = "lionthippila-hue";
  const THEMES = [
    { name: "Red", hue: 356 },
    { name: "Orange", hue: 24 },
    { name: "Green", hue: 145 },
    { name: "Blue", hue: 212 },
    { name: "Violet", hue: 268 },
    { name: "Pink", hue: 322 }
  ];

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ---------- Theme colour picker ---------- */
  function getHue() {
    const raw = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hue"), 10);
    return Number.isFinite(raw) ? raw : THEMES[0].hue;
  }

  const picker = document.createElement("div");
  picker.className = "theme-picker";
  picker.setAttribute("data-persist", "");
  picker.innerHTML =
    '<button class="theme-toggle" type="button" aria-label="Change theme colour" aria-expanded="false">' + THEME_ICON + '</button>' +
    '<div class="theme-dots" role="group" aria-label="Theme colours">' +
      THEMES.map(function(theme) {
        return '<button class="theme-dot" type="button" style="--dot:' + theme.hue + '" data-hue="' + theme.hue +
               '" aria-label="' + theme.name + '" aria-pressed="false"></button>';
      }).join("") +
    '</div>';
  document.body.appendChild(picker);

  const pickerToggle = picker.querySelector(".theme-toggle");

  function markActive() {
    const hue = getHue();
    picker.querySelectorAll(".theme-dot").forEach(function(dot) {
      dot.setAttribute("aria-pressed", String(Number(dot.dataset.hue) === hue));
    });
  }

  function setHue(hue) {
    document.documentElement.style.setProperty("--hue", String(hue));
    try { localStorage.setItem(HUE_KEY, String(hue)); } catch (error) { /* storage unavailable */ }
    markActive();
  }

  function setOpen(open) {
    picker.classList.toggle("open", open);
    pickerToggle.setAttribute("aria-expanded", String(open));
  }

  picker.addEventListener("click", function(event) {
    const dot = event.target.closest(".theme-dot");
    if (dot) {
      setHue(Number(dot.dataset.hue));
      return;
    }
    if (event.target.closest(".theme-toggle")) {
      setOpen(!picker.classList.contains("open"));
    }
  });
  document.addEventListener("click", function(event) {
    if (!picker.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") setOpen(false);
  });
  markActive();

  /* ---------- Secret: click the LION_THIPPILA badge 5 times ---------- */
  let badgeClicks = [];

  function heartRain() {
    if (prefersReducedMotion()) return;

    const layer = document.createElement("div");
    layer.className = "heart-rain";
    layer.setAttribute("data-persist", "");
    layer.setAttribute("aria-hidden", "true");

    for (let n = 0; n < 28; n++) {
      const heart = document.createElement("span");
      heart.textContent = "\u2665\uFE0E";
      heart.style.left = (Math.random() * 100).toFixed(1) + "%";
      heart.style.fontSize = (14 + Math.random() * 22).toFixed(0) + "px";
      heart.style.color = "hsl(var(--hue, 356), 100%, " + (58 + Math.random() * 18).toFixed(0) + "%)";
      heart.style.animationDuration = (2.4 + Math.random() * 1.8).toFixed(2) + "s";
      heart.style.animationDelay = (Math.random() * 1.2).toFixed(2) + "s";
      heart.style.setProperty("--drift", ((Math.random() - 0.5) * 160).toFixed(0) + "px");
      heart.style.setProperty("--spin", ((Math.random() - 0.5) * 120).toFixed(0) + "deg");
      heart.addEventListener("animationend", function() {
        heart.remove();
        if (!layer.childElementCount) layer.remove();
      }, { once: true });
      layer.appendChild(heart);
    }
    document.body.appendChild(layer);

    const toast = document.createElement("div");
    toast.className = "egg-toast";
    toast.setAttribute("data-persist", "");
    toast.setAttribute("role", "status");
    toast.textContent = "You found the secret \u2665 Thanks for visiting!";
    toast.addEventListener("animationend", function() { toast.remove(); }, { once: true });
    document.body.appendChild(toast);
  }

  document.addEventListener("click", function(event) {
    if (!event.target.closest || !event.target.closest(".badge")) return;
    const now = Date.now();
    badgeClicks = badgeClicks.filter(function(time) { return now - time < 2500; });
    badgeClicks.push(now);
    if (badgeClicks.length >= 5) {
      badgeClicks = [];
      heartRain();
    }
  });
})();


/* ------------------------------------------------------------------
   Seamless page navigation
   ------------------------------------------------------------------
   Normal links reload the whole page, which destroys the <audio> element
   and makes the music cut out. Here, clicks on internal links (index.html
   <-> gallery.html) are intercepted: the next page is fetched and swapped
   into the current document, while <audio id="bg-audio"> is never touched,
   so the music keeps playing with no gap.

   - Needs the site served over http(s) (GitHub Pages, Live Server, ...).
     On file:// it quietly does nothing and normal navigation is used.
   - If anything goes wrong, it falls back to a normal page load.
   ------------------------------------------------------------------ */
(function() {
  const audio = document.getElementById("bg-audio");
  const toggle = document.getElementById("music-toggle");
  if (!audio || !toggle) return;
  if (!window.fetch || !window.history || !window.DOMParser) return;
  if (location.protocol === "file:") return;

  const pageCache = new Map();
  const timers = new Set();
  const trackedListeners = [];
  let collecting = false;
  let navId = 0;
  let scriptCount = 0;
  let currentKey = location.pathname + location.search;

  /* ---- Track timers & document/window listeners created by page scripts,
          so they can be cleaned up when leaving a page ---- */
  const nativeSetTimeout = window.setTimeout;
  const nativeSetInterval = window.setInterval;

  window.setTimeout = function(fn, delay, ...args) {
    if (typeof fn !== "function") return nativeSetTimeout.call(window, fn, delay, ...args);
    const id = nativeSetTimeout.call(window, function() {
      timers.delete(id);
      return fn.apply(this, args);
    }, delay);
    timers.add(id);
    return id;
  };

  window.setInterval = function(fn, delay, ...args) {
    const id = nativeSetInterval.call(window, fn, delay, ...args);
    timers.add(id);
    return id;
  };

  [document, window].forEach(function(target) {
    const nativeAdd = target.addEventListener;
    target.addEventListener = function(type, listener, options) {
      if (collecting) trackedListeners.push([target, type, listener, options]);
      return nativeAdd.call(this, type, listener, options);
    };
  });

  function cleanupPage() {
    timers.forEach(function(id) { clearTimeout(id); clearInterval(id); });
    timers.clear();
    trackedListeners.forEach(function(item) {
      item[0].removeEventListener(item[1], item[2], item[3]);
    });
    trackedListeners.length = 0;
    document.body.style.overflow = "";
  }

  /* ---- Helpers ---- */
  document.head.querySelectorAll("style:not([data-keep])").forEach(function(style) {
    style.setAttribute("data-spa", "");
  });

  function fetchPage(url) {
    if (!pageCache.has(url)) {
      const request = fetch(url, { credentials: "same-origin" }).then(function(response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      });
      request.catch(function() { pageCache.delete(url); });
      pageCache.set(url, request);
    }
    return pageCache.get(url);
  }

  function getInternalLink(event, isClick) {
    if (isClick) {
      if (event.defaultPrevented || event.button !== 0) return null;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
    }
    const link = event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return null;
    if (link.target && link.target !== "_self") return null;
    if (link.hasAttribute("download")) return null;
    if (link.origin !== location.origin) return null;
    if (!/(\.html?|\/)$/i.test(link.pathname)) return null;
    return link;
  }

  function loadExternalScript(src) {
    return new Promise(function(resolve) {
      const script = document.createElement("script");
      script.src = src;
      script.onload = script.onerror = resolve;
      document.body.appendChild(script);
    });
  }

  /* ---- Swap the page content (audio element stays untouched) ---- */
  async function swapPage(doc) {
    cleanupPage();

    document.title = doc.title;
    ["theme-color", "description"].forEach(function(name) {
      const next = doc.head.querySelector('meta[name="' + name + '"]');
      const current = document.head.querySelector('meta[name="' + name + '"]');
      if (next && current) current.setAttribute("content", next.getAttribute("content"));
    });

    // Stylesheets: add new page's styles first, then drop the old page's
    doc.head.querySelectorAll('link[rel~="stylesheet"]').forEach(function(link) {
      const href = link.getAttribute("href");
      const exists = Array.prototype.some.call(
        document.head.querySelectorAll('link[rel~="stylesheet"]'),
        function(l) { return l.getAttribute("href") === href; }
      );
      if (!exists) {
        const copy = document.createElement("link");
        copy.rel = "stylesheet";
        copy.href = href;
        document.head.appendChild(copy);
      }
    });
    const oldStyles = Array.from(document.head.querySelectorAll("style[data-spa]"));
    doc.head.querySelectorAll("style").forEach(function(style) {
      const copy = document.createElement("style");
      copy.setAttribute("data-spa", "");
      copy.textContent = style.textContent;
      document.head.appendChild(copy);
    });
    oldStyles.forEach(function(style) { style.remove(); });

    // Body: remove the old content. Kept in place: the <audio> (removing it would
    // pause it), data-persist UI, and the navbar (so it does not replay its
    // entrance animation on every page change).
    document.body.className = doc.body.className;
    const oldNav = document.querySelector("body > header.navbar");
    Array.from(document.body.childNodes).forEach(function(node) {
      if (node === audio || node === oldNav) return;
      if (node.nodeType === 1 && node.hasAttribute("data-persist")) return;
      node.remove();
    });

    let afterNav = false;
    function place(node) {
      if (oldNav && !afterNav) {
        document.body.insertBefore(node, oldNav);
      } else {
        document.body.appendChild(node);
      }
    }

    const scripts = [];
    Array.from(doc.body.childNodes).forEach(function(node) {
      if (node.id === "bg-audio") return;
      if (node.id === "music-toggle") {
        toggle.className = node.className;
        place(toggle);
        return;
      }
      if (node.nodeName === "SCRIPT") {
        scripts.push(node);
        return;
      }
      if (oldNav && node.nodeName === "HEADER" && node.classList.contains("navbar")) {
        oldNav.innerHTML = node.innerHTML; // update links / active state only
        afterNav = true;
        return;
      }
      place(document.importNode(node, true));
    });

    // Run the new page's scripts (each wrapped so its variables stay private)
    collecting = true;
    for (const script of scripts) {
      const src = script.getAttribute("src");
      if (src) {
        if (/(^|\/)music\.js(\?|$)/.test(src)) continue;
        await loadExternalScript(src);
      } else {
        const copy = document.createElement("script");
        copy.textContent = "(function(){\n" + script.textContent +
          "\n})();\n//# sourceURL=page-script-" + (++scriptCount) + ".js";
        document.body.appendChild(copy);
      }
    }
  }

  async function go(url, push) {
    const id = ++navId;
    const root = document.documentElement;
    const animate = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    if (animate) root.classList.add("spa-leaving");

    try {
      // Fetch while the old content fades out (usually already prefetched)
      const results = await Promise.all([
        fetchPage(url),
        animate ? new Promise(function(resolve) { nativeSetTimeout.call(window, resolve, 170); }) : null
      ]);
      if (id !== navId) return;

      const doc = new DOMParser().parseFromString(results[0], "text/html");
      if (!doc.body) throw new Error("Invalid page");

      if (push) history.pushState({ spa: true }, "", url);
      currentKey = location.pathname + location.search;
      window.scrollTo(0, 0);
      await swapPage(doc);
      root.classList.remove("spa-leaving");
    } catch (error) {
      root.classList.remove("spa-leaving");
      console.error("Smooth navigation failed, doing a normal page load.", error);
      location.href = url;
    }
  }

  /* ---- Events ---- */
  document.addEventListener("click", function(event) {
    const link = getInternalLink(event, true);
    if (!link) return;

    const samePage = link.pathname === location.pathname && link.search === location.search;
    if (samePage && link.hash) return; // normal #anchor behaviour

    event.preventDefault();
    if (samePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    go(link.href, true);
  });

  // Warm the cache as soon as someone hovers / touches a link
  function prefetch(event) {
    const link = getInternalLink(event);
    if (link && link.pathname !== location.pathname) fetchPage(link.href).catch(function() {});
  }
  document.addEventListener("mouseover", prefetch, { passive: true });
  document.addEventListener("touchstart", prefetch, { passive: true });

  window.addEventListener("popstate", function() {
    if (location.pathname + location.search === currentKey) return;
    go(location.href, false);
  });

  history.replaceState({ spa: true }, "", location.href);

  // From here on, record listeners that page scripts add to document/window
  collecting = true;
})();
