/**
 * Color Sprout — Lightweight celebratory confetti burst on a full-screen canvas.
 */
window.COLOR_SPROUT_CONFETTI = (function () {
  const PALETTE = ['#E63946', '#FACC15', '#2563EB', '#22A861', '#F97316', '#8B5CF6', '#F472B6', '#14B8A6'];
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  function init() {
    canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function burst(count, originYRatio) {
    if (!canvas || !ctx) init();
    if (!ctx) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const total = count || 55;
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * (originYRatio || 0.42);

    for (let i = 0; i < total; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 8.5;
      particles.push({
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 7 + Math.random() * 7,
        color: PALETTE[i % PALETTE.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        shape: i % 3 === 0 ? 'circle' : 'rect',
        life: 0,
        maxLife: 65 + Math.random() * 35,
      });
    }

    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.life < p.maxLife);
    for (const p of particles) {
      p.life += 1;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rot += p.vrot;

      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rafId = null;
    }
  }

  return { init, burst };
})();
