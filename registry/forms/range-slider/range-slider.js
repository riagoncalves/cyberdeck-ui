// Keeps the filled part of the track and the <output> in sync with the value.
document.querySelectorAll('.cy-range').forEach((range) => {
  const input = range.querySelector('.cy-range__input');
  const output = range.querySelector('output');

  const update = () => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const percent = ((Number(input.value) - min) / (max - min)) * 100;

    range.style.setProperty('--cy-fill', `${percent}%`);
    if (output) output.textContent = input.value;
  };

  input.addEventListener('input', update);
  update();
});
