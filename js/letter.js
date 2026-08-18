const openGiftBtn = document.getElementById('openGiftBtn');
const giftLid = document.querySelector('.gift-lid-3d');
const lightBurst = document.querySelector('.inner-light-burst');
const giftIntro = document.getElementById('giftIntro');
const letterContent = document.getElementById('letterContent');
const giftBox = document.querySelector('.magic-gift-box');

// Animasi Masuk Halaman
gsap.from(".magic-gift-container", { scale: 0, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.5)" });
gsap.from(".gift-intro-title", { opacity: 0, y: 20, duration: 0.8, delay: 0.4 });
gsap.from(".gift-intro-sub", { opacity: 0, duration: 0.8, delay: 0.6 });

openGiftBtn.addEventListener('click', () => {
  // Matikan animasi idle float
  giftBox.style.animation = 'none';

  // 1. Kado Membal Down Dulu (Efek Siap-siap Meledak)
  gsap.to(giftBox, {
    scaleY: 0.85,
    scaleX: 1.15,
    duration: 0.2,
    ease: "power2.in",
    onComplete: () => {

      // 2. Tutup Kado Terlempar Ke Atas Rotasi 3D + Kado Membal Naik
      gsap.to(giftBox, { scaleY: 1, scaleX: 1, duration: 0.3 });
      
      gsap.to(giftLid, {
        y: -140,
        x: 60,
        rotation: 120,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      // 3. Cahaya Dalam Kotak Memancar Keluar (Light Burst)
      gsap.to(lightBurst, {
        opacity: 1,
        scale: 4,
        duration: 0.6,
        ease: "power2.out"
      });

      // 4. Multi-Burst Confetti Gokil (Efek Kembang Api & Hati)
      setTimeout(() => {
        // Confetti Tengah
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#ff007f', '#ffffff', '#00d4ff', '#ffeb3b']
        });

        // Confetti Samping Kiri & Kanan
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff007f', '#ffffff']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#00d4ff', '#ffffff']
        });
      }, 150);

      // 5. Fade out layar kado & Munculkan Surat Spesial
      gsap.to(giftIntro, {
        opacity: 0,
        scale: 0.85,
        duration: 0.7,
        delay: 0.5,
        onComplete: () => {
          giftIntro.style.display = "none";
          
          letterContent.style.display = "block";
          gsap.to(letterContent, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power4.out"
          });
        }
      });

    }
  });
});