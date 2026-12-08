const menuButton = document.querySelector('#menu-b');
const primaryNav = document.querySelector('#primary-nav');

export function initNavigation() {
  if (!menuButton || !primaryNav) {
    return;
  }

  menuButton.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuButton.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}