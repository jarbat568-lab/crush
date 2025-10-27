function checkPassword() {
  const password = document.getElementById("password").value;
  const error = document.getElementById("error-message");

  if (password === "0309") {
    document.body.style.transition = "all 1s ease";
    document.body.style.opacity = "0";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  } else {
    error.textContent = "❌ Нууц үг буруу байна!";
  }
}

// 🌙 / ☀️ горим
function toggleMode() {
  document.body.classList.toggle("dark-mode");
}

// ❤️ зүрхэн анимейшн
setInterval(() => {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 4 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 400);
window.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  if (music) {
    music.play();
  }
}, { once: true });
// 🎵 хэрэглэгч дарахад ая тоглуулах
window.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  if (music) {
    music.play().catch(() => {
      console.log("Music play was blocked by the browser.");
    });
  }
}, { once: true });