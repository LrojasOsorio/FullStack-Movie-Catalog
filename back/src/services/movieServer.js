const Movie = require("../models/Movie")

module.exports = {
    getMovie: async () => {
      const movies = await Movie.find(); 
      return movies;
    },
    createMovie: async (movie) => {
      const newMovie = await Movie.create(movie); 
      return newMovie; 
    }
}; 