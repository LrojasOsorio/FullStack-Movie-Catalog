const express = require("express"); 

const enrutador = express.Router(); 

const movies = require("../controllers/controlador"); 
enrutador.get("/movies", movies.getMovies);
enrutador.post("/movies", movies.createMovie);




module.exports = enrutador; 