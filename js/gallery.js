document.addEventListener("DOMContentLoaded", () => {
  // Animasi masuk galeri menggunakan GSAP
  gsap.from(".gallery-container .subtitle-top, .gallery-container .main-title, .gallery-container .subtitle-mid", {
    duration: 1,
    y: -20,
    opacity: 0,
    stagger: 0.2,
    ease: "power2.out"
  });

  gsap.from(".polaroid-card", {
    duration: 1,
    y: 30,
    opacity: 0,
    stagger: 0.1,
    ease: "back.out(1.4)",
    delay: 0.4
  });
});