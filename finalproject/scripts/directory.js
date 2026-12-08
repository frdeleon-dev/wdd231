// scripts/directory.js
import { initNavigation } from './navigation.js';
import { fetchRoutes } from './routes-data.js';
import { initModal, openRouteModal } from './modal.js';

const grid = document.querySelector('#trails-directory-grid');
const difficultySelect = document.querySelector('#difficulty-filter');
const regionSelect = document.querySelector('#region-filter');
const resetButton = document.querySelector('#reset-filters');
const summaryText = document.querySelector('#results-summary');

let allRoutes = [];

function renderRoutes(routes) {
  if (!grid) {
    return;
  }

  if (summaryText) {
    summaryText.textContent = `Showing ${routes.length} of ${allRoutes.length} routes`;
  }

  if (routes.length === 0) {
    grid.innerHTML = '<p>No routes match the selected filters.</p>';
    return;
  }

  grid.innerHTML = routes
    .map(
      (route) => `
        <article class="directory-card" data-route-id="${route.id}">
          <img
            src="${route.image}"
            alt="${route.name} in ${route.region}"
            width="400"
            height="240"
            loading="lazy"
          >
          <h3>${route.name}</h3>
          <p><strong>Region:</strong> ${route.region}</p>
          <p><strong>Elevation:</strong> ${route.elevationMeters} m</p>
          <p><strong>Difficulty:</strong> ${route.difficulty}</p>
          <p><strong>Time:</strong> ${route.estimatedTime}</p>
        </article>
      `
    )
    .join('');
}

function applyFilters() {
  const selectedDifficulty = difficultySelect ? difficultySelect.value : 'all';
  const selectedRegion = regionSelect ? regionSelect.value : 'all';

  const filteredRoutes = allRoutes.filter((route) => {
    const matchesDifficulty =
      selectedDifficulty === 'all' || route.difficulty === selectedDifficulty;
    const matchesRegion =
      selectedRegion === 'all' || route.region === selectedRegion;

    return matchesDifficulty && matchesRegion;
  });

  renderRoutes(filteredRoutes);
}

function bindEvents() {
  if (difficultySelect) {
    difficultySelect.addEventListener('change', applyFilters);
  }

  if (regionSelect) {
    regionSelect.addEventListener('change', applyFilters);
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (difficultySelect) {
        difficultySelect.value = 'all';
      }
      if (regionSelect) {
        regionSelect.value = 'all';
      }
      renderRoutes(allRoutes);
    });
  }

  if (grid) {
    grid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-route-id]');
      if (!card) {
        return;
      }

      const route = allRoutes.find((item) => item.id === card.dataset.routeId);
      if (route) {
        openRouteModal(route);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();
  initModal();
  bindEvents();

  allRoutes = await fetchRoutes();
  renderRoutes(allRoutes);
});