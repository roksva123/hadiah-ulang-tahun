document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. SINKRONISASI AUDIO MUSIK LATAR
  // ==========================================
  // Mencari tag <audio> (baik id 'bg-music' maupun 'bg-music-2')
  const bgMusic = document.getElementById('bg-music-2') || document.getElementById('bg-music');
  const musicWidget = document.getElementById('musicToggle');
  const musicText = musicWidget ? musicWidget.querySelector('.music-text') : null;

  if (bgMusic) {
    // Ambil posisi detik terakhir & status play dari memory browser
    const savedTime = parseFloat(localStorage.getItem('bgm_currentTime')) || 0;
    const isPlayingSaved = localStorage.getItem('bgm_isPlaying') === 'true';

    // Setel posisi detik lagu
    bgMusic.currentTime = savedTime;

    // Putar otomatis jika status sebelumnya adalah 'true' (menyala)
    if (isPlayingSaved) {
      bgMusic.play().then(() => {
        if (musicWidget) musicWidget.classList.add('playing');
        if (musicText) musicText.innerText = 'Pause Music';
      }).catch(err => {
        console.log("Autoplay dicegah browser, menunggu interaksi user:", err);
        if (musicText) musicText.innerText = 'Play Music';
      });
    }

    // Update detik lagu secara terus-menerus ke localStorage
    bgMusic.addEventListener('timeupdate', () => {
      localStorage.setItem('bgm_currentTime', bgMusic.currentTime);
    });

    // Kontrol Widget Musik (Jika ada widget di halaman)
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

  // Simpan posisi musik tepat sebelum berpindah ke halaman lain (Link A)
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (bgMusic) {
        localStorage.setItem('bgm_currentTime', bgMusic.currentTime);
        localStorage.setItem('bgm_isPlaying', !bgMusic.paused);
      }
    });
  });

  // ==========================================
  // 2. INTERAKSI BUKA KADO & ANIMASI GSAP
  // ==========================================
  const giftIntro = document.getElementById('giftIntro');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const letterContent = document.getElementById('letterContent');

  if (openGiftBtn) {
    openGiftBtn.addEventListener('click', () => {
      // Pastikan audio berlanjut/berputar saat kado diklik (sebagai bentuk interaksi user)
      if (bgMusic && bgMusic.paused) {
        bgMusic.play().then(() => {
          localStorage.setItem('bgm_isPlaying', 'true');
          if (musicWidget) musicWidget.classList.add('playing');
          if (musicText) musicText.innerText = 'Pause Music';
        }).catch(err => console.log("Gagal memutar audio:", err));
      }

      // 1. Jalankan Efek Confetti
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // 2. Animasi Membuka Kado & Menampilkan Surat dengan GSAP
      if (typeof gsap !== 'undefined') {
        const timeline = gsap.timeline();

        timeline
          // Animasi tutup kado terangkat ke atas
          .to(".gift-lid-3d", {
            y: -120,
            rotation: -15,
            opacity: 0,
            duration: 0.8,
            ease: "back.in(1.7)"
          })
          // Cahaya dalam kado membesar
          .to(".inner-light-burst", {
            scale: 2,
            opacity: 1,
            duration: 0.4
          }, "-=0.4")
          // Sembunyikan layar kado
          .to(giftIntro, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
              giftIntro.style.display = 'none';
              letterContent.style.display = 'block';
            }
          })
          // Munculkan kartu surat dengan efek halus
          .fromTo(letterContent, 
            { opacity: 0, y: 30, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }
          );
      } else {
        // Fallback jika library GSAP gagal dimuat
        giftIntro.style.display = 'none';
        letterContent.style.display = 'block';
        letterContent.style.opacity = '1';
      }
    });
  }
});