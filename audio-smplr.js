// audio-smplr.js
// Сэмплы рояля Steinway через smplr.
// Список нот берётся из window.__audioNotes (массив ID, задаёт раскладка).
// Если списка нет — fallback на старую логику по data-range.
// Контракт: window.__noteOn(note) / window.__noteOff(note).

import { SplendidGrandPiano } from "https://unpkg.com/smplr/dist/index.mjs";

const statusEl = document.getElementById("status");
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioContext = new AudioCtx();

function unlockAudio() { audioContext.resume(); }
window.addEventListener("pointerdown", unlockAudio, { once: true });
window.addEventListener("keydown", unlockAudio, { once: true });

// --- Список нот ---
function resolveNotes() {
  if (Array.isArray(window.__audioNotes) && window.__audioNotes.length) {
    return [...new Set(window.__audioNotes)];
  }
  // Fallback: старая логика по range
  const range = document.body.dataset.range || "higher";
  const octaveShift = range === "lower" ? -1 : 0;
  const NOTES_BASE = [
    "B",
    "C","C#","D","D#","E","F","F#","G","G#","A","A#","B",
    "C","C#","D","D#","E","F","F#","G","G#","A","A#","B",
    "C","C#","D","D#","E","F",
    "F#","G","G#","A","A#","B",
    "C","C#","D","D#","E","F","F#","G","G#","A","A#","B",
    "C","C#","D","D#","E","F",
  ];
  const OCTAVES = [
    2,
    3,3,3,3,3,3,3,3,3,3,3,3,
    4,4,4,4,4,4,4,4,4,4,4,4,
    5,5,5,5,5,5,
    5,5,5,5,5,5,
    6,6,6,6,6,6,6,6,6,6,6,6,
    7,7,7,7,7,7,
  ];
  return NOTES_BASE.map((p, i) => p + (OCTAVES[i] + octaveShift));
}

const allNotes = resolveNotes();

let piano = null;
try {
  piano = SplendidGrandPiano(audioContext, {
    notesToLoad: { notes: allNotes, velocityRange: [1, 127] }
  });
  await piano.ready;
  statusEl.textContent = "Готово. Играйте мышью, касанием или с клавиатуры.";
} catch (e) {
  statusEl.textContent = "Ошибка загрузки звука: " + e.message;
  console.error(e);
}

window.__noteOn = (note) => { if (piano) piano.start({ note, velocity: 80 }); };
window.__noteOff = (note) => { if (piano) piano.stop({ note }); };