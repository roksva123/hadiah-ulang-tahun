// ==========================================
// 1. SET WAKTU TARGET COUNTDOWN
// ==========================================
// Ubah tanggal, bulan, dan jam di bawah ini sesuai keinginanmu
const TARGET_DATE_STRING = "December  6, 2026 00:00:00";
let targetDate = new Date(TARGET_DATE_STRING).getTime();

const giftBtn = document.getElementById('giftBtn');

function updateCountdown() {
  const now = new Date().getTime();
  const difference = targetDate - now;

  const daysElem = document.getElementById('days');
  const hoursElem = document.getElementById('hours');
  const minutesElem = document.getElementById('minutes');
  const secondsElem = document.getElementById('seconds');

  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (daysElem) daysElem.innerText = String(days).padStart(2, '0');
    if (hoursElem) hoursElem.innerText = String(hours).padStart(2, '0');
    if (minutesElem) minutesElem.innerText = String(minutes).padStart(2, '0');
    if (secondsElem) secondsElem.innerText = String(seconds).padStart(2, '0');

    if (giftBtn) {
      giftBtn.classList.add('btn-locked');
      giftBtn.disabled = true;
      
      if (!giftBtn.querySelector('.btn-text')) {
        giftBtn.innerHTML = '<span class="btn-hover-bg"></span><span class="btn-text">🔒 Tunggu sampai waktunya</span>';
      } else {
        giftBtn.querySelector('.btn-text').innerText = '🔒 Tunggu sampai waktunya';
      }
    }
  } else {
    if (daysElem) daysElem.innerText = '00';
    if (hoursElem) hoursElem.innerText = '00';
    if (minutesElem) minutesElem.innerText = '00';
    if (secondsElem) secondsElem.innerText = '00';

    if (giftBtn) {
      giftBtn.classList.remove('btn-locked');
      giftBtn.disabled = false;

      if (!giftBtn.querySelector('.btn-text')) {
        giftBtn.innerHTML = '<span class="btn-hover-bg"></span><span class="btn-text">✦ OPEN HIS GIFT ✦</span>';
      } else {
        giftBtn.querySelector('.btn-text').innerText = '✦ OPEN HIS GIFT ✦';
      }
    }
  }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================
// 2. GSAP LANDING PAGE ANIMATION
// ==========================================
if (typeof gsap !== "undefined") {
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
}

// ==========================================
// 3. KONTROL MUSIK DENGAN SYNC CONTINUOUS
// ==========================================
const bgMusic = document.getElementById('bg-music');
const musicWidget = document.getElementById('musicToggle');
const musicText = musicWidget ? musicWidget.querySelector('.music-text') : null;

if (bgMusic) {
  // Ambil data posisi lagu terakhir & status play dari memory browser
  const savedTime = parseFloat(localStorage.getItem('bgm_currentTime')) || 0;
  const isPlayingSaved = localStorage.getItem('bgm_isPlaying') === 'true';

  bgMusic.currentTime = savedTime;

  if (isPlayingSaved) {
    bgMusic.play().then(() => {
      if (musicWidget) musicWidget.classList.add('playing');
      if (musicText) musicText.innerText = 'Pause Music';
    }).catch(err => {
      console.log("Autoplay dicegah browser:", err);
      if (musicText) musicText.innerText = 'Play Music';
    });
  }

  // Update detik lagu secara kontinyu ke localStorage
  bgMusic.addEventListener('timeupdate', () => {
    localStorage.setItem('bgm_currentTime', bgMusic.currentTime);
  });

  // Toggle Play / Pause saat widget diklik
  if (musicWidget) {
    musicWidget.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicWidget.classList.add('playing');
          if (musicText) musicText.innerText = 'Pause Music';
          localStorage.setItem('bgm_isPlaying', 'true');
        }).catch(err => {
          console.log("Audio diblokir browser:", err);
        });
      } else {
        bgMusic.pause();
        musicWidget.classList.remove('playing');
        if (musicText) musicText.innerText = 'Play Music';
        localStorage.setItem('bgm_isPlaying', 'false');
      }
    });
  }
}

// Simpan posisi musik tepat sebelum pindah halaman lewat link mana saja
document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (bgMusic) {
      localStorage.setItem('bgm_currentTime', bgMusic.currentTime);
      localStorage.setItem('bgm_isPlaying', !bgMusic.paused);
    }
  });
});

// ==========================================
// 4. DIRECTION-AWARE HOVER EFFECT UNTUK TOMBOL
// ==========================================
function getHoverDirection(e, element) {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left - (rect.width / 2);
  const y = e.clientY - rect.top - (rect.height / 2);
  return Math.round((((Math.atan2(y, x) * (180 / Math.PI)) + 180) / 90) + 3) % 4;
}

if (giftBtn) {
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
      if (bgMusic) {
        localStorage.setItem('bgm_currentTime', bgMusic.currentTime);
        localStorage.setItem('bgm_isPlaying', !bgMusic.paused);
      }
      window.location.href = "letter.html";
    }
  });
}