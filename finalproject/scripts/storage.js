// scripts/storage.js
const LAST_ROUTE_KEY = 'lastViewedRoute';
const VIEW_COUNT_KEY = 'viewedRoutesCount';

export function saveLastViewedRoute(route) {
  if (!route) {
    return;
  }

  localStorage.setItem(LAST_ROUTE_KEY, route.name);

  const currentCount = Number(localStorage.getItem(VIEW_COUNT_KEY) || 0);
  localStorage.setItem(VIEW_COUNT_KEY, String(currentCount + 1));
}

export function renderStorageStatus(container) {
  if (!container) {
    return;
  }

  const lastRoute = localStorage.getItem(LAST_ROUTE_KEY);
  const count = Number(localStorage.getItem(VIEW_COUNT_KEY) || 0);

  if (!lastRoute) {
    container.textContent = 'No route saved yet. Click any trip or trail to save it.';
    return;
  }

  container.textContent = `Last viewed: ${lastRoute} (${count} opened)`;
}