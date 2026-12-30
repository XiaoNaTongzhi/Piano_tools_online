// audio-synth.js
// Синтезатор на pico-piano-synth.
// Требует: pico-piano-synth (глобальный PianoSynth) — грузится audio-loader.js.
// Контракт: window.__noteOn(note) / window.__noteOff(note).

const statusEl = document.getElementById("status");
const NOTE_OFFSET = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function noteToMidi(note) {
  const [, letter, sharp, octave] = note.match(/^([A-G])(#?)(\d+)$/);
  return NOTE_OFFSET[letter] + (sharp ? 1 : 0) + (parseInt(octave, 10) + 1) * 12;
}

let synth = null;
try {
  synth = await PianoSynth.load();
  statusEl.textContent = "Готово. Играйте мышью, касанием или с клавиатуры.";
} catch (e) {
  statusEl.textContent = "Ошибка загрузки синтезатора: " + e.message;
  console.error(e);
}

let unlocked = false;
function unlockAudio() {
  if (unlocked || !synth) return;
  synth.ensure();
  unlocked = true;
}
window.addEventListener("pointerdown", unlockAudio, { once: true });
window.addEventListener("keydown", unlockAudio, { once: true });

window.__noteOn = (note) => {
  if (!synth) return;
  if (!unlocked) unlockAudio();
  synth.noteOn(noteToMidi(note), 0.8);
};
window.__noteOff = (note) => {
  if (!synth) return;
  synth.noteOff(noteToMidi(note));
};