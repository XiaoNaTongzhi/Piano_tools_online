// piano-core.js
// Общий каркас пианино: рендер, ввод, тулбар.

(function () {
  const cfg = window.__pianoLayout;
  if (!cfg) { console.error("piano-core: window.__pianoLayout не задан"); return; }

  const kb1 = cfg.kb1 || [];
  const kb2 = cfg.kb2 || [];
  const LAYOUT = [...kb1, ...kb2];

  const isBlack = (note) => note.includes("#");

  const FLAT_MAP = { "C#":"Db", "D#":"Eb", "F#":"Gb", "G#":"Ab", "A#":"Bb" };
  function noteDisplayName(note) {
    const m = note.match(/^([A-G])#(\d+)$/);
    if (!m) return note;
    const [, base, octave] = m;
    return `${base}#/${FLAT_MAP[base + "#"]}${octave}`;
  }

  function hintToHTML(hint) {
    return Array.isArray(hint) ? hint.join("<br>") : hint;
  }

  function renderKeyboard(container, notes) {
    const whites = notes.filter(n => !isBlack(n[0]));
    const blacks = notes.filter(n => isBlack(n[0]));
    const whiteIndex = {};
    whites.forEach((n, i) => { whiteIndex[n[0]] = i; });

    whites.forEach(([note, , hint]) => {
      const el = document.createElement("div");
      el.className = "key white";
      el.dataset.note = note;
      el.innerHTML = `<span class="note-label">${noteDisplayName(note)}</span><span class="hint">${hintToHTML(hint)}</span>`;
      container.appendChild(el);
    });

    blacks.forEach(([note, , hint]) => {
      const idx = whiteIndex[note.replace("#", "")];
      if (idx === undefined) return;
      const el = document.createElement("div");
      el.className = "key black";
      el.dataset.note = note;
      el.style.left = `calc(${idx} * var(--white-w) + var(--white-w) - var(--black-w) / 2)`;
      el.innerHTML = `<span class="note-label">${noteDisplayName(note)}</span><span class="hint">${hintToHTML(hint)}</span>`;
      container.appendChild(el);
    });
  }

  renderKeyboard(document.getElementById("kb1"), kb1);
  renderKeyboard(document.getElementById("kb2"), kb2);

  // Список ID нот для аудио-загрузчика
  window.__layoutNotes = LAYOUT.map(([note]) => note);

  const notesBtn = document.getElementById("toggleNotes");
  if (notesBtn) notesBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("show-notes");
    notesBtn.classList.toggle("active", on);
  });

  const hintsBtn = document.getElementById("toggleHints");
  if (hintsBtn) hintsBtn.addEventListener("click", () => {
    const hidden = document.body.classList.toggle("hide-hints");
    hintsBtn.classList.toggle("active", !hidden);
  });

  const active = new Map();
  const highlight = (note, on) =>
    document.querySelectorAll(`.key[data-note="${note}"]`)
      .forEach(el => el.classList.toggle("active", on));

  document.querySelectorAll(".key").forEach(el => {
    const note = el.dataset.note;
    const down = (e) => {
      e.preventDefault();
      el.setPointerCapture?.(e.pointerId);
      window.__noteOn?.(note);
      highlight(note, true);
    };
    const up = (e) => {
      e.preventDefault();
      window.__noteOff?.(note);
      highlight(note, false);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", up);
  });

  const codeToNote = {};
  LAYOUT.forEach(([note, code]) => { if (!codeToNote[code]) codeToNote[code] = note; });
  if (cfg.extraCodeToNote) {
    Object.assign(codeToNote, cfg.extraCodeToNote);
  }

  const PREVENT = new Set([
    "Backspace", "Tab", "Enter", "NumpadEnter",
    "Slash", "Quote", "Backquote",
    "NumpadDivide", "NumpadMultiply", "NumpadAdd",
    "ArrowLeft", "ArrowUp", "ArrowRight"
  ]);

  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    const note = codeToNote[e.code];
    if (!note) return;
    if (PREVENT.has(e.code)) e.preventDefault();
    if (active.has(e.code)) return;
    active.set(e.code, note);
    window.__noteOn?.(note);
    highlight(note, true);
  });

  window.addEventListener("keyup", (e) => {
    const note = active.get(e.code);
    if (!note) return;
    active.delete(e.code);
    window.__noteOff?.(note);
    highlight(note, false);
  });

  window.addEventListener("blur", () => {
    active.forEach(note => window.__noteOff?.(note));
    active.clear();
    document.querySelectorAll(".key.active").forEach(el => el.classList.remove("active"));
  });
})();