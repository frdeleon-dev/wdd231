// scripts/planning.js
import { initNavigation } from './navigation.js';

const gearContainer = document.querySelector('#gear-checklist-container');

const gearItems = [
  {
    category: 'Footwear',
    item: 'Broken-in hiking boots with grip for volcanic rock, gravel, and loose ash.'
  },
  {
    category: 'Clothing Layers',
    item: 'Moisture-wicking base layer, warm fleece or jacket for cold summits, and rain shell.'
  },
  {
    category: 'Hydration & Fuel',
    item: 'At least 2 to 3 liters of water, electrolyte drink, and high-energy snacks.'
  },
  {
    category: 'Sun & Cold Protection',
    item: 'Sunscreen, sunglasses, hat, headlamp with spare batteries, and warm gloves for high peaks.'
  },
  {
    category: 'Safety & Navigation',
    item: 'Downloaded offline map, basic first-aid kit, ID, and local guide or trail details.'
  }
];

function renderGearChecklist() {
  if (!gearContainer) {
    return;
  }

  gearContainer.innerHTML = gearItems
    .map(
      (entry) => `
        <article class="gear-card">
          <h3>${entry.category}</h3>
          <p>${entry.item}</p>
        </article>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderGearChecklist();
});