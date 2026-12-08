// scripts/main.js
import { initNavigation } from './navigation.js';
import { initFooter } from './footer.js';
import { fetchRoutes } from './routes-data.js';
import { renderTripsList, renderPopularTrails } from './home-sections.js';
import { initModal, openRouteModal } from './modal.js';
import { saveLastViewedRoute, renderStorageStatus } from './storage.js';

const tripsList = document.querySelector('#trips-list');
const popularGrid = document.querySelector('#popular-trails-grid');
const statusBanner = document.querySelector('#user-state-banner');

function enableRouteClicks(container, routes) {
  if (!container) {
    return;
  }

  container.addEventListener('click', (event) => {
    const card = event.target.closest('[data-route-id]');
    if (!card) {
      return;
    }

    const selectedRoute = routes.find((route) => route.id === card.dataset.routeId);
    if (selectedRoute) {
      saveLastViewedRoute(selectedRoute);
      renderStorageStatus(statusBanner);
      openRouteModal(selectedRoute);
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();
  initFooter();
  initModal();
  renderStorageStatus(statusBanner);

  const routes = await fetchRoutes();
  renderTripsList(routes, tripsList);
  renderPopularTrails(routes, popularGrid);

  enableRouteClicks(tripsList, routes);
  enableRouteClicks(popularGrid, routes);
});