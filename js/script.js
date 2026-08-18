// ==========================================
// 1. SET WAKTU TARGET COUNTDOWN
// ==========================================
// Ubah tanggal, bulan, dan jam di bawah ini sesuai keinginanmu
const TARGET_DATE_STRING = "August 10, 2026 00:00:00";

let targetDate = new Date(TARGET_DATE_STRING).getTime();

const giftBtn = document.getElementById('giftBtn');

function updateCountdown() {
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    giftBtn.classList.add('btn-locked');
    giftBtn.disabled = true;
    
    if (!giftBtn.querySelector('.btn-text')) {
      giftBtn.innerHTML = '<span class="btn-hover-bg"></span><span class="btn-text">🔒 Tunggu sampai waktunya</span>';
    } else {
      giftBtn.querySelector('.btn-text').innerText = '🔒 Tunggu sampai waktunya';
    }
  } else {
    document.getElementById('days').innerText = '00';
    document.getElementById('hours').innerText = '00';
    document.getElementById('minutes').innerText = '00';
    document.getElementById('seconds').innerText = '00';

    giftBtn.classList.remove('btn-locked');
    giftBtn.disabled = false;

    if (!giftBtn.querySelector('.btn-text')) {
      giftBtn.innerHTML = '<span class="btn-hover-bg"></span><span class="btn-text">✦ OPEN HIS GIFT ✦</span>';
    } else {
      giftBtn.querySelector('.btn-text').innerText = '✦ OPEN HIS GIFT ✦';
    }
  }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================
// 2. GSAP LANDING PAGE ANIMATION
// ==========================================
gsap.from(".subtitle-top", { opacity: 0, y: -20, duration: 1, delay: 0.2 });
gsap.from(".main-title", { opacity: 0, y: 30, duration: 1.2, delay: 0.4, ease: "power3.out" });
gsap.from(".subtitle-mid", { opacity: 0, duration: 1, delay: 0.7 });
gsap.from(".time-box", { 
  opacity: 0, 
  scale: 0.8, 
  duration: 0.8, 
  stagger: 0.15, 
  delay: 0.9, 
  ease: "back.out(1.7)" 
});
gsap.from(".message-text", { opacity: 0, y: 15, duration: 0.8, delay: 1.5 });
gsap.from(".button-wrapper", { opacity: 0, scale: 0.9, duration: 0.8, delay: 1.7 });

// ==========================================
// 3. KONTROL MUSIK POJOK KANAN BAWAH
// ==========================================
const bgMusic = document.getElementById('bg-music');
const musicWidget = document.getElementById('musicToggle');
const musicText = musicWidget ? musicWidget.querySelector('.music-text') : null;
let isPlaying = false;

if (musicWidget) {
  musicWidget.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      musicWidget.classList.remove('playing');
      if (musicText) musicText.innerText = 'Play Music';
    } else {
      bgMusic.play().then(() => {
        musicWidget.classList.add('playing');
        if (musicText) musicText.innerText = 'Pause Music';
      }).catch(err => {
        console.log("Audio diblokir browser:", err);
      });
    }
    isPlaying = !isPlaying;
  });
}

// ==========================================
// 4. DIRECTION-AWARE HOVER EFFECT UNTUK TOMBOL
// ==========================================
function getHoverDirection(e, element) {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left - (rect.width / 2);
  const y = e.clientY - rect.top - (rect.height / 2);
  return Math.round((((Math.atan2(y, x) * (180 / Math.PI)) + 180) / 90) + 3) % 4;
}

giftBtn.addEventListener('mouseenter', (e) => {
  const hoverBg = giftBtn.querySelector('.btn-hover-bg');
  if (!hoverBg) return;

  const dir = getHoverDirection(e, giftBtn);
  
  hoverBg.style.transition = 'none';
  
  if (dir === 0) hoverBg.style.transform = 'translate(0, -100%)';      // Dari Atas
  else if (dir === 1) hoverBg.style.transform = 'translate(100%, 0)';  // Dari Kanan
  else if (dir === 2) hoverBg.style.transform = 'translate(0, 100%)';  // Dari Bawah
  else if (dir === 3) hoverBg.style.transform = 'translate(-100%, 0)'; // Dari Kiri

  setTimeout(() => {
    hoverBg.style.transition = 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    hoverBg.style.transform = 'translate(0, 0)';
  }, 10);
});

giftBtn.addEventListener('mouseleave', (e) => {
  const hoverBg = giftBtn.querySelector('.btn-hover-bg');
  if (!hoverBg) return;

  const dir = getHoverDirection(e, giftBtn);
  
  hoverBg.style.transition = 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  
  if (dir === 0) hoverBg.style.transform = 'translate(0, -100%)';      // Ke Atas
  else if (dir === 1) hoverBg.style.transform = 'translate(100%, 0)';  // Ke Kanan
  else if (dir === 2) hoverBg.style.transform = 'translate(0, 100%)';  // Ke Bawah
  else if (dir === 3) hoverBg.style.transform = 'translate(-100%, 0)'; // Ke Kiri
});

// ==========================================
// 5. AKSI KLIK TOMBOL HADIAH
// ==========================================
giftBtn.addEventListener('click', () => {
  if (!giftBtn.disabled) {
    window.location.href = "letter.html";
  }
});