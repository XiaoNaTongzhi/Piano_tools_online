// piano-brush.js
// Режим «Кисть»: выделение клавиш (.marked).
// Работает по ID нот (data-note), не зависит от раскладки.
// Должен подключаться после piano-color.js (использует window.__colorOn).

(function () {
  const TONE_A = new Set(["C", "D", "E", "F#", "G#", "A#"]);
  const TONE_B = new Set(["C#", "D#", "F", "G", "A", "B"]);

  function pitchClass(note) { return note.replace(/\d+$/, ""); }
  function toneClass(note) {
    const pc = pitchClass(note);
    if (TONE_A.has(pc)) return "tone-a";
    if (TONE_B.has(pc)) return "tone-b";
    return "";
  }

  let markMode = false;

  function setMarkMode(on) {
    markMode = on;
    document.body.classList.toggle("mark-mode", on);
    const btn = document.getElementById("toggleBrush");
    if (btn) btn.classList.toggle("active", on);
  }

  let clickTimer = null;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#toggleBrush");
    if (!btn) return;

    if (clickTimer) {
      // Второй клик — двойной: сброс всех выделений
      clearTimeout(clickTimer);
      clickTimer = null;
      resetMarks();
    } else {
      // Первый клик — ждём 100 мс: если второго не будет, переключаем режим
      clickTimer = setTimeout(() => {
        clickTimer = null;
        setMarkMode(!markMode);
      }, 100);
    }
  });

  function resetMarks() {
    document.querySelectorAll(".key.marked").forEach(el => {
      el.classList.remove("marked");
      if (!window.__colorOn) {
        el.classList.remove("tone-a", "tone-b");
      }
    });
  }

  document.addEventListener("pointerdown", (e) => {
    if (!markMode) return;
    const key = e.target.closest(".key");
    if (!key) return;
    e.preventDefault();
    e.stopPropagation();

    key.classList.toggle("marked");
    const tone = toneClass(key.dataset.note);
    if (tone) {
      if (key.classList.contains("marked")) {
        key.classList.add(tone);
      } else if (!window.__colorOn) {
        key.classList.remove("tone-a", "tone-b");
      }
    }
  }, true);

  document.addEventListener("pointerup", (e) => {
    if (!markMode) return;
    const key = e.target.closest(".key");
    if (!key) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);
})();