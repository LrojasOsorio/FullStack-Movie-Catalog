const express = require("express"); 

const enrutador = express.Router(); 

const movies = require("../controllers/controlador"); 

enrutador.get("/movies", movies);

module.exports = enrutador; 