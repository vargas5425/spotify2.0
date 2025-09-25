const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Genero = sequelize.define('Genero', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  imagen: { type: DataTypes.STRING } 
});

module.exports = Genero;

