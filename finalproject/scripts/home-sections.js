// scripts/home-sections.js
export function renderTripsList(routes, container) {
  if (!container) {
    return;
  }

  const trips = routes.slice(0, 4);

  container.innerHTML = trips
    .map(
      (route) => `
        <article class="trip-item" data-route-id="${route.id}">
          <h3>${route.name}</h3>
          <p>${route.region} &bull; ${route.difficulty} &bull; ${route.estimatedTime}</p>
        </article>
      `
    )
    .join('');
}

export function renderPopularTrails(routes, container) {
  if (!container) {
    return;
  }

  const popularFour = routes.filter((route) => route.featured).slice(0, 4);

  container.innerHTML = popularFour
    .map(
      (route) => `
        <article class="popular-card" data-route-id="${route.id}">
          <img
            src="${route.image}"
            alt="${route.name} in ${route.region}"
            width="400"
            height="240"
            loading="lazy"
          >
          <h3>${route.name}</h3>
          <p><strong>Elevation:</strong> ${route.elevationMeters} m</p>
          <p><strong>Difficulty:</strong> ${route.difficulty}</p>
          <p><strong>Time:</strong> ${route.estimatedTime}</p>
        </article>
      `
    )
    .join('');
}