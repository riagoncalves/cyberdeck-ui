// Types each phrase, pauses, deletes it and moves on to the next, forever.
// With reduced motion, the first phrase is shown as is.
document.querySelectorAll('[data-cy-typewriter]').forEach((root) => {
  const phrases = JSON.parse(root.dataset.cyTypewriter);
  const output = root.querySelector('.cy-typewriter__text');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    output.textContent = phrases[0];
    return;
  }

  let phrase = 0;
  let length = 0;
  let deleting = false;

  const tick = () => {
    const text = phrases[phrase];
    length += deleting ? -1 : 1;
    output.textContent = text.slice(0, length);

    let delay = deleting ? 30 : 70;
    if (!deleting && length >= text.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && length <= 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };

  tick();
});
