// Menu button: click or Arrow Down/Up to open; arrows, Home and End to move;
// Escape closes and returns focus; Tab or a click outside closes.
document.querySelectorAll('[data-cy-menu]').forEach((root) => {
  const trigger = root.querySelector('[aria-haspopup="menu"]');
  const list = root.querySelector('[role="menu"]');
  const items = [...list.querySelectorAll('[role="menuitem"]')];

  const focusItem = (index) => items[(index + items.length) % items.length].focus();

  const open = (index) => {
    list.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    focusItem(index);
  };

  const close = (returnFocus) => {
    list.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  };

  trigger.addEventListener('click', () => {
    if (list.hidden) open(0);
    else close(true);
  });

  trigger.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    open(event.key === 'ArrowDown' ? 0 : -1);
  });

  list.addEventListener('keydown', (event) => {
    const current = items.indexOf(document.activeElement);
    const moves = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: items.length - 1 };

    if (event.key in moves) {
      event.preventDefault();
      focusItem(moves[event.key]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab') {
      close(false);
    }
  });

  items.forEach((item) => item.addEventListener('click', () => close(true)));

  document.addEventListener('pointerdown', (event) => {
    if (!list.hidden && !root.contains(event.target)) close(false);
  });
});
