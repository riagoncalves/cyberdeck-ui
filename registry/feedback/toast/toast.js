// Shows a toast for any [data-cy-toast] button; toasts dismiss after 4 seconds.
(() => {
  const region = document.querySelector('.cy-toast-region');

  const showToast = (message) => {
    const toast = document.createElement('div');
    const tag = document.createElement('span');
    const text = document.createElement('span');
    const close = document.createElement('button');

    toast.className = 'cy-toast';
    tag.className = 'cy-toast__tag';
    tag.textContent = '[OK]';
    text.textContent = message;
    close.className = 'cy-toast__close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '✕';

    const dismiss = () => toast.remove();
    close.addEventListener('click', dismiss);
    setTimeout(dismiss, 4000);

    toast.append(tag, text, close);
    region.append(toast);
  };

  document.querySelectorAll('[data-cy-toast]').forEach((button) => {
    button.addEventListener('click', () => showToast(button.dataset.cyToast));
  });
})();
