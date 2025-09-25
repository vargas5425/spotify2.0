const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ArtistaGenero = sequelize.define('ArtistaGenero', {
  // solo claves foraneas, sequelize crea columnas
}, { timestamps: false });

module.exports = ArtistaGenero;
