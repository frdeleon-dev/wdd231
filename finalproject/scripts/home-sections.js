// scripts/home-sections.js
export function renderTripsList(routes, container) {
  if (!container) {
    return;
  }

  if (!Array.isArray(routes) || routes.length === 0) {
    container.innerHTML = '<p class="empty-state">Trips information is temporarily unavailable.</p>';
    return;
  }

  const tripCandidates = routes
    .filter((route) => route.featured || route.difficulty === 'Intermediate' || route.difficulty === 'Challenging')
    .slice(0, 5);

  const tripsMarkup = tripCandidates
    .map(
      (route) => `
        <article class="trip-item" data-route-id="${route.id}">
          <div class="trip-item-header">
            <h3 class="trip-name">${route.name}</h3>
            <span class="trip-difficulty">${route.difficulty}</span>
          </div>
          <p class="trip-meta">${route.region} &bull; ${route.elevationMeters} m &bull; ${route.estimatedTime}</p>
        </article>
      `
    )
    .join('');

  container.innerHTML = tripsMarkup;
}

export function renderPopularTrails(routes, container) {
  if (!container) {
    return;
  }

  if (!Array.isArray(routes) || routes.length === 0) {
    container.innerHTML = '<p class="empty-state">Popular trails are temporarily unavailable.</p>';
    return;
  }

  const featuredRoutes = routes.filter((route) => route.featured);
  const remainingRoutes = routes.filter((route) => !route.featured);
  const popularFour = [...featuredRoutes, ...remainingRoutes].slice(0, 4);

  const cardsMarkup = popularFour
    .map(
      (route) => `
        <article class="popular-card" data-route-id="${route.id}">
          <img
            src="${route.image}"
            alt="${route.name} trail and volcanic landscape in ${route.region}"
            class="popular-card-img"
            width="400"
            height="240"
            loading="lazy"
          >
          <div class="popular-card-body">
            <h3 class="popular-card-title">${route.name}</h3>
            <p class="popular-card-meta"><strong>Elevation:</strong> ${route.elevationMeters} m</p>
            <p class="popular-card-meta"><strong>Difficulty:</strong> ${route.difficulty}</p>
            <p class="popular-card-meta"><strong>Region:</strong> ${route.region}</p>
            <p class="popular-card-meta"><strong>Duration:</strong> ${route.estimatedTime}</p>
            <p class="popular-card-summary">${route.summary}</p>
          </div>
        </article>
      `
    )
    .join('');

  container.innerHTML = cardsMarkup;
}