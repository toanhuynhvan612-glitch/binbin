const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W, H;
function resize() {
  const card = document.querySelector('.card');
  W = canvas.width = card.clientWidth;
  H = canvas.height = card.clientHeight;
}
window.addEventListener('resize', resize);
resize();
const colors = ['#FF6B9A','#FFD166','#6BCB77','#4D96FF','#9B5DE5'];
const particles = Array.from({length: 100}, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  vx: (Math.random() - 0.5) * 1.5,
  vy: Math.random() * 2 + 1,
  size: Math.random() * 6 + 3,
  color: colors[Math.floor(Math.random() * colors.length)]
}));
function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y > H) p.y = -10, p.x = Math.random() * W;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.size, p.size * 0.7, 0, 0, 2 * Math.PI);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();
// Một số trình duyệt chặn autoplay, đoạn sau đảm bảo nhạc phát khi người dùng chạm vào trang
const music = document.getElementById('bgMusic');
document.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(err => console.log('Trình duyệt chặn tự phát nhạc:', err));
  }
});
