// Opens <dialog class="cy-drawer"> from [data-cy-drawer-open="<dialog id>"] buttons.
// [data-cy-drawer-close] buttons, Escape and clicking the backdrop close it.
document.querySelectorAll('[data-cy-drawer-open]').forEach((button) => {
  const drawer = document.getElementById(button.dataset.cyDrawerOpen);

  button.addEventListener('click', () => drawer.showModal());
  drawer.querySelectorAll('[data-cy-drawer-close]').forEach((close) => {
    close.addEventListener('click', () => drawer.close());
  });
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) drawer.close();
  });
});
