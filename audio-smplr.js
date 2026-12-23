import { SplendidGrandPiano } from "https://unpkg.com/smplr/dist/index.mjs";

const statusEl = document.getElementById("status");
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioContext = new AudioCtx();

function unlockAudio() { audioContext.resume(); }
window.addEventListener("pointerdown", unlockAudio, { once: true });
window.addEventListener("keydown", unlockAudio, { once: true });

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
const allNotes = NOTES_BASE.map((p, i) => p + (OCTAVES[i] + octaveShift));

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
