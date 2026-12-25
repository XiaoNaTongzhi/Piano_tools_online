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

  const colorBtn = document.getElementById("toggleColor");
  if (!colorBtn) return;

  let colorOn = false;
  window.__colorOn = false;

  function toggleColor() {
    colorOn = !colorOn;
    window.__colorOn = colorOn;
    colorBtn.classList.toggle("active", colorOn);

    if (!colorOn) {
      // Снимаем тон только с НЕвыделенных — выделенные (.marked) остаются цветными
      document.querySelectorAll(".key").forEach(el => {
        if (!el.classList.contains("marked")) {
          el.classList.remove("tone-a", "tone-b");
        }
      });
    } else {
      // Включаем подцветку всем клавишам
      document.querySelectorAll(".key").forEach(el => {
        const tone = toneClass(el.dataset.note);
        if (tone) el.classList.add(tone);
      });
    }
  }

  // ---------- Темы ----------


  const themes = [
    { id: "theme-yellow", label: "Жёлто-сиреневая" }, 
    { id: "theme-yogurt", label: "Йогурт" },
    { id: "theme-coffee", label: "Кофейная" },      
  ];
//    { id: "theme-chocolate", label: "Шоколад" },
//    { id: "theme-purple", label: "Пурпурная" },
//    { id: "theme-gray-purple", label: "Серо-пурпурная" },

  function setTheme(id) {
    themes.forEach(t => document.body.classList.remove(t.id));
    document.body.classList.add(id);
    localStorage.setItem("piano-theme", id);
  }

  const saved = localStorage.getItem("piano-theme") || themes[0].id;
  setTheme(saved);

  // ---------- Выпадающий список тем ----------
  let menu = null;

  function closeMenu(e) {
    if (e && (colorBtn.contains(e.target) || (menu && menu.contains(e.target)))) return;
    if (menu) { menu.remove(); menu = null; }
    document.removeEventListener("click", closeMenu, true);
  }

  function openMenu() {
    if (menu) { closeMenu(); return; }
    menu = document.createElement("div");
    menu.className = "theme-menu";
    themes.forEach(t => {
      const item = document.createElement("button");
      item.type = "button";
      item.textContent = t.label;
      item.addEventListener("click", () => {
        setTheme(t.id);
        closeMenu();
      });
      menu.appendChild(item);
    });
    const rect = colorBtn.getBoundingClientRect();
    menu.style.left = rect.left + "px";
    menu.style.top = (rect.bottom + 6) + "px";
    document.body.appendChild(menu);
    setTimeout(() => document.addEventListener("click", closeMenu, true), 0);
  }

  // ---------- Обработка нажатий на «Цвет» ----------
  let pressTimer = null;
  let longFired = false;
  let clickTimer = null;

  colorBtn.addEventListener("pointerdown", () => {
    longFired = false;
    pressTimer = setTimeout(() => {
      longFired = true;
      openMenu();
    }, 500);
  });

  colorBtn.addEventListener("pointerup", () => {
    clearTimeout(pressTimer);
    if (longFired) return;

    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = null;
      openMenu();
    } else {
      clickTimer = setTimeout(() => {
        clickTimer = null;
        toggleColor();
      }, 100);
    }
  });

  colorBtn.addEventListener("pointerleave", () => {
    clearTimeout(pressTimer);
  });

  // ---------- Правый клик по клавише — выделение ----------
  document.addEventListener("contextmenu", (e) => {
    const key = e.target.closest(".key");
    if (!key) return;
    e.preventDefault();
    key.classList.toggle("marked");
    const tone = toneClass(key.dataset.note);
    if (tone) {
      if (key.classList.contains("marked")) {
        key.classList.add(tone);
      } else if (!colorOn) {
        key.classList.remove("tone-a", "tone-b");
      }
    }
  });
})();