import { places } from "../data/places.mjs";

const container = document.querySelector("#discover");

function displayPlaces(placeList) {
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
    img.loading = "lazy";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn more";
    button.addEventListener("click", () => {
      // Aquí puedes abrir un modal o mostrar más detalles del lugar
      console.log(`Selected: ${place.name}`);
    });

    card.append(title, figure, address, description, button);
    container.appendChild(card);
  });
}

displayPlaces(places);