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

  function updateMusicControl() {
    const isPlaying = !audio.paused;
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    musicToggle.title = isPlaying ? "Pause background music" : "Play background music";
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
  document.head.querySelectorAll("style").forEach(function(style) {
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

    // Body: remove everything except the <audio> (removing it would pause it)
    document.body.className = doc.body.className;
    Array.from(document.body.childNodes).forEach(function(node) {
      if (node !== audio) node.remove();
    });

    const scripts = [];
    Array.from(doc.body.childNodes).forEach(function(node) {
      if (node.id === "bg-audio") return;
      if (node.id === "music-toggle") {
        toggle.className = node.className;
        document.body.appendChild(toggle);
        return;
      }
      if (node.nodeName === "SCRIPT") {
        scripts.push(node);
        return;
      }
      document.body.appendChild(document.importNode(node, true));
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
    try {
      const html = await fetchPage(url);
      if (id !== navId) return;
      const doc = new DOMParser().parseFromString(html, "text/html");
      if (!doc.body) throw new Error("Invalid page");

      if (push) history.pushState({ spa: true }, "", url);
      currentKey = location.pathname + location.search;
      window.scrollTo(0, 0);
      await swapPage(doc);
    } catch (error) {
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
