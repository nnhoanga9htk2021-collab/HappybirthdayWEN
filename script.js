const CORRECT_PW = "19032026";

function checkPw() {
  if (document.getElementById("pwInput").value === CORRECT_PW) {
    document.getElementById("screen-lock").style.display = "none";

    const main = document.getElementById("screen-main");
    main.style.display = "flex";
    main.classList.add("active"); // Thêm class active để chạy chuỗi hiệu ứng SVG lồng nhau

    startHeartRain(main);
  } else {
    const e = document.getElementById("errMsg");
    e.style.display = "block";
    setTimeout(() => (e.style.display = "none"), 2500);
  }
}

document.getElementById("pwInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPw();
});

let pwVis = false;
function togglePw() {
  pwVis = !pwVis;
  document.getElementById("pwInput").type = pwVis ? "text" : "password";
}

// Tạo hiệu ứng tim bay ở màn hình khóa
(function () {
  const lock = document.getElementById("screen-lock");
  const symbols = ["♥", "♡", "❤"];
  function spawnLock() {
    const h = document.createElement("div");
    h.className = "heart-rain";
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 92 + "%";
    h.style.fontSize = 9 + Math.random() * 9 + "px";
    h.style.color = `rgba(255, 120, 180, 0.2)`;
    h.style.animationDuration = 6 + Math.random() * 5 + "s";
    if (lock) lock.appendChild(h);
    setTimeout(() => h.remove(), 11000);
  }
  setInterval(spawnLock, 700);
})();

// Hiệu ứng mưa tim màn hình chính
function startHeartRain(container) {
  const shapes = ["♥", "❤", "💕", "💗", "💖", "💓"];
  const colors = ["#ff3366", "#ff5c8a", "#ff85a2", "#ffb3c6", "#ff0055"];

  function spawnHeart() {
    const h = document.createElement("div");
    h.className = "heart-rain";
    h.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    h.style.left = Math.random() * 95 + "%";
    h.style.color = colors[Math.floor(Math.random() * colors.length)];
    const dur = 4 + Math.random() * 3;
    h.style.animationDuration = dur + "s";
    container.appendChild(h);
    setTimeout(() => h.remove(), dur * 1000);
  }
  for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 100);
  setInterval(spawnHeart, 300);
}
function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.className = "heart";

  heart.style.left = Math.random() * 100 + "vw";

  // Thời gian rơi từ 3 đến 6 giây (tốc độ khác nhau tạo chiều sâu)
  const duration = Math.random() * 3 + 3;
  heart.style.animationDuration = duration + "s";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";

  document.body.appendChild(heart);

  // Chỉ xóa khi nó đã rơi xong (dựa vào duration + một chút dư)
  setTimeout(
    () => {
      heart.remove();
    },
    (duration + 1) * 1000,
  );
}

setInterval(createHeart, 300);
