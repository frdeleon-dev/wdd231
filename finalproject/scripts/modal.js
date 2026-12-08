const modal = document.querySelector('#trail-modal');
const modalTitle = document.querySelector('#modal-title');
const modalContent = document.querySelector('#modal-content');
const closeButton = document.querySelector('#close-modal');

export function initModal() {
  if (!modal || !closeButton) {
    return;
  }

  closeButton.addEventListener('click', () => {
    modal.close();
  });

  // Cierra el modal si se hace clic fuera del contenido
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}

export function openRouteModal(route) {
  if (!modal || !modalTitle || !modalContent || !route) {
    return;
  }

  modalTitle.textContent = route.name;

  modalContent.innerHTML = `
    <p><strong>Region:</strong> ${route.region}</p>
    <p><strong>Elevation:</strong> ${route.elevationMeters} m</p>
    <p><strong>Difficulty:</strong> ${route.difficulty}</p>
    <p><strong>Estimated Time:</strong> ${route.estimatedTime}</p>
    <p>${route.summary}</p>
    <a href="planning.html" class="btn btn-primary">Plan This Hike</a>
  `;

  modal.showModal();
}