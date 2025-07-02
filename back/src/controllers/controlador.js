const  movieServer  = require("../services/movieServer");

const movies = {
  getMovies: async (req, res) => {
    try {
      const data = await movieServer.getMovie();  
      res.status(200).json(data);     
    } catch (error) {
      console.error("Error en getMovies:", error);
      res.status(500).json({
        error: "Error interno del servidor"
      });
    }
  },

  createMovie: async (req, res) => {
    try {
      const { title, year, director, duration, genre, poster } = req.body;
      const newMovie = await movieServer.createMovie({
        title,
        year,
        director,
        duration,
        genre,
        poster
      });
      res.status(201).json(newMovie);
    } catch (error) {
      console.error("Error en createMovie:", error);
      res.status(500).json({
        error: "Error al crear película"
      });
    }
  }
};

module.exports = movies;