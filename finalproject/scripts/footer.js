// scripts/footer.js
const yearElement = document.querySelector('#current-year');

export function initFooter() {
  if (!yearElement) {
    return;
  }

  yearElement.textContent = String(new Date().getFullYear());
}