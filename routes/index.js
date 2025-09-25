const express = require('express');
const router = express.Router();

router.use('/generos', require('./genero.routes'));
router.use('/artistas', require('./artista.routes'));
router.use('/albumes', require('./album.routes'));
router.use('/canciones', require('./cancion.routes'));
router.use('/busqueda', require('./busqueda.routes'));

module.exports = router;
