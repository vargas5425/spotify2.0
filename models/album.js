const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Artista = require('./artista');

const Album = sequelize.define('Album', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  imagen: {
    type: DataTypes.STRING,
  }
});

module.exports = Album;
