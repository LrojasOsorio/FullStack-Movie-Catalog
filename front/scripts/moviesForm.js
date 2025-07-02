console.log("Cargando JS del formulario...");

const formulario = document.getElementById("formulario-pelicula");
const botonLimpiar = document.getElementById("limpiar-formulario");

botonLimpiar.addEventListener("click", () => {
  formulario.reset(); 
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
   console.log("¡Se activó el submit del formulario!");

    const title = formulario.title.value.trim();
  const director = formulario.director.value.trim();
  const year = formulario.year.value.trim();
  const duration = formulario.duration.value.trim();
  const poster = formulario.poster.value.trim();

  
  const checkboxes = formulario.querySelectorAll('input[name="genre"]:checked');
  const genre = Array.from(checkboxes).map(cb => cb.value);

   if (!title || !director || !year || !duration || genre.length === 0 || !poster) {
    alert("Por favor, completa todos los campos antes de enviar.");
    return;
  }
   const nuevaPelicula = {
    title,
    director,
    year,
    duration,
    genre,
    poster
  };

  console.log("Enviando datos al servidor:", nuevaPelicula);
   axios.post("http://localhost:3000/movies", nuevaPelicula)
    .then(() => {
      alert("Película guardada con éxito");
      formulario.reset();
      window.location.href = "index.html"; 
      console.log("La película se guardó correctamente en el servidor");
    })
    .catch(error => {
      console.error("Error al guardar la película:", error);
      alert("Ocurrió un error al guardar la película");
    });
});