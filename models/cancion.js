const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Cancion = sequelize.define('Cancion', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  archivo: { type: DataTypes.STRING } // ruta mp3
});

module.exports = Cancion;
