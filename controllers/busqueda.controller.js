const Artista = require('../models/artista');
const Album = require('../models/album');
const Cancion = require('../models/cancion');
const Genero = require('../models/genero');
const { Op } = require('sequelize');
// búsqueda global
exports.search = async (req, res) => {
  const q = req.query.q || '';
  const where = { nombre: { [Op.like]: `%${q}%` } };
  const artistas = await Artista.findAll({ where });
  const albumes = await Album.findAll({ where });
  const canciones = await Cancion.findAll({ where });
  res.json({ artistas, albumes, canciones });
};
