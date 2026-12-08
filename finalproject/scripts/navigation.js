export function initNavigation() {
  const menuButton = document.querySelector('#menu-b');
  const primaryNav = document.querySelector('#primary-nav');

  if (!menuButton || !primaryNav) {
    return;
  }

  const closeMenu = () => {
    primaryNav.classList.remove('open');
    menuButton.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;

    menuButton.setAttribute('aria-expanded', String(nextState));
    menuButton.classList.toggle('open', nextState);
    primaryNav.classList.toggle('open', nextState);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  const desktopMediaQuery = window.matchMedia('(min-width: 768px)');
  desktopMediaQuery.addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}