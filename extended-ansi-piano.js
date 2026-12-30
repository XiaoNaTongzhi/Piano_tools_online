// extended-ansi-piano.js
// Раскладка Extended ANSI (классическая), 2 ряда.
// Выставляет window.__pianoLayout для piano-core.js.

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

  window.__pianoLayout = {
    kb1: layout.slice(0, splitIdx),
    kb2: layout.slice(splitIdx),
  };
})();