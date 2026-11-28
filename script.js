(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (!toggle || !nav) return;

  const mobileViewport = window.matchMedia('(max-width: 680px)');

  const syncMenuVisibility = () => {
    nav.hidden = mobileViewport.matches;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  };

  const closeMenu = ({ returnFocus = false } = {}) => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    nav.hidden = mobileViewport.matches;
    if (returnFocus) toggle.focus();
  };

  syncMenuVisibility();
  mobileViewport.addEventListener('change', syncMenuVisibility);

  toggle.addEventListener('click', () => {
    const isOpening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(isOpening));
    toggle.setAttribute('aria-label', isOpening ? 'Cerrar menú' : 'Abrir menú');
    nav.hidden = !isOpening;
    if (isOpening) nav.querySelector('a')?.focus();
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu({ returnFocus: mobileViewport.matches && toggle.getAttribute('aria-expanded') === 'true' });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) {
      closeMenu();
    }
  });
})();
