const express = require('express');
const router = express.Router();
const busqueda = require('../controllers/busqueda.controller');

router.get('/', busqueda.search);

module.exports = router;
