/* ============================================================
   gift-flowers.js
   Animasi buka kado: tutup terlempar -> bunga (foto) meledak
   keluar dari kado -> memenuhi layar.

   Cocok dengan kado di letter.html (class bawaan kamu):
   .magic-gift-container, .magic-gift-box, .gift-lid-3d,
   .inner-light-burst, .gift-glow-aura, .gift-intro-screen

   Cara pakai:
     GiftFlowers.open(elemenKado, () => { ...tampilkan surat... });
   ============================================================ */
(function () {
  // ---------- PENGATURAN ----------
  const CONFIG = {
    images: [
      'assets/images/bunga1.png',
      'assets/images/bunga2.png',
      'assets/images/bunga3.png',
    ],
    count: window.innerWidth < 600 ? 70 : 140, // jumlah bunga
    size: 1.5,            // pengali ukuran bunga
    keepFlowers: true,    // true = bunga tetap jadi background di belakang surat
    opacityAfter: 0.5,    // transparansi bunga setelah penuh (biar surat terbaca)
  };

  // ---------- CSS (disuntik otomatis, tidak perlu edit style.css) ----------
  const css = `
    #gf-garden{position:fixed;inset:0;z-index:50;pointer-events:none;overflow:hidden}
    #gf-garden .gf-flower{position:absolute;left:0;top:0;will-change:transform,opacity}
    #gf-garden .gf-flower img{
      display:block;width:100%;height:100%;object-fit:contain;
      animation:gfSway 3.2s ease-in-out infinite alternate;
      pointer-events:none;-webkit-user-drag:none;
    }
    @keyframes gfSway{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
    @media (prefers-reduced-motion:reduce){#gf-garden .gf-flower img{animation:none}}
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // preload foto bunga
  CONFIG.images.forEach(src => { const im = new Image(); im.src = src; });

  let running = false;

  function open(box, onDone) {
    if (running) return;
    running = true;

    const giftBox = box.querySelector('.magic-gift-box');
    const lid     = box.querySelector('.gift-lid-3d');
    const light   = box.querySelector('.inner-light-burst');
    const aura    = box.querySelector('.gift-glow-aura');

    // hentikan animasi melayang bawaan supaya tidak bentrok
    if (giftBox) giftBox.style.animation = 'none';
    box.style.pointerEvents = 'none';

    // 1) kado bergoyang
    box.animate([
      { transform: 'rotate(0) scale(1)' },
      { transform: 'rotate(-8deg) scale(1.05)', offset: .2 },
      { transform: 'rotate(8deg) scale(1.08)',  offset: .4 },
      { transform: 'rotate(-6deg) scale(1.08)', offset: .6 },
      { transform: 'rotate(5deg) scale(1.05)',  offset: .8 },
      { transform: 'rotate(0) scale(1)' },
    ], { duration: 650, easing: 'ease-in-out' });

    // 2) tutup terlempar + cahaya menyala
    setTimeout(() => {
      if (lid) {
        lid.animate([
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          { transform: 'translate(10px,-90px) rotate(10deg)', opacity: 1, offset: .45 },
          { transform: 'translate(120px,-30px) rotate(55deg)', opacity: 0 },
        ], { duration: 900, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
      }
      if (light) {
        light.style.opacity = '1';
        light.style.transform = 'scale(1.4)';
      }
      if (aura) aura.animate(
        [{ transform: 'scale(1)', opacity: .8 }, { transform: 'scale(2.6)', opacity: 1 }],
        { duration: 900, fill: 'forwards', easing: 'ease-out' }
      );

      // 3) bunga meledak
      const r = box.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.3, box, onDone);
    }, 650);
  }

  function burst(ox, oy, box, onDone) {
    let garden = document.getElementById('gf-garden');
    if (!garden) {
      garden = document.createElement('div');
      garden.id = 'gf-garden';
      document.body.appendChild(garden);
    }

    const W = innerWidth, H = innerHeight;
    const cols = Math.ceil(Math.sqrt(CONFIG.count * W / H));
    const rows = Math.ceil(CONFIG.count / cols);
    const cellW = W / cols, cellH = H / rows;

    const targets = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      targets.push({
        x: (c + .5) * cellW + (Math.random() - .5) * cellW * .8,
        y: (r + .5) * cellH + (Math.random() - .5) * cellH * .8,
      });
    }
    // dari terdekat ke kado -> menyebar seperti gelombang
    targets.sort((a, b) => Math.hypot(a.x - ox, a.y - oy) - Math.hypot(b.x - ox, b.y - oy));

    const base = Math.max(cellW, cellH) * CONFIG.size;
    let lastEnd = 0;

    targets.forEach((t, i) => {
      const size = base * (.7 + Math.random() * .7);
      const half = size / 2;
      const el = document.createElement('div');
      el.className = 'gf-flower';
      el.style.width = el.style.height = size + 'px';
      el.style.opacity = 0;
      el.innerHTML = `<img src="${CONFIG.images[i % CONFIG.images.length]}" alt="">`;
      el.firstChild.style.animationDelay = (Math.random() * -3) + 's';
      garden.appendChild(el);

      const delay = 100 + (i / targets.length) * 1500 + Math.random() * 120;
      const dur   = 900 + Math.random() * 500;
      const spin  = (Math.random() - .5) * 720;
      const arcX  = ox + (t.x - ox) * .55;
      const arcY  = Math.min(oy, t.y) - 80 - Math.random() * 120;

      el.animate([
        { transform: `translate(${ox - half}px,${oy - half}px) scale(0) rotate(0deg)`, opacity: 0 },
        { transform: `translate(${arcX - half}px,${arcY - half}px) scale(.8) rotate(${spin * .5}deg)`, opacity: 1, offset: .5 },
        { transform: `translate(${t.x - half}px,${t.y - half}px) scale(1) rotate(${spin}deg)`, opacity: 1 },
      ], { duration: dur, delay, easing: 'cubic-bezier(.22,.9,.3,1)', fill: 'forwards' });

      lastEnd = Math.max(lastEnd, delay + dur);
    });

    // kado tenggelam di balik bunga
    box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 1400, fill: 'forwards' });

    setTimeout(() => {
      // sembunyikan layar intro kado (judul + kado)
      const intro = document.querySelector('.gift-intro-screen');
      if (intro) intro.style.display = 'none';

      if (CONFIG.keepFlowers) {
        // bunga jadi background di belakang surat (surat z-index 10)
        garden.style.zIndex = '5';
        garden.animate([{ opacity: 1 }, { opacity: CONFIG.opacityAfter }],
          { duration: 800, fill: 'forwards' });
      } else {
        garden.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: 'forwards' })
          .onfinish = () => garden.remove();
      }

      running = false;
      if (typeof onDone === 'function') onDone();
    }, lastEnd + 250);
  }

  window.GiftFlowers = { open, config: CONFIG };

  // ---------- MODE OTOMATIS ----------
  // Mencegat klik pertama pada kado, mainkan bunga dulu,
  // lalu jalankan kode lama di letter.js (yang memunculkan surat).
  function autoHook() {
    const btn = document.getElementById('openGiftBtn');
    if (!btn) return;
    let bypass = false;

    btn.addEventListener('click', function (e) {
      if (bypass) return;               // klik ke-2 (buatan) -> biarkan kode lama jalan
      e.stopImmediatePropagation();
      e.preventDefault();
      open(btn, function () {
        bypass = true;
        btn.style.pointerEvents = '';
        btn.click();                    // jalankan handler lama dari letter.js
      });
    }, true);                           // true = capture, jalan lebih dulu dari letter.js
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoHook);
  } else {
    autoHook();
  }
})();