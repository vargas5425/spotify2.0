const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Artista = sequelize.define('Artista', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  imagen: {
    type: DataTypes.STRING,
  }
});

module.exports = Artista;
