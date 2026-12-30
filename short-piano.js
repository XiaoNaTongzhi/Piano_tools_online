// short-piano.js
// Общий модуль для Short ISO и Short ANSI.
// Раскладка выбирается атрибутом data-layout на <body>: "iso" | "ansi".
// Выставляет window.__pianoLayout для piano-core.js.

(function () {
  const layoutName = document.body.dataset.layout || "iso";

  // ----- Short ISO -----
  const ISO_ROW1 = [
    ["C",  "Tab",         "TAB"],
    ["C#", "Digit1",      "1"],
    ["D",  "KeyQ",        "Й"],
    ["D#", "Digit2",      "2"],
    ["E",  "KeyW",        "Ц"],
    ["F",  "KeyE",        "У"],
    ["F#", "Digit4",      "4"],
    ["G",  "KeyR",        "К"],
    ["G#", "Digit5",      "5"],
    ["A",  "KeyT",        "Е"],
    ["A#", "Digit6",      "6"],
    ["B",  "KeyY",        "Н"],
    ["C",  "KeyU",        "Г"],
    ["C#", "Digit8",      "8"],
    ["D",  "KeyI",        "Ш"],
    ["D#", "Digit9",      "9"],
    ["E",  "KeyO",        "Щ"],
    ["F",  "KeyP",        "З"],
    ["F#", "Minus",       "-_"],
    ["G",  "BracketLeft", "["],
    ["G#", "Equal",       "=+"],
    ["A",  "BracketRight","]"],
    ["A#", "Backspace",   "⌫"],
    ["B",  "Enter",       "Enter"],
  ];

  const ISO_ROW2 = [
    ["C",  "Backquote",   ["~", "`"]],
    ["C#", "KeyA",        "Ф"],
    ["D",  "KeyZ",        "Я"],
    ["D#", "KeyS",        "Ы"],
    ["E",  "KeyX",        "Ч"],
    ["F",  "KeyC",        "С"],
    ["F#", "KeyF",        "А"],
    ["G",  "KeyV",        "М"],
    ["G#", "KeyG",        "П"],
    ["A",  "KeyB",        "И"],
    ["A#", "KeyH",        "Р"],
    ["B",  "KeyN",        "Т"],
    ["C",  "KeyM",        "Ь"],
    ["C#", "KeyK",        "Л"],
    ["D",  "Comma",       ",<"],
    ["D#", "KeyL",        "Д"],
    ["E",  "Period",      ".>"],
    ["F",  "Slash",       "/?"],
    ["F#", "Quote",       "’\""],
    ["G",  "ShiftRight",  "Shift"],
    ["G#", "Backslash",   "\\"],
    ["A",  "ArrowLeft",   "←"],
    ["A#", "ArrowUp",     "↑"],
    ["B",  "ArrowRight",  "→"],
  ];

  // ----- Short ANSI -----
  const ANSI_ROW1 = [
    ["C",  "Tab",         "TAB"],
    ["C#", "Digit1",      "1"],
    ["D",  "KeyQ",        "Й"],
    ["D#", "Digit2",      "2"],
    ["E",  "KeyW",        "Ц"],
    ["F",  "KeyE",        "У"],
    ["F#", "Digit4",      "4"],
    ["G",  "KeyR",        "К"],
    ["G#", "Digit5",      "5"],
    ["A",  "KeyT",        "Е"],
    ["A#", "Digit6",      "6"],
    ["B",  "KeyY",        "Н"],
    ["C",  "KeyU",        "Г"],
    ["C#", "Digit8",      "8"],
    ["D",  "KeyI",        "Ш"],
    ["D#", "Digit9",      "9"],
    ["E",  "KeyO",        "Щ"],
    ["F",  "KeyP",        "З"],
    ["F#", "Minus",       "-_"],
    ["G",  "BracketLeft", "["],
    ["G#", "Equal",       "=+"],
    ["A",  "BracketRight","]"],
    ["A#", "Backspace",   "⌫"],
    ["B",  "Backslash",   "\\"],
  ];

  const ANSI_ROW2 = [
    ["C",  "ShiftLeft",   "Shift"],
    ["C#", "KeyA",        "Ф"],
    ["D",  "KeyZ",        "Я"],
    ["D#", "KeyS",        "Ы"],
    ["E",  "KeyX",        "Ч"],
    ["F",  "KeyC",        "С"],
    ["F#", "KeyF",        "А"],
    ["G",  "KeyV",        "М"],
    ["G#", "KeyG",        "П"],
    ["A",  "KeyB",        "И"],
    ["A#", "KeyH",        "Р"],
    ["B",  "KeyN",        "Т"],
    ["C",  "KeyM",        "Ь"],
    ["C#", "KeyK",        "Л"],
    ["D",  "Comma",       ",<"],
    ["D#", "KeyL",        "Д"],
    ["E",  "Period",      ".>"],
    ["F",  "Slash",       "/?"],
    ["F#", "Quote",       "’\""],
    ["G",  "ShiftRight",  "Shift"],
    ["G#", "Enter",       "Enter"],
    ["A",  "ArrowLeft",   "←"],
    ["A#", "ArrowUp",     "↑"],
    ["B",  "ArrowRight",  "→"],
  ];

  const range = document.body.dataset.range || "higher";
  const octaveShift = range === "lower" ? -1 : 0;

  const addOctave = ([pitch, code, hint], baseOctave) => [
    pitch + (baseOctave + octaveShift), code, hint,
  ];

  let ROW1_BASE, ROW2_BASE, extraCodeToNote;

  if (layoutName === "ansi") {
    ROW1_BASE = ANSI_ROW1;
    ROW2_BASE = ANSI_ROW2;
    // Delete → A#3 (как Backspace), подпись остаётся ⌫
    extraCodeToNote = { Delete: "A#" + (3 + octaveShift) };
  } else {
    ROW1_BASE = ISO_ROW1;
    ROW2_BASE = ISO_ROW2;
    // Скрытый ShiftLeft → B3 (как Enter)
    extraCodeToNote = { ShiftLeft: "B" + (3 + octaveShift) };
  }

  const ROW1 = ROW1_BASE.map((n, i) => addOctave(n, 2 + Math.floor(i / 12)));
  const ROW2 = ROW2_BASE.map((n, i) => addOctave(n, 4 + Math.floor(i / 12)));

  window.__pianoLayout = {
    kb1: ROW1,
    kb2: ROW2,
    extraCodeToNote,
  };
})();