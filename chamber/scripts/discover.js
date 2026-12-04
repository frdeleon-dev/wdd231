import { places } from "../data/places.mjs";

const container = document.querySelector("#discover");

/* Modals */
const pDialog = document.querySelector("#places");
const dTitle = document.querySelector("#d-title");
const dAddress = document.querySelector("#d-address");
const dDetails = document.querySelector("#d-details");
const closeButton = document.querySelector("#close-d");

/*
<dialog id="places">
  <h2 id="d-title"></h2>
  <p id="d-address"></p>
  <p id="d-details"></p>
  <button id="close-d" type="button">Close</button>
</dialog>
*/

if (closeButton && pDialog) {
  closeButton.addEventListener("click", () => {
    pDialog.close();
  });
}

function displayPlaces(placeList) {
  if (!container) return;

  placeList.forEach((place) => {
    const card = document.createElement("article");
    card.classList.add("discover-card");

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = place.alt;
    img.width = 300;
    img.height = 200;
    //img.loading = "high";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn more";
    button.addEventListener("click", () => {
      if (!pDialog || !dTitle || !dAddress || !dDetails) return;

      dTitle.textContent = place.name;
      dAddress.textContent = place.address;
      dDetails.textContent = place.details;
      pDialog.showModal();
    });

    card.append(title, figure, address, description, button);
    container.appendChild(card);
  });
}

displayPlaces(places);



/* Time consts */
const message = document.querySelector("#visit");
const intStore = "lastVisit";
const millisecondsPerDay = 1000 * 60 * 60 * 24;

function visitMessage() {
  if (!message) return;

  const now = Date.now();
  const lastVisitFirst = localStorage.getItem(intStore);

  if (!lastVisitFirst) {
    message.textContent =
      "Welcome! Let us know if you have any questions.";
  } else {
    const lastVisit = Number(lastVisitFirst);
    const daysElapsed = Math.floor((now - lastVisit) / millisecondsPerDay);

    if (daysElapsed < 1) {
      message.textContent = "Back so soon! Awesome!";
    } else if (daysElapsed === 1) {
      message.textContent = "You last visited 1 day ago.";
    } else {
      message.textContent = `You last visited ${daysElapsed} days ago.`;
    }
  }

  localStorage.setItem(intStore, String(now));
}

visitMessage();