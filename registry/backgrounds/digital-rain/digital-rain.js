// Falling glyph columns on a <canvas data-cy-rain>. Pauses when off-screen
// and draws a single still frame for users who prefer reduced motion.
document.querySelectorAll('[data-cy-rain]').forEach((canvas) => {
  const ctx = canvas.getContext('2d');
  const glyphs = 'アカサタナハマヤラワ0123456789ABCDEF<>/#$%';
  const size = 16;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let drops = [];
  let visible = true;

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -50);
  };

  const draw = () => {
    ctx.fillStyle = 'rgba(7, 5, 13, 0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${size}px monospace`;

    drops.forEach((y, i) => {
      const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
      ctx.fillStyle = Math.random() > 0.97 ? '#ff2a6d' : i % 3 ? '#05ffa1' : '#00f0ff';
      ctx.fillText(glyph, i * size, y * size);
      drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };

  let last = 0;
  const loop = (time) => {
    if (visible && time - last > 50) {
      draw();
      last = time;
    }
    requestAnimationFrame(loop);
  };

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
  resize();

  if (reduceMotion) {
    for (let i = 0; i < 40; i++) draw();
  } else {
    requestAnimationFrame(loop);
  }
});
