// scripts/routes-data.js
const ROUTES_URL = 'data/routes.json';

export async function fetchRoutes() {
  try {
    const response = await fetch(ROUTES_URL);

    if (!response.ok) {
      throw new Error(`HTTP error while loading routes: ${response.status}`);
    }

    const routes = await response.json();

    if (!Array.isArray(routes)) {
      throw new Error('Invalid routes JSON format: expected an array.');
    }

    return routes;
  } catch (error) {
    console.error('Failed to load routes data:', error);
    return [];
  }
}