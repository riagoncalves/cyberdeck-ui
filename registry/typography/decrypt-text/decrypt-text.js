// Scrambles [data-cy-decrypt] text into place on load and on hover.
// Screen readers get the final text straight away; the animation is aria-hidden.
(() => {
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

  document.querySelectorAll('[data-cy-decrypt]').forEach((el) => {
    const text = el.textContent.trim();
    const label = document.createElement('span');
    const visual = document.createElement('span');
    const revealed = document.createElement('span');
    const noise = document.createElement('span');

    label.className = 'cy-sr-only';
    label.textContent = text;
    visual.setAttribute('aria-hidden', 'true');
    noise.className = 'cy-decrypt__noise';
    visual.append(revealed, noise);
    el.replaceChildren(label, visual);

    let timer;

    const play = () => {
      clearInterval(timer);
      if (reduceMotion) {
        revealed.textContent = text;
        noise.textContent = '';
        return;
      }

      let count = 0;
      timer = setInterval(() => {
        count += 1;
        revealed.textContent = text.slice(0, count);
        noise.textContent = [...text.slice(count)].map((c) => (c === ' ' ? ' ' : randomGlyph())).join('');
        if (count >= text.length) clearInterval(timer);
      }, 35);
    };

    el.addEventListener('mouseenter', play);
    play();
  });
})();
