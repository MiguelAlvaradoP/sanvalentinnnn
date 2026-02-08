let currentChapter = 0;

const chapters = document.querySelectorAll(".chapter");
const hero = document.getElementById("hero");
const story = document.getElementById("story");
const menu = document.getElementById("menu");

const magicSound = new Audio("magic.mp3");
const magicIntro = new Audio("intro.mp3");

const progress = document.getElementById("progress");
const sparkles = document.getElementById("sparkles");

/* ===============================
   ✨ EFECTO BRILLOS ROJOS
================================ */
function createSparkles() {
  sparkles.innerHTML = "";

  for (let i = 0; i < 25; i++) {
    let s = document.createElement("span");

    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 2 + "s";
    s.style.animationDuration = 2 + Math.random() * 2 + "s";

    sparkles.appendChild(s);
  }
}

function removeSparkles() {
  sparkles.innerHTML = "";
}

/* ===============================
   🎶 INTRO SOLO UNA VEZ
================================ */
window.addEventListener(
  "click",
  () => {
    magicIntro.volume = 0.8;
    magicIntro.play();

    createSparkles(); // ❤️ prender brillos

    // Cuando termine el intro → apagar brillos
    magicIntro.onended = () => {
      removeSparkles();
    };
  },
  { once: true }
);

/* ===============================
   ⛔ DETENER INTRO SI TOCO BOTÓN
================================ */
function stopIntro() {
  if (!magicIntro.paused) {
    magicIntro.pause();
    magicIntro.currentTime = 0;
    removeSparkles();
  }
}

/* Detectar cualquier botón */
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", stopIntro);
});

/* ===============================
   📖 EMPEZAR HISTORIA
================================ */
function startStory() {
  stopIntro();

  hero.style.display = "none";
  story.style.display = "block";

  showChapter(0);
}

/* ===============================
   ⭐ MOSTRAR CAPÍTULO + SONIDO
================================ */
function showChapter(index) {
  chapters.forEach((chapter) => {
    chapter.classList.remove("active");
  });

  chapters[index].classList.add("active");
  currentChapter = index;

  // 🎶 Sonido mágico cada cambio
  magicSound.pause();
  magicSound.currentTime = 0;
  magicSound.play();

  // 📌 Indicador
  if (progress) {
    progress.innerText = `Capítulo ${index + 1} de ${chapters.length} ✨`;
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

/* ===============================
   ➡ SIGUIENTE
================================ */
function nextChapter() {
  if (currentChapter < chapters.length - 1) {
    showChapter(currentChapter + 1);
  }
}

/* ===============================
   ⬅ ANTERIOR
================================ */
function prevChapter() {
  if (currentChapter > 0) {
    showChapter(currentChapter - 1);
  }
}

/* ===============================
   📌 MENÚ
================================ */
function toggleMenu() {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

/* ===============================
   📍 IR A CAPÍTULO
================================ */
function goToChapter(index) {
  stopIntro();
  startStory();
  showChapter(index);
  menu.style.display = "none";
}

/* ===============================
   🏰 VOLVER AL INICIO
================================ */
function goHome() {
  stopIntro();

  story.style.display = "none";
  hero.style.display = "flex";

  showChapter(0);
}
