(function () {
  const BASE_LAYOUT = [
    ["B",  "Backquote",  "Ё"],

    ["C",  "Tab",     "Tab"],
    ["C#", "Digit1",  "1"],
    ["D",  "KeyQ",    "Й"],
    ["D#", "Digit2",  "2"],
    ["E",  "KeyW",    "Ц"],
    ["F",  "KeyE",    "У"],
    ["F#", "Digit4",  "4"],
    ["G",  "KeyR",    "К"],
    ["G#", "Digit5",  "5"],
    ["A",  "KeyT",    "Е"],
    ["A#", "Digit6",  "6"],
    ["B",  "KeyY",    "Н"],

    ["C",  "KeyU",        "Г"],
    ["C#", "Digit8",      "8"],
    ["D",  "KeyI",        "Ш"],
    ["D#", "Digit9",      "9"],
    ["E",  "KeyO",        "Щ"],
    ["F",  "KeyP",        "З"],
    ["F#", "Minus",       ["_", "-"]],
    ["G",  "BracketLeft", "Х"],
    ["G#", "Equal",       ["+", "="]],
    ["A",  "BracketRight","Ъ"],
    ["A#", "Backspace",   "⌫"],
    ["B",  "Backslash",   "\\"],

    ["C",  "Numpad7",        ["7", "Home"]],
    ["C#", "NumpadDivide",   "/"],
    ["D",  "Numpad8",        ["8", "▲"]],
    ["D#", "NumpadMultiply", "*"],
    ["E",  "Numpad9",        ["9", "PgUp"]],
    ["F",  "NumpadAdd",      "+"],

    ["F",  "ShiftLeft",  "Shift"],

    ["F#", "KeyA",       "Ф"],
    ["G",  "KeyZ",       "Я"],
    ["G#", "KeyS",       "Ы"],
    ["A",  "KeyX",       "Ч"],
    ["A#", "KeyD",       "В"],
    ["B",  "KeyC",       "С"],

    ["C",  "KeyV",       "М"],
    ["C#", "KeyG",       "П"],
    ["D",  "KeyB",       "И"],
    ["D#", "KeyH",       "Р"],
    ["E",  "KeyN",       "Т"],
    ["F",  "KeyM",       "Ь"],
    ["F#", "KeyK",       "Л"],
    ["G",  "Comma",      "Б"],
    ["G#", "KeyL",       "Д"],
    ["A",  "Period",     "Ю"],
    ["A#", "Semicolon",  "Ж"],
    ["B",  "Slash",      "."],

    ["C",  "Numpad1",     ["1", "End"]],
    ["C#", "Numpad5",     ["5", "_"]],
    ["D",  "Numpad2",     ["2", "▼"]],
    ["D#", "Numpad6",     ["6", "▶"]],
    ["E",  "Numpad3",     ["3", "PgDn"]],
    ["F",  "NumpadEnter", "Enter"],
  ];

  const OCTAVE_SEQ = [
    2,
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
    4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
    5, 5, 5, 5, 5, 5,
    5,
    5, 5, 5, 5, 5, 5,
    6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6,
    7, 7, 7, 7, 7, 7,
  ];

  const range = document.body.dataset.range || "higher";
  const octaveShift = range === "lower" ? -1 : 0;

  const layout = BASE_LAYOUT.map(([pitch, code, hint], i) => {
    const octave = OCTAVE_SEQ[i] + octaveShift;
    return [pitch + octave, code, hint];
  });

  const joinPitch = "F" + (5 + octaveShift);
  const splitIdx = layout.findIndex((n, i) =>
    n[0] === joinPitch && layout.slice(0, i).some(x => x[0] === joinPitch)
  );
  const kb1Notes = layout.slice(0, splitIdx);
  const kb2Notes = layout.slice(splitIdx);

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

    whites.forEach(([note, code, hint]) => {
      const el = document.createElement("div");
      el.className = "key white";
      el.dataset.note = note;
      el.innerHTML = `<span class="note-label">${noteDisplayName(note)}</span><span class="hint">${hintToHTML(hint)}</span>`;
      container.appendChild(el);
    });

    blacks.forEach(([note, code, hint]) => {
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

  renderKeyboard(document.getElementById("kb1"), kb1Notes);
  renderKeyboard(document.getElementById("kb2"), kb2Notes);

   const notesBtn = document.getElementById("toggleNotes");
  notesBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("show-notes");
    notesBtn.classList.toggle("active", on);
  });

  const hintsBtn = document.getElementById("toggleHints");
  hintsBtn.addEventListener("click", () => {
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
  layout.forEach(([note, code]) => { if (!codeToNote[code]) codeToNote[code] = note; });

  const PREVENT = new Set([
    "Backspace", "Tab", "Enter", "NumpadEnter",
    "Slash", "Quote", "Backquote",
    "NumpadDivide", "NumpadMultiply", "NumpadAdd"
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
