// audio-loader.js
// Единый загрузчик аудио-бэкендов.
// Подключение: <script src="audio-loader.js" data-audio="synth"></script>
// или параметр URL: ?audio=synth|smplr
// Бэкенд обязан выставить window.__noteOn / window.__noteOff.
// Список нот берётся у раскладки: window.__layoutNotes (массив ID).

(function () {
  const params = new URLSearchParams(location.search);
  const scriptEl = document.currentScript;
  const audio = params.get("audio")
    || (scriptEl && scriptEl.dataset.audio)
    || "synth";

  function getNotes() {
    if (Array.isArray(window.__layoutNotes)) return window.__layoutNotes;
    const raw = document.body.dataset.notes;
    if (raw) { try { return JSON.parse(raw); } catch (e) {} }
    return null;
  }

  function loadModule(src) {
    const s = document.createElement("script");
    s.type = "module";
    s.src = src;
    document.body.appendChild(s);
  }

  function loadClassic(src, onload) {
    const s = document.createElement("script");
    s.src = src;
    if (onload) s.onload = onload;
    document.body.appendChild(s);
  }

  function start() {
    const notes = getNotes();
    if (!notes) { setTimeout(start, 50); return; }
    window.__audioNotes = notes;

    if (audio === "smplr") {
      loadModule("audio-smplr.js");
    } else {
      loadClassic(
        "https://unpkg.com/pico-piano-synth@0.4.1/dist/piano-synth-embedded.min.js",
        () => loadModule("audio-synth.js")
      );
    }
  }

  start();
})();