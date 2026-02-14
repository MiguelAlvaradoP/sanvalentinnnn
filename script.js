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
// Fotos por capítulo
const fotosCapitulos = {
  1: [
    "imagenes/primeracita1.jpg",
    "imagenes/primeracita2.jpg",
    "imagenes/primeracita3.jpg"
  ],
  2: [
    "imagenes/segundacita1.jpg",
    "imagenes/segundacita2.jpg",
    "imagenes/cita2.1.jpg",
    "imagenes/cita3.jpg",
    "imagenes/cita3.1.jpg",
    "imagenes/cita4.jpg",
  ],
  3: [
    "imagenes/haloween1.jpg",
    "imagenes/haloween2.jpg",
    "imagenes/cumpleannos.jpg",
    "imagenes/cumpleannos2.jpg",
    "imagenes/cumpleannos3.jpg",
  ],
  4: [
    "imagenes/navidad1.jpg",
    "imagenes/navidad2.jpg",
    "imagenes/navidad3.jpg",
  ],
  5:[
    "imagenes/playa1.jpg",
    "imagenes/playa2.jpg",
    "imagenes/playa3.jpg",
    "imagenes/playa5.jpg",
    "imagenes/playa6.jpg",
    "imagenes/playa7.jpg",
    "imagenes/playa8.jpg",
    "imagenes/playa9.jpg",
    "imagenes/playa10.jpg",
    "imagenes/playa12.jpg",
    "imagenes/playa13.jpg",
    "imagenes/playa14.jpg",
    "imagenes/playa15.jpg",
    "imagenes/playa16.jpg",
    "imagenes/playa17.jpg",
    "imagenes/playa18.jpg",
    "imagenes/playa19.jpg",
    "imagenes/playa20.jpg",
    "imagenes/playa21.jpg",
    "imagenes/playa22.jpg",
    "imagenes/playa23.jpg",
    "imagenes/playa24.jpg",
    "imagenes/playa25.jpg",
    "imagenes/playa26.jpg",
    "imagenes/playa27.jpg",
    "imagenes/playa28.jpg",
    "imagenes/playa29.jpg",
    "imagenes/playa30.jpg",
    "imagenes/playa31.jpg",
    "imagenes/playa32.jpg",
    
  ],
  6:[
    "imagenes/cita5.jpg",
    "imagenes/cita6.jpg",
    "imagenes/cita7.jpg",
    "imagenes/cita8.jpg",
    "imagenes/cita8.1.jpg",
    "imagenes/cita9.jpg",
    "imagenes/cita9.1.jpg",
    "imagenes/cita9.2.jpg",
    "imagenes/cita9.3.jpg",
    "imagenes/cita10.jpg",
    "imagenes/cita10.1.jpg",
    "imagenes/cita10.2.jpg",
    "imagenes/cita11.jpg",
    "imagenes/cita13.jpg",
    "imagenes/cita14.jpg",
    "imagenes/cita15.jpg",
    "imagenes/cita16.jpg",
    "imagenes/cita17.jpg",
    "imagenes/cita18.jpg",
  ],
  7:[
    "imagenes/casados.jpg",
    "imagenes/casados1.jpg",
    "imagenes/casados2.jpg",
    "imagenes/casados3.jpg",
    "imagenes/casados4.jpg",
    "imagenes/casados5.jpg",
    "imagenes/casados6.jpg",
    "imagenes/casados7.jpg",
  ],
  8:[
    "imagenes/familia.jpg",
    "imagenes/familia1.jpg",
    "imagenes/familia2.1.jpg",
    "imagenes/familia2.jpg",
    "imagenes/familia3.jpg",
    "imagenes/familia4.jpg",
    "imagenes/familia5.jpg",
    "imagenes/familia6.jpg",
    "imagenes/familia7.jpg",
    "imagenes/familia8.jpg",
    "imagenes/familia9.jpg",
  ]
};

// Índice actual por capítulo
let indiceFotos = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
  7: 0,
  8: 0
};

// ➡ Siguiente foto
function nextPhoto(cap) {
  indiceFotos[cap]++;

  if (indiceFotos[cap] >= fotosCapitulos[cap].length) {
    indiceFotos[cap] = 0;
  }

  document.getElementById("fotoCap" + cap).src =
    fotosCapitulos[cap][indiceFotos[cap]];
}

// ⬅ Foto anterior
function prevPhoto(cap) {
  indiceFotos[cap]--;

  if (indiceFotos[cap] < 0) {
    indiceFotos[cap] = fotosCapitulos[cap].length - 1;
  }

  document.getElementById("fotoCap" + cap).src =
    fotosCapitulos[cap][indiceFotos[cap]];
}

