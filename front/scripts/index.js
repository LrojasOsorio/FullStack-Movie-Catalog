const axios = require('axios');

const peliCard = (pelicula) => {
  const div = document.createElement("div");
  div.classList.add("card", "text-center", "p-2", "tarjeta");
  div.style.width = "230px";
  div.style.height = "480px"; // Aumentamos altura para que quepa todo
  div.style.overflow = "hidden";

  const img = document.createElement("img");
  img.src = pelicula.poster;
  img.classList.add("card-img-top");
  img.alt = pelicula.title;
  img.value = pelicula.id;
  img.background = pelicula.background;

  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body", "d-flex", "flex-column", "justify-content-between", "h-100");
  cardBody.style.fontSize = "0.85rem"; // Reducimos tamaño de letra
  cardBody.style.lineHeight = "1.1"; 
  cardBody.style.wordBreak = "break-word"; // Evita desbordes por palabras largas

  const h1 = document.createElement("h5");
  h1.classList.add("card-title");
  h1.textContent = pelicula.title;
  h1.style.fontSize = "1rem";

  const year = document.createElement("p");
  year.textContent = `Año: ${pelicula.year || "No disponible"}`;
  year.classList.add("mb-1", "text-muted");

  const director = document.createElement("p");
  director.textContent = `Director: ${pelicula.director || "No disponible"}`;
  director.classList.add("mb-1", "text-muted");

  const duration = document.createElement("p");
  duration.textContent = `Duración: ${pelicula.duration || "No disponible"}`;
  duration.classList.add("mb-1", "text-muted");

  const genre = document.createElement("p");
  genre.textContent = `Género: ${Array.isArray(pelicula.genre) ? pelicula.genre.join(", ") : "No disponible"}`;
  genre.classList.add("mb-2", "text-muted");

  const boton = document.createElement("button");
  boton.textContent = "Ver ahora";
  boton.classList.add("btn", "btn-danger", "boton-ver");

  // Ensamblamos la tarjeta
  cardBody.appendChild(h1);
  cardBody.appendChild(year);
  cardBody.appendChild(director);
  cardBody.appendChild(duration);
  cardBody.appendChild(genre);
  cardBody.appendChild(boton);

  div.appendChild(img);
  div.appendChild(cardBody);

  return div;
};

const cardContainer = document.querySelector('#cardContenedor');

if (cardContainer) {
  axios.get('http://localhost:3000/movies')
    .then((response) => {
      const arrayHTML = response.data.map(peliCard);
      arrayHTML.forEach(peliHTML => cardContainer.appendChild(peliHTML));

      const tarjetas = document.querySelectorAll(".tarjeta");
      let indexCentral = 1;

      function actualizarCarrusel() {
        tarjetas.forEach((tarjeta, i) => {
          const offset = i - indexCentral;
          tarjeta.style.transform = `translateX(${offset * 250}px) scale(${i === indexCentral ? 1.2 : 0.9})`; // Más separación por tamaño nuevo
          tarjeta.style.zIndex = i === indexCentral ? 10 : 1;
          tarjeta.style.opacity = i === indexCentral ? 1 : 0.5;
          tarjeta.classList.toggle("active", i === indexCentral);
        });
      }

      tarjetas.forEach((tarjeta, i) => {
        tarjeta.addEventListener("click", () => {
          indexCentral = i;
          actualizarCarrusel();
        });
      });

      actualizarCarrusel();
    })
    .catch(() => {
      alert("No se logró encontrar la película, error del servidor");
    });
}