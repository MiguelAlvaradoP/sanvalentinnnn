/* ===============================
   🔑 INDEX ACERTIJO SECRETO
================================ */

const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
introSound.volume = 0.8;

const sparkles = document.getElementById("sparkles");

/* ===============================
   🎶 Sonido al primer click
================================ */

window.addEventListener("click", () => {
  introSound.play();

  // Activar brillos mientras dure
  sparkles.classList.add("active");

  // Cuando termine el sonido, apagar brillos
  introSound.onended = () => {
    sparkles.classList.remove("active");
  };

}, { once: true });

/* ===============================
   🛑 Detener intro al tocar botón/input
================================ */

function stopIntro() {
  if (!introSound.paused) {
    introSound.pause();
    introSound.currentTime = 0;
    sparkles.classList.remove("active");
  }
}

document.querySelector("button").addEventListener("click", stopIntro);
passwordInput.addEventListener("focus", stopIntro);

/* ===============================
   🔓 Verificar contraseña
================================ */

function checkPassword() {
  const secret = "teelijocadadia";

  if (passwordInput.value.toLowerCase().trim() === secret) {
    message.innerHTML = "💖 Correcto… el cuento se abre ✨";
    message.style.color = "#ffb3d9";

    setTimeout(() => {
      window.location.href = "capitulos.html";
    }, 1500);

  } else {
    message.innerHTML = "❌ Esa no es la palabra mágica…";
    message.style.color = "#ff4444";
  }
}
