// Command palette: Ctrl/Cmd + K or [data-cy-cmdk-open] opens it, typing filters,
// arrows move, Enter runs. Listen for the result with:
//   dialog.addEventListener('cy-command', (event) => console.log(event.detail));
document.querySelectorAll('.cy-cmdk').forEach((dialog) => {
  const input = dialog.querySelector('.cy-cmdk__input');
  const items = [...dialog.querySelectorAll('[role="option"]')];
  const empty = dialog.querySelector('.cy-cmdk__empty');
  let active = 0;

  const visible = () => items.filter((item) => !item.hidden);

  const highlight = (index) => {
    const list = visible();
    items.forEach((item) => item.setAttribute('aria-selected', 'false'));
    empty.hidden = list.length > 0;
    if (!list.length) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    active = (index + list.length) % list.length;
    list[active].setAttribute('aria-selected', 'true');
    list[active].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', list[active].id);
  };

  const open = () => {
    input.value = '';
    items.forEach((item) => (item.hidden = false));
    dialog.showModal();
    highlight(0);
  };

  const run = (item) => {
    dialog.close();
    dialog.dispatchEvent(new CustomEvent('cy-command', { detail: item.dataset.command }));
  };

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    items.forEach((item) => (item.hidden = !item.textContent.toLowerCase().includes(query)));
    highlight(0);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      highlight(active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = visible()[active];
      if (item) run(item);
    }
  });

  items.forEach((item) => {
    item.addEventListener('click', () => run(item));
    item.addEventListener('mousemove', () => {
      if (item.getAttribute('aria-selected') !== 'true') highlight(visible().indexOf(item));
    });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelectorAll(`[data-cy-cmdk-open="${dialog.id}"]`).forEach((button) => {
    button.addEventListener('click', open);
  });

  document.addEventListener('keydown', (event) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    else open();
  });
});
