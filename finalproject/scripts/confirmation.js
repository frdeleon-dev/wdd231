// scripts/confirmation.js
import { initNavigation } from './navigation.js';

const detailsContainer = document.querySelector('#submitted-details');

const fieldLabels = [
  { param: 'fullName', label: 'Full Name' },
  { param: 'email', label: 'Email' },
  { param: 'targetRoute', label: 'Target Trail or Volcano' },
  { param: 'tripDate', label: 'Planned Date' },
  { param: 'experienceLevel', label: 'Experience Level' },
  { param: 'notes', label: 'Notes' }
];

function renderSubmittedData() {
  if (!detailsContainer) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  detailsContainer.innerHTML = '';

  let hasData = false;

  fieldLabels.forEach(({ param, label }) => {
    const value = params.get(param);

    if (value && value.trim() !== '') {
      hasData = true;

      /*
      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = value.trim();

      detailsContainer.appendChild(dt);
      detailsContainer.appendChild(dd);*/
      const itemRow = document.createElement('div');

      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = value.trim();

      itemRow.appendChild(dt);
      itemRow.appendChild(dd);
      detailsContainer.appendChild(itemRow);
    }
  });

  if (!hasData) {
    const p = document.createElement('p');
    p.textContent = 'No trip registration data was found in the URL.';
    detailsContainer.appendChild(p);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderSubmittedData();
});