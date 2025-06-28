const { getMovie } = require("../services/movieServer");

const movies = async (req, res) => {
    try {
        const data = await getMovie();  
        res.status(200).json(data);     
    } catch (error) {
        res.status(500).json({
            error: "Error interno del servidor"
        });
    }
};

module.exports = movies;