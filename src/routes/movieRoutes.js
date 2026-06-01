const express = require('express')
const router= express.Router();
const { searchMovie } = require('../controllers/searchMovie')
const movieRouter = express.Router()
const { validarPelicula }= require('../middlewares/validators')

router.post('create', upload.single('imagen'), validarPelicula)

movieRouter.get('/search', searchMovie)


module.exports = movieRouter