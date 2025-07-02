/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./scripts/moviesForm.js":
/*!*******************************!*\
  !*** ./scripts/moviesForm.js ***!
  \*******************************/
/***/ (() => {

eval("console.log(\"Cargando JS del formulario...\");\n\nconst formulario = document.getElementById(\"formulario-pelicula\");\nconst botonLimpiar = document.getElementById(\"limpiar-formulario\");\n\nbotonLimpiar.addEventListener(\"click\", () => {\n  formulario.reset(); \n});\n\nformulario.addEventListener(\"submit\", function (evento) {\n  evento.preventDefault();\n   console.log(\"¡Se activó el submit del formulario!\");\n\n    const title = formulario.title.value.trim();\n  const director = formulario.director.value.trim();\n  const year = formulario.year.value.trim();\n  const duration = formulario.duration.value.trim();\n  const poster = formulario.poster.value.trim();\n\n  \n  const checkboxes = formulario.querySelectorAll('input[name=\"genre\"]:checked');\n  const genre = Array.from(checkboxes).map(cb => cb.value);\n\n   if (!title || !director || !year || !duration || genre.length === 0 || !poster) {\n    alert(\"Por favor, completa todos los campos antes de enviar.\");\n    return;\n  }\n   const nuevaPelicula = {\n    title,\n    director,\n    year,\n    duration,\n    genre,\n    poster\n  };\n\n  console.log(\"Enviando datos al servidor:\", nuevaPelicula);\n   axios.post(\"http://localhost:3000/movies\", nuevaPelicula)\n    .then(() => {\n      alert(\"Película guardada con éxito\");\n      formulario.reset();\n      window.location.href = \"index.html\"; \n      console.log(\"La película se guardó correctamente en el servidor\");\n    })\n    .catch(error => {\n      console.error(\"Error al guardar la película:\", error);\n      alert(\"Ocurrió un error al guardar la película\");\n    });\n});\n\n//# sourceURL=webpack://front/./scripts/moviesForm.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./scripts/moviesForm.js"]();
/******/ 	
/******/ })()
;