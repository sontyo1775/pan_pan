/* ローディング */
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

/* ハンバーガー */
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
hamburger?.addEventListener("click", () => {
  nav.classList.toggle("open");
  hamburger.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
    nav.classList.remove("open");
    hamburger.classList.remove("open");
  }
});
const navLinks = nav.querySelectorAll("a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    hamburger.classList.remove("open");
  });
});
/* ナビスクロールで隠す */
let last = 0;
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > last && y > 100) header.classList.add("hide");
  else header.classList.remove("hide");
  last = y;
});

/* 営業時間表示 */
const status = document.getElementById("open-status");
const now = new Date();
const hour = now.getHours();
const open = hour >= 9 && hour < 18;
status.textContent = open ? "🟢 OPEN（営業中）" : "🔴 CLOSE（営業時間外）";

/* 予約制御 */
const reserveBtn = document.getElementById("reserve-btn");
const reserveNote = document.getElementById("reserve-note");
if (!open) {
  reserveBtn.style.display = "none";
  reserveNote.textContent = "※ 営業時間内のみ受付";
}

/* 曜日別パン表示 */
fetch("breads.json")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("today-bread");
    const day = new Date().getDay(); // 0-6
    const todayBreads = data[day.toString()]; // JSONの文字列キー
    todayBreads.forEach(bread => {
      const li = document.createElement("li");
      const img = document.createElement("img");
      img.src = `images/${bread.img}`;
      li.appendChild(img);
      const text = document.createTextNode(bread.name);
      li.appendChild(text);
      list.appendChild(li);
    });
    document.getElementById("recommend").textContent = todayBreads[0].name;
  });

/* スライドショー */
const slides = document.querySelectorAll(".slideshow img");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4000);

/* スクロールアニメーション */
const faders = document.querySelectorAll('.fade-up');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target); // 一度出たら監視解除
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
