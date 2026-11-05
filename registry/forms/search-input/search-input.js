// Press the shortcut key (e.g. "/") anywhere outside a text field to jump to the search input.
// Escape leaves the field.
document.querySelectorAll('[data-cy-search-shortcut]').forEach((input) => {
  const shortcut = input.dataset.cySearchShortcut;

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (event.key !== shortcut || typing || event.metaKey || event.ctrlKey || event.altKey) return;

    event.preventDefault();
    input.focus();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') input.blur();
  });
});
