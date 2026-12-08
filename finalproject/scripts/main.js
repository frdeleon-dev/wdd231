import { initNavigation } from './navigation.js';
import { fetchRoutes } from './routes-data.js';
import { renderTripsList, renderPopularTrails } from './home-sections.js';

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();

  const tripsContainer = document.querySelector('#trips-list');
  const popularContainer = document.querySelector('#popular-trails-grid');

  const routes = await fetchRoutes();
  renderTripsList(routes, tripsContainer);
  renderPopularTrails(routes, popularContainer);
});