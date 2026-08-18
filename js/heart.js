// --- EFEK LOVE JATOH BOKEH & BLUR (FULL SCREEN & BIRU) ---
const canvas = document.getElementById('heart-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const hearts = [];
// Jumlah love diperbanyak agar memenuhi layar
const heartCount = 65; 

// Variasi warna love (Biru Cyan, Deep Blue, Soft Pink)
const colors = [
  { r: 76,  g: 201, b: 240 }, // Cyan / Biru Muda
  { r: 72,  g: 149, b: 239 }, // Biru Elegan
  { r: 165, g: 243, b: 252 }, // Ice Blue
  { r: 244, g: 114, b: 182 }, // Soft Pink
];

class Heart {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    // Saat pertama kali dimuat, tersebar di seluruh layar (bukan cuma dari atas)
    this.y = initial ? Math.random() * canvas.height : Math.random() * -canvas.height;
    
    // Ukuran diperbesar (variasi dari sedang sampai sangat besar)
    this.size = Math.random() * 35 + 15; 
    
    this.speedY = Math.random() * 0.8 + 0.3; // Gerakan melayang lambat & estetik
    this.speedX = Math.random() * 0.4 - 0.2;
    this.opacity = Math.random() * 0.6 + 0.25;
    this.swing = Math.random() * 0.03;
    this.swingStep = Math.random() * 100;
    
    // Pilih warna acak dari palet
    this.color = colors[Math.floor(Math.random() * colors.length)];
    
    // Tingkat blur acak untuk tiap love (efek kedalaman/bokeh)
    this.blur = Math.random() * 8 + 2; 
  }

  update() {
    this.y += this.speedY;
    this.swingStep += this.swing;
    this.x += Math.sin(this.swingStep) * 0.6 + this.speedX;

    if (this.y > canvas.height + 50) {
      this.reset(false);
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    
    // Efek Blur / Bokeh pada Canvas
    ctx.filter = `blur(${this.blur}px)`;
    
    const { r, g, b } = this.color;
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
    ctx.beginPath();
    
    // Menggambar bentuk Love
    const topCurveHeight = this.size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
    ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
    ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
    ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
    
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < heartCount; i++) {
  hearts.push(new Heart());
}

function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach(heart => {
    heart.update();
    heart.draw();
  });
  requestAnimationFrame(animateHearts);
}

animateHearts();