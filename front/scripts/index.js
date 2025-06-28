const axios = require('axios')

const peliCard = (pelicula) => {
  const div = document.createElement("div");
  div.classList.add("card", "text-center", "p-2", "tarjeta");
  div.style.width = "230px";
  div.style.height = "400px";
  div.style.overflow = "hidden"; 

  const img = document.createElement("img");
  img.src = pelicula.poster;
  img.classList.add("card-img-top");
  img.alt = pelicula.title;
  img.value = pelicula.id;
  img.background = pelicula.background;

  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body", "d-flex", "flex-column", "justify-content-between", "h-100");

  const h1 = document.createElement("h5");
  h1.classList.add("card-title");
  h1.textContent = pelicula.title;

  const boton = document.createElement("button");
  boton.textContent = "Ver ahora";
  boton.classList.add("btn", "btn-danger", "boton-ver");

  cardBody.appendChild(h1);
  cardBody.appendChild(boton);
  div.appendChild(img);
  div.appendChild(cardBody);

  return div;
};

const cardContainer = document.querySelector('#cardContenedor');

axios.get('http://localhost:3000/movies')
  .then((response) => {
  const arrayHTML = response.data.map(peliCard);
  arrayHTML.forEach(peliHTML => cardContainer.appendChild(peliHTML));

  const tarjetas = document.querySelectorAll(".tarjeta");
  let indexCentral = 1;

  

// $.get("https://students-api.up.railway.app/movies", (data) => {
//   const arrayHTML = data.map(peliCard);
//   arrayHTML.forEach(peliHTML => cardContainer.appendChild(peliHTML));

//   const tarjetas = document.querySelectorAll(".tarjeta");
//   let indexCentral = 1;

  function actualizarCarrusel() {
    tarjetas.forEach((tarjeta, i) => {
      const offset = i - indexCentral;
      tarjeta.style.transform = `translateX(${offset * 220}px) scale(${i === indexCentral ? 1.2 : 0.9})`;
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
  alert("No se logro encontrar la pelicula, error del servidor")
})